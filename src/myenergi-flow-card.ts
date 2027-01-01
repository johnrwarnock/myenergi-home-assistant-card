import { LitElement, html, svg, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { cardStyles } from "./styles/myenergi.css.js";
import { radialPositions } from "./layout/radial-layout.js";
import type { NodePosition } from "./layout/radial-layout.js";
import { renderSpokes } from "./layout/flow-renderer.js";
import {
  COLORS, HUB_R, NODE_R, NODE_ICON_SIZE, SVG_W, SVG_H, CENTRE_X, CENTRE_Y, ORBIT_R,
} from "./layout/theme.js";
import { leafIcon, M2_DEFAULT_ICONS, m2NodeIcon } from "./icons/icons.js";
import { buildState } from "./state/build-state.js";
import type { HassLike } from "./state/build-state.js";
import { DUMMY_CONFIG, DUMMY_HASS } from "./state/dummy-state.js";
import "./controls/device-controls.js";
import type { CardConfig, NodeConfig, PopupConfig } from "./types/config.js";
import type { CardState, NodeDef, NodeId } from "./types/flow.js";
import { CARD_TAG, CONTROLS_TAG } from "./tags.js";
import {
  applyDrop, clockwiseDevices, DEVICE_CLOCKWISE, ringCoordinate, ringDrop, same, stepMove, toPriorities,
  type DevId, type Drop, type Levels,
} from "./controls/priority-order.js";
import { DEFAULT_NAMES, lagging, levelsFromHass, libbiNote, writeLevels } from "./state/priorities.js";

declare global {
  interface Window {
    customCards?: Array<{ type: string; name: string; description: string; preview?: boolean }>;
  }
}

/** kW to one decimal place, without a trailing ".0": 0.8, 1, 6.7, 12. */
export function formatKw(w: number): string {
  const kw = Math.round(Math.abs(w) / 100) / 10;
  return Number.isInteger(kw) ? String(kw) : kw.toFixed(1);
}

/** CSS transform that puts something drawn at the origin on the ring at `angle`, upright. */
function orbit(angle: number): string {
  return `translate(${CENTRE_X}px, ${CENTRE_Y}px) rotate(${angle}deg) translate(0px, ${-ORBIT_R}px) rotate(${-angle}deg)`;
}

class MyenergiFlowCard extends LitElement {
  static styles = cardStyles;

  @property({ attribute: false }) hass: HassLike | null = null;
  @state() private _config: CardConfig | null = null;
  private _popup: HTMLElement | null = null;
  /** Elements in the open pop-up that need live hass updates. */
  private _popupLive: Array<HTMLElement & { hass?: unknown }> = [];

  // ---- device priority: long-press a device to arrange the ring (order round the ring = priority)
  /** Arrange mode: devices can be dragged round the ring. */
  @state() private _arrange = false;
  /** Device being dragged, its angle round the centre (degrees clockwise from 12), and where it would land. */
  @state() private _drag: {
    id: DevId; angle: number; drop: Drop | null; baseCw: DevId[]; baseAngles: number[];
  } | null = null;
  /** Order picked here, shown until Home Assistant reports it. */
  @state() private _prioDraft: Levels | null = null;
  @state() private _prioError = "";
  @state() private _prioSavedAt = 0;
  private _prioDraftSince = 0;
  private _press: {
    id: DevId; pointerId: number; x0: number; y0: number; timer: number | undefined; longPressed: boolean;
  } | null = null;
  /** The click that follows a drag or long-press mustn't count as a tap. */
  private _suppressClickUntil = 0;
  /** Device order and slot positions from the last render, the base for a new drag. */
  private _layout: { cw: DevId[]; positions: NodePosition[] } = { cw: [], positions: [] };
  private _arrangeKey = (e: KeyboardEvent) => { if (e.key === "Escape") this._exitArrange(); };
  private _popupKey = (e: KeyboardEvent) => { if (e.key === "Escape") this._closePopup(); };

  setConfig(config: CardConfig) {
    if (!config) throw new Error("Invalid configuration");
    this._config = config;
  }

  static getStubConfig() {
    return { ...DUMMY_CONFIG };
  }

  getCardSize() {
    return 6;
  }

  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }

  /** Only re-render when an entity we care about changes. */
  protected shouldUpdate(changed: Map<string, unknown>): boolean {
    // keep the pop-up's card live even when the flow card itself doesn't re-render
    if (changed.has("hass")) for (const el of this._popupLive) el.hass = this.hass;
    if (changed.has("_config") || !this._config) return true;
    const oldHass = changed.get("hass") as HassLike | undefined;
    if (!oldHass || !this.hass) return true;
    return this._entityIds().some((id) => oldHass.states[id] !== this.hass!.states[id]);
  }

  private _entityIds(): string[] {
    const c = this._config ?? ({} as CardConfig);
    return [
      c.hub?.self_consumption_entity,
      c.solar?.power_entity, c.solar?.daily_entity,
      c.home?.power_entity,
      c.battery?.power_entity, c.battery?.soc_entity,
      c.grid?.power_entity,
      c.zappi?.power_entity, c.zappi?.mode_entity, c.zappi?.status_entity, c.zappi?.plug_entity,
      c.eddi?.power_entity, c.eddi?.status_entity, c.eddi?.heater_entity,
      c.zappi?.max_rate_entity, c.battery?.boost_entity as string | undefined,
      c.zappi?.controls?.hold_entity, c.eddi?.controls?.hold_entity, c.battery?.controls?.hold_entity,
      ...(c.priorities?.devices ?? []).flatMap((d) => [d.entity, d.target_entity]),
    ].filter((x): x is string => !!x);
  }

  /** Open HA's more-info dialog (current value + history graph) for an entity. */
  private _openMoreInfo(entityId: string) {
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        detail: { entityId },
        bubbles: true,
        composed: true,
      })
    );
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._closePopup();
    this._exitArrange();
  }

  /** Build the configured card with HA's own helpers and show it in a modal on <body>. */
  private async _openPopup(popup: Partial<PopupConfig>, device?: "zappi" | "eddi" | "battery") {
    if (this._popup) return;
    const loader = (window as unknown as { loadCardHelpers?: () => Promise<{
      createCardElement: (c: Record<string, unknown>) => HTMLElement & { hass?: unknown };
    }> }).loadCardHelpers;
    if (!loader) return;
    const helpers = await loader();
    const cardEl = popup.card ? helpers.createCardElement(popup.card) : null;
    if (cardEl) cardEl.hass = this.hass;
    type ControlsEl = HTMLElement & { hass?: unknown; config?: unknown; device?: string };
    let controls: ControlsEl | null = null;
    if (device && (this._config?.[device]?.controls || (this._config?.[device] as { mode_entity?: string } | undefined)?.mode_entity)) {
      const el = document.createElement(CONTROLS_TAG) as ControlsEl;
      el.config = this._config;
      el.device = device;
      el.hass = this.hass;
      controls = el;
    }

    const overlay = document.createElement("div");
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.style.cssText =
      "position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;" +
      "background:rgba(0,0,0,.6);padding:16px;box-sizing:border-box;";
    const panel = document.createElement("div");
    panel.style.cssText =
      "width:100%;max-width:520px;max-height:90vh;overflow:auto;box-sizing:border-box;" +
      "background:var(--card-background-color,#1c1c1c);color:var(--primary-text-color,#fff);" +
      "border-radius:16px;box-shadow:0 12px 36px #000a;padding:8px;";
    const head = document.createElement("div");
    head.style.cssText =
      "display:flex;align-items:center;justify-content:space-between;padding:8px 8px 12px;" +
      "font-size:18px;font-family:var(--paper-font-body1_-_font-family,sans-serif);";
    const title = document.createElement("span");
    title.textContent = popup.title ?? "";
    const close = document.createElement("button");
    close.setAttribute("aria-label", "Close");
    close.textContent = "✕";
    close.style.cssText =
      "background:none;border:0;color:inherit;font-size:20px;cursor:pointer;padding:4px 8px;";
    close.addEventListener("click", () => this._closePopup());
    head.append(title, close);
    panel.append(head);
    if (controls) panel.append(controls);
    if (cardEl) panel.append(cardEl);
    const prioButton = device ? this._priorityButton(device) : null;
    if (prioButton) panel.append(prioButton);
    overlay.append(panel);
    overlay.addEventListener("click", (e) => { if (e.target === overlay) this._closePopup(); });
    document.addEventListener("keydown", this._popupKey);
    document.body.append(overlay);
    this._popup = overlay;
    this._popupLive = [cardEl, controls].filter((x): x is HTMLElement & { hass?: unknown } => !!x);
    close.focus();
  }

  private _closePopup() {
    this._popup?.remove();
    this._popup = null;
    this._popupLive = [];
    document.removeEventListener("keydown", this._popupKey);
  }

  // ---------------------------------------------------------------- device priority

  private get _prioDevices() {
    return this._config?.priorities?.devices ?? [];
  }

  private _inPriorities(id: NodeId): id is DevId {
    return this._prioDevices.some((d) => d.node === id);
  }

  private _prioLevels(): Levels {
    return this._prioDraft ?? levelsFromHass(this.hass, this._prioDevices);
  }

  private _prioName = (id: DevId): string =>
    this._prioDevices.find((d) => d.node === id)?.name ?? (this._config?.[id]?.name as string | undefined) ?? DEFAULT_NAMES[id];

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has("hass") && this._prioDraft && this.hass) {
      if (same(this._prioDraft, levelsFromHass(this.hass, this._prioDevices))) {
        this._prioDraft = null;
      } else if (Date.now() - this._prioDraftSince > 90_000) {
        this._prioDraft = null;
        this._prioError = "Home Assistant didn't take the new order, so this is the current one.";
      }
    }
  }

  private async _commitLevels(next: Levels) {
    if (same(next, this._prioLevels())) return;
    const before = this.hass;
    this._prioError = "";
    this._prioDraft = next;
    this._prioDraftSince = Date.now();
    try {
      await writeLevels(before, this._prioDevices, next);
      this._prioSavedAt = Date.now();
    } catch (err) {
      this._prioDraft = null;
      this._prioError = `Couldn't change the order: ${(err as Error)?.message ?? err}`;
    }
  }

  private async _enterArrange(focus?: DevId) {
    if (!this._prioDevices.length || this._arrange) return;
    this._arrange = true;
    this._prioError = "";
    document.addEventListener("keydown", this._arrangeKey);
    if (focus) {
      await this.updateComplete;
      (this.renderRoot as ShadowRoot).querySelector<SVGElement>(`[data-dev="${focus}"]`)?.focus();
    }
  }

  private _exitArrange() {
    this._endPress();
    this._arrange = false;
    document.removeEventListener("keydown", this._arrangeKey);
  }

  /** "Device priority" at the foot of a device's pop-up, for anyone who doesn't know about long-press. */
  private _priorityButton(device: NodeId): HTMLElement | null {
    if (!this._inPriorities(device)) return null;
    const b = document.createElement("button");
    b.textContent = "Device priority ›";
    b.style.cssText =
      "display:block;margin:4px 8px 8px auto;background:none;border:0;cursor:pointer;padding:8px;" +
      "font:inherit;font-size:13px;color:var(--secondary-text-color,#cecdcd);";
    b.addEventListener("click", () => {
      this._closePopup();
      this.scrollIntoView({ block: "center", behavior: "smooth" });
      void this._enterArrange(device);
    });
    return b;
  }

  private _svgPoint(clientX: number, clientY: number): { x: number; y: number } | null {
    const m = this._svgEl()?.getScreenCTM();
    if (!m) return null;
    const p = new DOMPoint(clientX, clientY).matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  }

  private _prioDown(e: PointerEvent, id: DevId) {
    if (e.button !== 0 || this._press) return;
    const press = { id, pointerId: e.pointerId, x0: e.clientX, y0: e.clientY, timer: undefined as number | undefined, longPressed: false };
    if (!this._arrange) {
      // Long-press: enter arrange mode with this device already picked up.
      press.timer = window.setTimeout(() => {
        press.longPressed = true;
        void this._enterArrange();
        this._lift(id, press.x0, press.y0);
      }, 500);
    }
    this._press = press;
  }

  private _svgEl(): SVGSVGElement | null {
    return (this.renderRoot as ShadowRoot).querySelector<SVGSVGElement>("svg.card-svg");
  }

  private _lift(id: DevId, clientX: number, clientY: number) {
    const pt = this._svgPoint(clientX, clientY);
    if (!pt || this._drag) return;
    // Capture on the SVG, not the node: the dragged node is redrawn on top, which replaces its element.
    // Only now, so a plain tap still lands on the node.
    if (this._press) try { this._svgEl()?.setPointerCapture(this._press.pointerId); } catch { /* pointer gone */ }
    navigator.vibrate?.(10);
    const angles = new Map(this._layout.positions.map((p) => [p.id, p.angleDeg]));
    this._drag = {
      id, angle: angles.get(id) ?? this._pointerAngle(pt), drop: null,
      baseCw: [...this._layout.cw],
      baseAngles: this._layout.cw.map((d) => angles.get(d) ?? 0),
    };
  }

  private _prioMove(e: PointerEvent) {
    const p = this._press;
    if (!p || e.pointerId !== p.pointerId) return;
    const moved = Math.hypot(e.clientX - p.x0, e.clientY - p.y0);
    if (!this._drag) {
      if (!this._arrange && moved > 10) this._endPress(); // moving before the long-press: a scroll, not a drag
      else if (this._arrange && moved > 4) this._lift(p.id, e.clientX, e.clientY);
      if (!this._drag) return;
    }
    const pt = this._svgPoint(e.clientX, e.clientY);
    if (!pt) return;
    const angle = this._clampToDeviceArc(this._pointerAngle(pt), this._drag.baseAngles);
    const u = ringCoordinate(angle, this._drag.baseAngles);
    const drop = ringDrop(this._prioLevels(), this._drag.id, this._drag.baseCw, u);
    this._drag = { ...this._drag, angle, drop };
  }

  /** Angle of a point round the hub, degrees clockwise from 12 o'clock. */
  private _pointerAngle(pt: { x: number; y: number }): number {
    return ((Math.atan2(pt.y - CENTRE_Y, pt.x - CENTRE_X) * 180) / Math.PI + 90 + 360) % 360;
  }

  /**
   * Keep a dragged device on its stretch of the ring: from half a slot before the
   * first device to half a slot after the last, so it can't swing over the house or solar.
   */
  private _clampToDeviceArc(angle: number, slots: number[]): number {
    if (!slots.length) return angle;
    const step = slots.length > 1 ? slots[1] - slots[0] : 360 / Math.max(1, this._layout.positions.length);
    const lo = slots[0] - step / 2;
    const hi = slots[slots.length - 1] + step / 2;
    // measure from the middle of the gap (through the house) so angles just past 0 count as "near the end"
    const mid = (lo + hi) / 2;
    let a = angle;
    while (a < mid - 180) a += 360;
    while (a > mid + 180) a -= 360;
    return Math.max(lo, Math.min(hi, a));
  }

  private _prioUp(e: PointerEvent) {
    const p = this._press;
    if (!p || e.pointerId !== p.pointerId) return;
    const drag = this._drag;
    if (drag || p.longPressed) this._suppressClickUntil = Date.now() + 500;
    this._endPress();
    if (drag?.drop) void this._commitLevels(applyDrop(this._prioLevels(), drag.id, drag.drop));
  }

  private _endPress() {
    if (this._press) {
      window.clearTimeout(this._press.timer);
      try { this._svgEl()?.releasePointerCapture(this._press.pointerId); } catch { /* not captured */ }
    }
    this._press = null;
    this._drag = null;
  }

  /** Stop the page scrolling under a finger that's dragging a device. */
  private _touchMove = {
    handleEvent: (e: TouchEvent) => { if (this._drag || this._press?.longPressed) e.preventDefault(); },
    passive: false,
  };

  private _prioKey(e: KeyboardEvent, id: DevId) {
    if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      this._exitArrange();
      return;
    }
    const step = e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = stepMove(this._prioLevels(), id, step);
    if (next) void this._commitLevels(next).then(async () => {
      await this.updateComplete;
      (this.renderRoot as ShadowRoot).querySelector<SVGElement>(`[data-dev="${id}"]`)?.focus();
    });
  }

  /**
   * Arrange mode guide: the ring the devices pivot along (dashed), and an arrow
   * running anticlockwise from the house through the device slots, first to last.
   */
  private _renderRail(positions: NodePosition[], cw: DevId[]) {
    const angles = cw
      .map((id) => positions.find((p) => p.id === id)?.angleDeg)
      .filter((a): a is number => a !== undefined);
    const pt = (r: number, a: number) => {
      const rad = (a * Math.PI) / 180;
      return [CENTRE_X + r * Math.sin(rad), CENTRE_Y - r * Math.cos(rad)] as const;
    };
    let arrow: unknown = nothing;
    if (angles.length > 1) {
      const step = 360 / Math.max(positions.length, 1);
      const r = ORBIT_R - NODE_R - 16;
      const from = angles[angles.length - 1] + step * 0.3; // by the house
      const to = angles[0] - step * 0.3;                   // past the last device
      const [x1, y1] = pt(r, from);
      const [x2, y2] = pt(r, to);
      const large = from - to > 180 ? 1 : 0;
      // arrowhead: tangent to the circle at `to`, pointing anticlockwise
      const rad = (to * Math.PI) / 180;
      const tx = -Math.cos(rad), ty = -Math.sin(rad);  // direction of decreasing angle
      const nx = Math.sin(rad), ny = -Math.cos(rad);   // outward normal
      const h = 7;
      arrow = svg`
        <path d="M ${x1} ${y1} A ${r} ${r} 0 ${large} 0 ${x2} ${y2}" fill="none"
          stroke="#ffffff" stroke-opacity="0.55" stroke-width="2" stroke-linecap="round"/>
        <path d="M ${x2 - tx * h + nx * h * 0.7} ${y2 - ty * h + ny * h * 0.7} L ${x2} ${y2}
                 L ${x2 - tx * h - nx * h * 0.7} ${y2 - ty * h - ny * h * 0.7}"
          fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round"/>
        ${(() => {
          const [lx, ly] = pt(r - 14, from - step * 0.08);
          return svg`<text x="${lx}" y="${ly + 4}" text-anchor="middle" font-size="11" font-weight="700"
            fill="#ffffff" fill-opacity="0.7">1st</text>`;
        })()}`;
    }
    // The rail: the stretch of ring the devices can move along, broken where each device sits.
    let rail: unknown = nothing;
    if (angles.length) {
      const step = 360 / Math.max(positions.length, 1);
      const clear = (Math.asin(Math.min(1, (NODE_R + 6) / ORBIT_R)) * 180) / Math.PI; // half a node, in degrees
      const stops = [angles[0] - step / 2, ...angles, angles[angles.length - 1] + step / 2];
      const segs: Array<[number, number]> = [];
      for (let i = 0; i < stops.length - 1; i++) {
        const a = stops[i] + (i === 0 ? 0 : clear);
        const b = stops[i + 1] - (i === stops.length - 2 ? 0 : clear);
        if (b - a > 2) segs.push([a, b]);
      }
      rail = segs.map(([a, b]) => {
        const [x1, y1] = pt(ORBIT_R, a);
        const [x2, y2] = pt(ORBIT_R, b);
        return svg`<path d="M ${x1} ${y1} A ${ORBIT_R} ${ORBIT_R} 0 0 1 ${x2} ${y2}" fill="none"
          stroke="#ffffff" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="3 7" stroke-linecap="round"/>`;
      });
    }
    return svg`<g class="rail">${rail}${arrow}</g>`;
  }

  /** Tapping the card outside the devices finishes arranging. */
  private _svgClick(e: MouseEvent) {
    if (Date.now() < this._suppressClickUntil) { e.stopPropagation(); return; }
    if (!this._arrange) return;
    if (e.composedPath().some((n) => n instanceof Element && n.hasAttribute("data-dev"))) return;
    this._exitArrange();
  }

  private _prioStatus(): string {
    if (this._prioDraft) return "Saving…";
    if (this._prioDevices.some((d) => lagging(this.hass, d))) return "Sending the new order to your myenergi devices. This usually takes a minute or two.";
    if (this._prioSavedAt && Date.now() - this._prioSavedAt < 5 * 60_000) return "Saved to your myenergi devices.";
    return "";
  }

  /** Centre tap: built-in pop-up if configured, else HA's own action handler. */
  private _hubTap() {
    const popup = this._config?.hub?.popup;
    if (popup?.card) {
      void this._openPopup(popup);
      return;
    }
    const tapAction = this._config?.hub?.tap_action ?? {
      action: "navigate",
      navigation_path: "/energy",
    };
    this.dispatchEvent(
      new CustomEvent("hass-action", {
        detail: { config: { tap_action: tapAction }, action: "tap" },
        bubbles: true,
        composed: true,
      })
    );
  }

  /**
   * A node, drawn at the origin and swung into place round the hub by its angle,
   * so when the order changes it travels along the ring (and stays upright).
   */
  private _renderNode(node: NodeDef, pos: NodePosition, prio: { number?: number; dashed?: boolean; target?: boolean }) {
    if (node.hidden) return nothing;
    const isDevice = this._inPriorities(node.id);
    if (!isDevice) {
      // Fixed nodes stay at plain coordinates: no transform, so custom (HTML) icons stay put on iOS.
      return svg`<g class="node-fixed ${this._arrange ? "faded" : ""}">${this._renderNodeInner(node, pos, prio)}</g>`;
    }
    const dragging = this._drag?.id === node.id;
    const angle = dragging ? this._drag!.angle : pos.angleDeg;
    const local: NodePosition = { ...pos, cx: 0, cy: 0, angleDeg: angle };
    return svg`
      <g class="node-pos ${dragging ? "dragging" : ""}" style="transform: ${orbit(angle)}">
        ${this._renderNodeInner(node, local, prio)}
      </g>
    `;
  }

  private _renderNodeInner(node: NodeDef, pos: NodePosition, prio: { number?: number; dashed?: boolean; target?: boolean }) {
    const body = this._renderNodeBody(node, pos);
    const extras = svg`
      ${prio.target ? svg`<circle cx="${pos.cx}" cy="${pos.cy}" r="${NODE_R + 9}" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="5 4"/>` : nothing}
      ${
        prio.number !== undefined
          ? svg`
              <circle cx="${pos.cx + NODE_R * 0.72}" cy="${pos.cy + NODE_R * 0.72}" r="12.5"
                fill="${prio.dashed ? COLORS.card : "#ffffff"}" stroke="#ffffff" stroke-width="2"
                stroke-dasharray="${prio.dashed ? "3 2.5" : "none"}"/>
              <text x="${pos.cx + NODE_R * 0.72}" y="${pos.cy + NODE_R * 0.72 + 5}" text-anchor="middle" font-size="14"
                font-weight="700" fill="${prio.dashed ? "#ffffff" : "#111111"}">${prio.number}</text>`
          : nothing
      }`;
    if (!this.hass) return svg`${body}${extras}`;
    // Node tap: built-in pop-up if configured, else more-info for tap_entity / power_entity.
    const nodeCfg = this._config?.[node.id] as NodeConfig | undefined;
    const popup = nodeCfg?.popup;
    const tapEntity = node.tapEntity;
    const device = node.id === "zappi" || node.id === "eddi" || node.id === "battery" ? node.id : undefined;
    const hasControls = !!(device && nodeCfg?.controls);
    const id = node.id;
    const prioDev = this._inPriorities(id);
    let open: (() => void) | null = null;
    if (popup?.card || hasControls) {
      open = () => void this._openPopup({ ...popup, title: popup?.title ?? node.label }, device);
    } else if (tapEntity) {
      open = () => this._openMoreInfo(tapEntity);
    }
    if (!open && !prioDev) return svg`${body}${extras}`;
    const label = this._arrange && prioDev
      ? `${node.label}, priority ${prio.number ?? ""}. Arrow keys move it; Enter when done.`
      : `${popup?.card || hasControls ? node.label : open ? `${node.label} power history` : node.label}${prioDev ? ". Long-press to arrange device priority." : ""}`;
    return svg`
      <g class="tappable ${prioDev ? "pressable" : ""}" role="button" tabindex="0" aria-label="${label}"
        data-dev=${prioDev ? id : nothing}
        @pointerdown=${prioDev ? (e: PointerEvent) => this._prioDown(e, id as DevId) : nothing}
        @contextmenu=${prioDev ? (e: Event) => e.preventDefault() : nothing}
        @click=${() => { if (!this._arrange && Date.now() >= this._suppressClickUntil) open?.(); }}
        @keydown=${(e: KeyboardEvent) => {
          if (this._arrange && prioDev) { this._prioKey(e, id as DevId); return; }
          if (open && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(); }
        }}>
        <circle cx="${pos.cx}" cy="${pos.cy}" r="${NODE_R + 14}" fill="transparent"/>
        ${body}
        ${extras}
      </g>
    `;
  }

  /**
   * A node in the myenergi app's style: filled with its colour and glowing while
   * active, a flat grey disc while idle. Readings sit above the circle in the top
   * half of the ring and below it in the bottom half.
   */
  private _renderNodeBody(node: NodeDef, pos: NodePosition) {
    const { cx, cy } = pos;
    const active = node.active;
    const above = Math.cos((pos.angleDeg * Math.PI) / 180) > 0.01;
    const isDevice = node.id === "zappi" || node.id === "eddi" || node.id === "battery";
    const valueY = above ? cy - NODE_R - 13 : cy + NODE_R + 25;
    const iconColour = active ? "#ffffff" : COLORS.idleIcon;
    const s = NODE_ICON_SIZE;
    const iconY = cy - s / 2 + (node.id === "home" ? -2 : 0);
    // Arranging is about priority: status badges and readings step aside for the priority number.
    const badges = !this._arrange;

    const badge = (bx: number, by: number, ring: string, glyph: unknown) => svg`
      <circle cx="${bx}" cy="${by}" r="11.5" fill="${COLORS.badge}" stroke="${ring}" stroke-width="2.5"/>
      ${glyph}`;
    const tr = [cx + NODE_R * 0.72, cy - NODE_R * 0.72] as const;
    const tl = [cx - NODE_R * 0.72, cy - NODE_R * 0.72] as const;
    const bl = [cx - NODE_R * 0.72, cy + NODE_R * 0.72] as const;
    const line = (d: string, w = 2.2) => svg`<path d="${d}" fill="none" stroke="#ffffff" stroke-width="${w}"
      stroke-linecap="round" stroke-linejoin="round"/>`;

    // Top-right: what the device is doing, one at a time: done, paused, unplugged, or ▶ while running.
    let topRight: unknown = nothing;
    if (badges) {
      const [bx, by] = tr;
      if (node.complete && !node.boosting) {
        topRight = badge(bx, by, node.color, line(`M ${bx - 4} ${by} l 3 3 5 -6`));
      } else if (node.paused) {
        topRight = badge(bx, by, node.color, line(`M ${bx - 2.6} ${by - 4} v 8 M ${bx + 2.6} ${by - 4} v 8`, 2.8));
      } else if (node.unplugged) {
        topRight = badge(bx, by, COLORS.muted, svg`
          <g transform="translate(${bx - 6} ${by - 6}) scale(0.5)" fill="none" stroke="#ffffff" stroke-width="2.4"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/><path d="M3 3l18 18"/>
          </g>`);
      } else if (isDevice && active) {
        topRight = badge(bx, by, node.color,
          svg`<path d="M ${bx - 3} ${by - 5} L ${bx + 5} ${by} L ${bx - 3} ${by + 5} Z" fill="#ffffff"/>`);
      }
    }

    return svg`
      ${active ? svg`<circle cx="${cx}" cy="${cy}" r="${NODE_R}" fill="${node.color}" opacity="0.6" filter="url(#node-glow)"/>` : nothing}
      ${active ? svg`<circle cx="${cx}" cy="${cy}" r="${NODE_R}" fill="#000000"/>` : nothing}
      <!-- over black, the fill comes out a deeper shade than the bright outline, as in the app -->
      <circle cx="${cx}" cy="${cy}" r="${NODE_R}"
        fill="${active ? node.color : COLORS.idleFill}" fill-opacity="${active ? 0.68 : 1}"
        stroke="${active ? node.color : "none"}" stroke-width="2.5"/>
      ${
        node.icon === M2_DEFAULT_ICONS[node.id]
          ? svg`<g transform="translate(${cx - s / 2} ${iconY})" style="color:${iconColour}">
              ${m2NodeIcon(node.id, node.socPct ?? null, node.houseMood ?? "neutral")}
            </g>`
          : svg`
              <foreignObject x="${cx - s / 2}" y="${iconY}" width="${s}" height="${s}">
                <div xmlns="http://www.w3.org/1999/xhtml" class="node-icon ${active ? "" : "idle"}">
                  <ha-icon icon="${node.icon}"></ha-icon>
                </div>
              </foreignObject>`
      }
      ${
        badges && (node.id === "home" || active)
          ? svg`<text x="${cx}" y="${valueY}" text-anchor="middle" fill="${active ? node.color : COLORS.muted}">
              <tspan font-size="20.5" font-weight="600">${formatKw(node.powerW)}</tspan><tspan
                font-size="13" font-weight="700" dx="3.5">kW</tspan></text>`
          : nothing
      }
      ${
        badges && node.boosting && !node.unplugged
          ? (() => {
              // Top-left: boost chevrons take the left side while boosting.
              const [bx, by] = tl;
              return badge(bx, by, node.color, line(`M ${bx - 4} ${by - 0.5} l 4 -4 4 4 M ${bx - 4} ${by + 4.5} l 4 -4 4 4`));
            })()
          : badges && (node.heater || node.maxRate)
          ? (() => {
              // Top-left otherwise: heater number on eddi, max-rate arrow on zappi.
              const [bx, by] = tl;
              return badge(bx, by, node.color, node.heater
                ? svg`<text x="${bx}" y="${by + 4.5}" text-anchor="middle" font-size="13" font-weight="700"
                    fill="#ffffff">${node.heater}</text>`
                : line(`M ${bx} ${by + 4.5} V ${by - 4} M ${bx - 3.5} ${by - 0.5} L ${bx} ${by - 4} L ${bx + 3.5} ${by - 0.5}`));
            })()
          : nothing
      }
      ${
        badges && node.held
          ? (() => {
              const [bx, by] = bl;
              // mdi:account as a plain path: iOS Safari misplaces HTML inside foreignObject
              return badge(bx, by, node.color, svg`<path transform="translate(${bx - 6} ${by - 6}) scale(0.5)" fill="#ffffff"
                d="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z"/>`);
            })()
          : nothing
      }
      ${topRight}
    `;
  }

  private _renderHub(selfPct: number | null) {
    const hub = this._config?.hub;
    const tappable = !!this.hass && (!!hub?.popup?.card || hub?.tap_action?.action !== "none");
    const body = this._renderHubBody(selfPct);
    if (!tappable) return body;
    return svg`
      <g class="tappable" role="button" tabindex="0" aria-label="Solar and battery today"
        @click=${() => this._hubTap()}
        @keydown=${(e: KeyboardEvent) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this._hubTap(); }
        }}>
        ${body}
      </g>
    `;
  }

  private _renderHubBody(selfPct: number | null) {
    const showLeaf = this._config?.hub?.show_leaf !== false;
    const value = selfPct === null ? "–" : `${selfPct}%`;
    return svg`
      <defs>
        <radialGradient id="hub-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#3a3a3a"/>
          <stop offset="100%" stop-color="#1f1f1f"/>
        </radialGradient>
      </defs>
      <circle cx="${CENTRE_X}" cy="${CENTRE_Y}" r="${HUB_R}"
        fill="url(#hub-grad)" stroke="${COLORS.stroke}" stroke-width="2"/>
      ${
        showLeaf
          ? svg`
              <foreignObject x="${CENTRE_X - 10}" y="${CENTRE_Y - 22}" width="20" height="20">
                <div xmlns="http://www.w3.org/1999/xhtml"
                  style="display:flex;align-items:center;justify-content:center;width:20px;height:20px;">
                  ${leafIcon()}
                </div>
              </foreignObject>
              <text x="${CENTRE_X}" y="${CENTRE_Y + 15}" text-anchor="middle"
                font-size="17.25" font-weight="700" fill="${COLORS.leafGreen}">${value}</text>`
          : svg`
              <text x="${CENTRE_X}" y="${CENTRE_Y}" text-anchor="middle" dominant-baseline="central"
                font-size="25" font-weight="700" fill="${COLORS.leafGreen}">${value}</text>`
      }
    `;
  }

  render() {
    if (!this._config) return nothing;
    const hass = this.hass ?? DUMMY_HASS;
    const cs: CardState = buildState(hass, this.hass ? this._config : DUMMY_CONFIG);
    const visible = (id: NodeId) => cs.nodes.some((node) => node.id === id && !node.hidden);

    // Devices go round the ring in priority order: priority 1 next to the house on its left.
    const usePrio = !!this.hass && this._prioDevices.length > 0;
    const levels = usePrio ? this._prioLevels() : [];
    const drag = this._drag;
    const shown = drag?.drop ? applyDrop(levels, drag.id, drag.drop) : levels;
    const devices = DEVICE_CLOCKWISE.filter(visible);
    const cw = usePrio ? clockwiseDevices(shown, devices) : devices;
    // App order: house, grid/generator, solar, then the devices, spaced evenly.
    // A hidden generator gives up its slot, so there's no gap while it's idle.
    const order = (["home", "grid", "solar", ...cw] as NodeId[]).filter(visible);
    const positions = radialPositions(order);
    if (!drag) this._layout = { cw, positions };

    const numbers = toPriorities(shown);
    const targets = drag?.drop?.kind === "join" ? levels[drag.drop.index] ?? [] : [];
    const prioFor = (id: NodeId) => {
      if (!this._arrange || !this._inPriorities(id)) return {};
      const d = this._prioDevices.find((x) => x.node === id)!;
      return { number: numbers[id], dashed: lagging(this.hass, d), target: targets.includes(id) };
    };
    const landing = drag ? positions.find((p) => p.id === drag.id) : undefined;
    const anim = this._config.display?.flow_animation_speed ?? "auto";
    const note = this._arrange ? libbiNote(shown, this._prioName) : "";
    const status = this._arrange ? this._prioStatus() : "";

    return html`
      <ha-card>
        ${this._config.title ? html`<div class="card-header">${this._config.title}</div>` : nothing}
        <svg class="card-svg ${this._arrange ? "arranging" : ""}" viewBox="0 0 ${SVG_W} ${SVG_H}" xmlns="http://www.w3.org/2000/svg"
          font-family="Overpass, sans-serif" font-weight="700" role="img" aria-label="Energy flow"
          @click=${(e: MouseEvent) => this._svgClick(e)}
          @pointermove=${(e: PointerEvent) => this._prioMove(e)}
          @pointerup=${(e: PointerEvent) => this._prioUp(e)}
          @pointercancel=${() => this._endPress()}
          @touchmove=${this._touchMove}>
          <defs>
            <filter id="node-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="7"/>
            </filter>
          </defs>
          <g class="spokes">${cs.spokes.map((spoke) => {
            const p = positions.find((x) => x.id === spoke.node);
            if (!p) return nothing;
            const dragging = drag?.id === spoke.node;
            // drawn pointing straight up, then turned to its node about the hub
            return svg`<g class="pivot ${dragging ? "dragging" : ""}" style="transform-origin: ${CENTRE_X}px ${CENTRE_Y}px; transform: rotate(${dragging ? drag!.angle : p.angleDeg}deg)">
              ${renderSpokes([spoke], [{ ...p, cx: CENTRE_X, cy: CENTRE_Y - ORBIT_R, angleDeg: 0 }], anim)}
            </g>`;
          })}</g>
          ${this._arrange ? this._renderRail(positions, cw) : nothing}
          ${landing && drag?.drop?.kind === "insert"
            ? svg`<circle cx="${landing.cx}" cy="${landing.cy}" r="${NODE_R}" fill="none"
                stroke="#ffffff88" stroke-width="2" stroke-dasharray="6 5"/>`
            : nothing}
          ${cs.nodes.map((n) => this._renderNode(n, positions.find((p) => p.id === n.id)!, prioFor(n.id)))}
          <g class="hub-layer">${this._renderHub(cs.selfConsumptionPct)}</g>
        </svg>
        ${this._arrange
          ? html`
              <div class="arrange">
                <div class="arrange-top">
                  <span>Nearest the house gets surplus first. Drop one device onto another to share.</span>
                  <button class="done" @click=${() => this._exitArrange()}>Done</button>
                </div>
                ${note ? html`<div class="arrange-msg">${note}</div>` : nothing}
                ${status ? html`<div class="arrange-msg" role="status">${status}</div>` : nothing}
                ${this._prioError ? html`<div class="arrange-msg err" role="alert">${this._prioError}</div>` : nothing}
              </div>`
          : nothing}
      </ha-card>
    `;
  }
}

if (!customElements.get(CARD_TAG)) {
  customElements.define(CARD_TAG, MyenergiFlowCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: CARD_TAG,
    name: CARD_TAG.endsWith("-dev") ? "myenergi Flow Card (dev)" : "myenergi Flow Card",
    description: "Radial energy flow card styled after the myenergi app.",
    preview: true,
  });
}
