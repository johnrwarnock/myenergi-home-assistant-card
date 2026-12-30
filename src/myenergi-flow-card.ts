import { LitElement, html, svg, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { cardStyles } from "./styles/myenergi.css.js";
import { radialPositions } from "./layout/radial-layout.js";
import type { NodePosition } from "./layout/radial-layout.js";
import { renderSpokes } from "./layout/flow-renderer.js";
import {
  COLORS, HUB_R, NODE_R, NODE_ICON_SIZE, SVG_W, SVG_H, CENTRE_X, CENTRE_Y, SLOT_ORDER,
} from "./layout/theme.js";
import { leafIcon, M2_DEFAULT_ICONS, m2NodeIcon } from "./icons/icons.js";
import { buildState } from "./state/build-state.js";
import type { HassLike } from "./state/build-state.js";
import { DUMMY_CONFIG, DUMMY_HASS } from "./state/dummy-state.js";
import "./controls/device-controls.js";
import type { CardConfig, NodeConfig, PopupConfig } from "./types/config.js";
import type { CardState, NodeDef } from "./types/flow.js";

declare global {
  interface Window {
    customCards?: Array<{ type: string; name: string; description: string; preview?: boolean }>;
  }
}

function formatPower(w: number): string {
  const abs = Math.abs(w);
  return `${(abs / 1000).toFixed(1)} kW`;
}

class MyenergiFlowCard extends LitElement {
  static styles = cardStyles;

  @property({ attribute: false }) hass: HassLike | null = null;
  @state() private _config: CardConfig | null = null;
  private _popup: HTMLElement | null = null;
  private _popupCard: (HTMLElement & { hass?: unknown }) | null = null;
  private _popupControls: (HTMLElement & { hass?: unknown }) | null = null;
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
    if (this._popupCard && changed.has("hass")) this._popupCard.hass = this.hass;
    if (this._popupControls && changed.has("hass")) this._popupControls.hass = this.hass;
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
    if (device && (this._config?.[device]?.controls || this._config?.[device]?.mode_entity)) {
      const el = document.createElement("myenergi-device-controls") as ControlsEl;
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
    overlay.append(panel);
    overlay.addEventListener("click", (e) => { if (e.target === overlay) this._closePopup(); });
    document.addEventListener("keydown", this._popupKey);
    document.body.append(overlay);
    this._popup = overlay;
    this._popupCard = cardEl;
    this._popupControls = controls;
    close.focus();
  }

  private _closePopup() {
    this._popup?.remove();
    this._popup = null;
    this._popupCard = null;
    this._popupControls = null;
    document.removeEventListener("keydown", this._popupKey);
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

  private _renderNode(node: NodeDef, pos: NodePosition) {
    if (node.hidden) return nothing;
    const body = this._renderNodeBody(node, pos);
    if (!this.hass) return body;
    // Node tap: built-in pop-up if configured, else more-info for tap_entity / power_entity.
    const nodeCfg = this._config?.[node.id] as NodeConfig | undefined;
    const popup = nodeCfg?.popup;
    const tapEntity = node.tapEntity;
    const device = node.id === "zappi" || node.id === "eddi" || node.id === "battery" ? node.id : undefined;
    const hasControls = !!(device && nodeCfg?.controls);
    let open: () => void;
    if (popup?.card || hasControls) {
      open = () => void this._openPopup({ ...popup, title: popup?.title ?? node.label }, device);
    } else if (tapEntity) {
      open = () => this._openMoreInfo(tapEntity);
    } else {
      return body;
    }
    return svg`
      <g class="tappable" role="button" tabindex="0" aria-label="${popup?.card || hasControls ? node.label : `${node.label} power history`}"
        @click=${open}
        @keydown=${(e: KeyboardEvent) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
        }}>
        <circle cx="${pos.cx}" cy="${pos.cy}" r="${NODE_R + 14}" fill="transparent"/>
        ${body}
      </g>
    `;
  }

  private _renderNodeBody(node: NodeDef, pos: NodePosition) {
    const stroke = node.active ? node.color : COLORS.dim;
    const valueColour = node.active ? node.color : COLORS.muted;
    const useM2Icon = node.icon === M2_DEFAULT_ICONS[node.id];
    const powerY = node.id === "home"
      ? pos.cy - NODE_R - 12
      : pos.cy + NODE_R + 18;
    const iconYOffset = node.id === "home" ? -3 : 0;

    return svg`
      <circle cx="${pos.cx}" cy="${pos.cy}" r="${NODE_R}"
        fill="url(#node-grad-${node.id})" stroke="${stroke}" stroke-width="2.5"/>
      <defs>
        <radialGradient id="node-grad-${node.id}" cx="50%" cy="65%" r="70%">
          <stop offset="0%" stop-color="${stroke}" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="${COLORS.card}" stop-opacity="0.96"/>
        </radialGradient>
      </defs>
      ${
        useM2Icon
          ? svg`
              <foreignObject x="${pos.cx - NODE_ICON_SIZE / 2}" y="${pos.cy - NODE_ICON_SIZE / 2 + iconYOffset}"
                width="${NODE_ICON_SIZE}" height="${NODE_ICON_SIZE}">
                <div xmlns="http://www.w3.org/1999/xhtml" class="node-icon">
                  ${m2NodeIcon(node.id, node.socPct ?? null, node.houseMood ?? "neutral")}
                </div>
              </foreignObject>
            `
          : svg`
              <foreignObject x="${pos.cx - NODE_ICON_SIZE / 2}" y="${pos.cy - NODE_ICON_SIZE / 2 + iconYOffset}"
                width="${NODE_ICON_SIZE}" height="${NODE_ICON_SIZE}">
                <div xmlns="http://www.w3.org/1999/xhtml" class="node-icon ${node.active ? "" : "idle"}">
                  <ha-icon icon="${node.icon}"></ha-icon>
                </div>
              </foreignObject>
            `
      }
      ${
        node.id === "home" || node.active
          ? svg`<text x="${pos.cx}" y="${powerY}" text-anchor="middle"
              font-size="14.95" font-weight="700" fill="${valueColour}">${formatPower(node.powerW)}</text>`
          : nothing
      }
      ${
        node.held
          ? svg`
              <circle cx="${pos.cx - NODE_R * 0.72}" cy="${pos.cy + NODE_R * 0.72}" r="10"
                fill="${COLORS.card}" stroke="${node.color}" stroke-width="2"/>
              <!-- mdi:account as a plain path: iOS Safari misplaces HTML inside foreignObject -->
              <path transform="translate(${pos.cx - NODE_R * 0.72 - 6} ${pos.cy + NODE_R * 0.72 - 6}) scale(0.5)" fill="#ffffff"
                d="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z"/>
            `
          : nothing
      }
      ${
        node.heater || node.maxRate
          ? (() => {
              // Mode badge, top-left: heater number on eddi, max-rate arrow on zappi.
              const bx = pos.cx - NODE_R * 0.72;
              const by = pos.cy - NODE_R * 0.72;
              return svg`
                <circle cx="${bx}" cy="${by}" r="10"
                  fill="${COLORS.card}" stroke="${node.color}" stroke-width="2"/>
                ${
                  node.heater
                    ? svg`<text x="${bx}" y="${by + 4}" text-anchor="middle"
                        font-size="11.5" font-weight="700" fill="#ffffff">${node.heater}</text>`
                    : svg`<path d="M ${bx} ${by + 4.5} V ${by - 4} M ${bx - 3.5} ${by - 0.5} L ${bx} ${by - 4} L ${bx + 3.5} ${by - 0.5}"
                        fill="none" stroke="#ffffff" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round"/>`
                }
              `;
            })()
          : nothing
      }
      ${
        node.boosting && !node.unplugged
          ? (() => {
              const bx = pos.cx + NODE_R * 0.72;
              const by = pos.cy - NODE_R * 0.72;
              return svg`
                <circle cx="${bx}" cy="${by}" r="10"
                  fill="${COLORS.card}" stroke="${node.color}" stroke-width="2"/>
                <path d="M ${bx - 4} ${by - 0.5} l 4 -4 4 4 M ${bx - 4} ${by + 4.5} l 4 -4 4 4"
                  fill="none" stroke="#ffffff" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round"/>
              `;
            })()
          : nothing
      }
      ${
        node.complete && !node.boosting
          ? svg`
              <circle cx="${pos.cx + NODE_R * 0.72}" cy="${pos.cy - NODE_R * 0.72}" r="10"
                fill="${COLORS.card}" stroke="${node.color}" stroke-width="2"/>
              <path d="M ${pos.cx + NODE_R * 0.72 - 4} ${pos.cy - NODE_R * 0.72}
                l 3 3 5 -6"
                fill="none" stroke="#ffffff" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round"/>
            `
          : nothing
      }
      ${
        node.paused
          ? (() => {
              // Car plugged in, not charging: pause bars, top-right.
              const bx = pos.cx + NODE_R * 0.72;
              const by = pos.cy - NODE_R * 0.72;
              return svg`
                <circle cx="${bx}" cy="${by}" r="10"
                  fill="${COLORS.card}" stroke="${node.color}" stroke-width="2"/>
                <path d="M ${bx - 2.5} ${by - 3.5} v 7 M ${bx + 2.5} ${by - 3.5} v 7"
                  fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
              `;
            })()
          : nothing
      }
      ${
        node.unplugged
          ? (() => {
              const bx = pos.cx + NODE_R * 0.72;
              const by = pos.cy - NODE_R * 0.72;
              return svg`
                <circle cx="${bx}" cy="${by}" r="10"
                  fill="${COLORS.card}" stroke="${COLORS.muted}" stroke-width="2"/>
                <g transform="translate(${bx - 6} ${by - 6}) scale(0.5)"
                  fill="none" stroke="#ffffff" stroke-width="2.4"
                  stroke-linecap="round" stroke-linejoin="round">
                  <path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>
                  <path d="M3 3l18 18"/>
                </g>
              `;
            })()
          : nothing
      }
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
    return svg`
      <defs>
        <radialGradient id="hub-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#3a3a3a"/>
          <stop offset="100%" stop-color="#1f1f1f"/>
        </radialGradient>
      </defs>
      <circle cx="${CENTRE_X}" cy="${CENTRE_Y}" r="${HUB_R}"
        fill="url(#hub-grad)" stroke="${COLORS.stroke}" stroke-width="2"/>
      <foreignObject x="${CENTRE_X - 10}" y="${CENTRE_Y - 22}" width="20" height="20">
        <div xmlns="http://www.w3.org/1999/xhtml"
          style="display:flex;align-items:center;justify-content:center;width:20px;height:20px;">
          ${leafIcon()}
        </div>
      </foreignObject>
      <text x="${CENTRE_X}" y="${CENTRE_Y + 15}" text-anchor="middle"
        font-size="17.25" font-weight="700" fill="${COLORS.leafGreen}">${selfPct === null ? "–" : `${selfPct}%`}</text>
    `;
  }

  render() {
    if (!this._config) return nothing;
    const hass = this.hass ?? DUMMY_HASS;
    const cs: CardState = buildState(hass, this.hass ? this._config : DUMMY_CONFIG);

    const visibleNodeIds = SLOT_ORDER.filter((id) =>
      cs.nodes.some((node) => node.id === id && !node.hidden)
    );
    const positions = radialPositions(visibleNodeIds);
    const anim = this._config.display?.flow_animation_speed ?? "auto";

    return html`
      <ha-card>
        ${this._config.title ? html`<div class="card-header">${this._config.title}</div>` : nothing}
        <svg class="card-svg" viewBox="0 0 ${SVG_W} ${SVG_H}" xmlns="http://www.w3.org/2000/svg"
          font-family="Overpass, sans-serif" font-weight="700" role="img" aria-label="Energy flow">
          ${renderSpokes(cs.spokes, positions, anim)}
          ${cs.nodes.map((n) => this._renderNode(n, positions.find((p) => p.id === n.id)!))}
          ${this._renderHub(cs.selfConsumptionPct)}
        </svg>
      </ha-card>
    `;
  }
}

if (!customElements.get("myenergi-flow-card")) {
  customElements.define("myenergi-flow-card", MyenergiFlowCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "myenergi-flow-card",
    name: "myenergi Flow Card",
    description: "Radial energy flow card styled after the myenergi app.",
    preview: true,
  });
}
