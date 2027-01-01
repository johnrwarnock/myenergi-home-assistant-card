import { LitElement, html, css, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { COLORS } from "../layout/theme.js";
import type { CardConfig, HoldControls } from "../types/config.js";
import { CONTROLS_TAG } from "../tags.js";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Hass = any;

/** What the Libbi buttons say. "Discharge", not "Dump", which is an energy-manager mode. */
const LIBBI_LABELS = { Normal: "Normal", Charge: "Charge", Dump: "Discharge", Stop: "Off" } as const;

/** Far-future timestamp used for "hold indefinitely" (2099-12-31). */
const INDEFINITE_TS = 4102358400;
/** A hold further away than this counts as indefinite. */
const INDEFINITE_AFTER_S = 30 * 86400;
const MODE_DEBOUNCE_MS = 1500;
/** The battery reserve can't be set lower than this (%), whatever the helper allows. */
const RESERVE_MIN = 50;
const RESERVE_STEP = 5;

type Device = "zappi" | "eddi" | "battery";

/** Text colour that reads on each device's fill. */
const ON_COLOUR: Record<Device, string> = {
  zappi: "#ffffff",
  eddi: "#0c3a46",
  battery: "#4a2306",
};

/**
 * Control strip shown at the top of a node's pop-up: zappi charge mode and
 * boost, eddi boost and stop, libbi normal / charge / dump / stop. Every
 * action puts the device on a manual hold (input_datetime) so the energy
 * manager leaves it alone — for the default hold, or indefinitely.
 */
export class MyenergiDeviceControls extends LitElement {
  @property({ attribute: false }) hass: Hass = null;
  @property({ attribute: false }) config: CardConfig | null = null;
  @property() device: Device = "zappi";

  @state() private _indefinite = false;
  @state() private _pending: string | null = null;
  @state() private _pendingSince = 0;
  @state() private _error = "";
  @state() private _note = "";
  @state() private _heater: "Heater 1" | "Heater 2" | null = null;
  /** Level picked with − / +, before Home Assistant confirms it. */
  @state() private _reserveDraft: number | null = null;
  private _reserveTimer: number | undefined;
  private _modeTimer: number | undefined;

  static styles = css`
    :host { display: block; padding: 0 8px 12px; font-family: var(--paper-font-body1_-_font-family, sans-serif); }
    .lbl { font-size: 12px; color: var(--secondary-text-color, #cecdcd); margin: 10px 0 6px; }
    .row { display: flex; gap: 6px; flex-wrap: wrap; }
    button.pill, button.chip {
      font: inherit; font-size: 13px; cursor: pointer; border-radius: 999px;
      padding: 7px 14px; line-height: 1; color: var(--primary-text-color, #fff);
      background: transparent; border: 1.5px solid rgba(255, 255, 255, 0.22);
      transition: background 0.15s, border-color 0.15s;
    }
    button.chip { background: rgba(255, 255, 255, 0.08); border-color: transparent; }
    button:focus-visible { outline: 2px solid var(--dev); outline-offset: 2px; }
    button.on { background: var(--dev); border-color: var(--dev); color: var(--on); }
    button.pending { border-color: var(--dev); border-style: dashed; }
    button.ghost { border-style: dashed; color: var(--secondary-text-color, #cecdcd); }
    .who { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px;
      background: rgba(255, 255, 255, 0.06); border: 1.5px solid transparent; }
    .who.manual { border-color: var(--dev); }
    .who ha-icon { --mdc-icon-size: 22px; color: var(--dev); flex: none; }
    .who-text { flex: 1; min-width: 0; }
    .who-title { font-size: 14px; font-weight: 600; }
    .who-sub { font-size: 12px; margin-top: 2px; color: var(--secondary-text-color, #cecdcd); }
    .who button { flex: none; }
    label.check { display: flex; align-items: center; gap: 8px; font-size: 13px; margin-top: 14px; cursor: pointer; }
    label.check input { accent-color: var(--dev); width: 16px; height: 16px; margin: 0; }
    .reserve { margin-top: 14px; padding: 10px 12px; border-radius: 12px; background: rgba(255, 255, 255, 0.06); }
    .reserve-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; font-size: 14px; }
    .step { display: flex; align-items: center; gap: 4px; flex: none; }
    .step b { font-size: 20px; min-width: 56px; text-align: center; }
    .step button { width: 44px; height: 44px; border-radius: 50%; font: inherit; font-size: 24px; line-height: 1; padding: 0;
      cursor: pointer; color: var(--primary-text-color, #fff); background: rgba(255, 255, 255, 0.1); border: 1.5px solid var(--dev); }
    .step button:disabled { opacity: 0.35; cursor: default; border-color: rgba(255, 255, 255, 0.22); }
    .reserve .msg { margin-top: 6px; }
    .msg { font-size: 12px; margin-top: 8px; color: var(--secondary-text-color, #cecdcd); }
    .msg.err { color: #f91561; }
  `;

  // ---------------------------------------------------------------- helpers

  private get _ctl(): HoldControls | undefined {
    const explicit = this.config?.[this.device]?.controls;
    if (explicit) return explicit;
    // Auto-discover hold entity using the energy-manager naming convention
    const holdId = `input_datetime.em_manual_hold_${this.device}`;
    if (this.hass?.states[holdId]) {
      return { hold_entity: holdId };
    }
    return undefined;
  }

  private _st(id?: string): string | undefined {
    if (!id || !this.hass) return undefined;
    const s = this.hass.states[id]?.state;
    return s === "unavailable" || s === "unknown" ? undefined : s;
  }

  private _holdTs(): number {
    const id = this._ctl?.hold_entity;
    const ts = id ? Number(this.hass?.states[id]?.attributes?.timestamp ?? 0) : 0;
    return Number.isFinite(ts) ? ts : 0;
  }

  private _held(): boolean {
    return this._holdTs() > Date.now() / 1000;
  }

  private _holdHours(): number {
    return this._ctl?.hold_hours ?? 2;
  }

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has("hass") && this.hass) {
      // keep the checkbox in step with an indefinite hold set elsewhere
      if (this._held() && !this._reservePhase()) this._indefinite = this._holdTs() - Date.now() / 1000 > INDEFINITE_AFTER_S;
      if (this._heater === null && this.device === "eddi") {
        const h = this._st(this.config?.eddi?.heater_entity);
        this._heater = h && /2\s*$/.test(h) ? "Heater 2" : "Heater 1";
      }
      // clear the optimistic highlight once the device reports, or after 45 s
      if (this._pending && (this._current() === this._pending || Date.now() - this._pendingSince > 45000)) {
        this._pending = null;
      }
    }
  }

  private async _call(domain: string, service: string, data: Record<string, unknown>) {
    await this.hass.callService(domain, service, data);
  }

  private async _setHold(untilReleased = false) {
    const id = this._ctl?.hold_entity;
    if (!id) return;
    const ts = this._indefinite || untilReleased ? INDEFINITE_TS : Math.floor(Date.now() / 1000 + this._holdHours() * 3600);
    await this._call("input_datetime", "set_datetime", { entity_id: id, timestamp: ts });
  }

  private async _resume() {
    const id = this._ctl?.hold_entity;
    if (!id) return;
    this._error = "";
    this._note = "";
    try {
      await this._call("input_datetime", "set_datetime", { entity_id: id, timestamp: Math.floor(Date.now() / 1000) - 60 });
    } catch (e) {
      this._error = `Couldn't go back to automatic: ${(e as Error).message}`;
    }
  }

  private async _toggleIndefinite(e: Event) {
    this._indefinite = (e.target as HTMLInputElement).checked;
    // already on hold: apply the change straight away
    if (this._held()) {
      try { await this._setHold(); } catch (err) { this._error = (err as Error).message; }
    }
  }

  /** Run an action, then put the device on hold. */
  private async _act(pending: string | null, fn: () => Promise<void>, note = "", reserve: "Off" | "Fast" | "Boost" = "Off") {
    this._error = "";
    this._note = note;
    if (pending) { this._pending = pending; this._pendingSince = Date.now(); }
    try {
      const limited = this.device === "zappi" && this._reserve() !== null;
      // A reserve run ends on unplug or "Back to automatic", not after a set time.
      // Off goes in before the hold and a run goes in after it, so the
      // automation never sees a run without a hold.
      if (limited) await this._saveReserve();
      if (limited && reserve === "Off") await this._setReservePhase("Off");
      await this._setHold(limited && reserve !== "Off");
      if (limited && reserve !== "Off") await this._setReservePhase(reserve);
      await fn();
    } catch (e) {
      this._pending = null;
      this._note = "";
      this._error = `Didn't go through: ${(e as Error).message}`;
    }
  }

  // ------------------------------------------------------------ current mode

  private _current(): string | undefined {
    if (this.device === "zappi") return this._st(this.config?.zappi?.mode_entity);
    if (this.device === "eddi") return this._st(this._ctl?.mode_entity);
    const mode = this._st(this._ctl?.mode_entity);
    if (mode === "Export") return "Dump";
    if (mode === "Stopped") return "Stop";
    if (mode === "Normal") return this._st(this._ctl?.grid_charge_entity) === "on" ? "Charge" : "Normal";
    return undefined;
  }

  private _pillClass(value: string): string {
    if (this._pending) return this._pending === value ? "pill pending" : "pill";
    return this._current() === value ? "pill on" : "pill";
  }

  // --------------------------------------------------------- battery reserve

  /** Reserve level in %, or null when the reserve isn't set up. */
  private _reserve(): number | null {
    const c = this._ctl;
    if (!c?.reserve_entity || !this._st(c.reserve_state_entity)) return null;
    const v = parseFloat(this._st(c.reserve_entity) ?? "");
    return Number.isFinite(v) ? v : null;
  }

  /** Fast / Boost / Solar / Paused while a reserve run is on, otherwise undefined. */
  private _reservePhase(): string | undefined {
    if (this.device !== "zappi" || this._reserve() === null || !this._held()) return undefined;
    const p = this._st(this._ctl?.reserve_state_entity);
    return p === "Off" ? undefined : p;
  }

  private async _setReservePhase(option: string) {
    const id = this._ctl?.reserve_state_entity;
    if (!id || this._st(id) === option) return;
    await this._call("input_select", "select_option", { entity_id: id, option });
  }

  /** Lowest, highest and step size, from the helper. Never below 50%. */
  private _reserveRange(): { min: number; max: number; step: number } {
    const a = this.hass?.states[this._ctl?.reserve_entity ?? ""]?.attributes ?? {};
    return { min: Math.max(RESERVE_MIN, Number(a.min ?? RESERVE_MIN)), max: Number(a.max ?? 90), step: RESERVE_STEP };
  }

  private _stepReserve(dir: 1 | -1) {
    const { min, max, step } = this._reserveRange();
    const from = this._reserveDraft ?? this._reserve() ?? min;
    this._reserveDraft = Math.min(max, Math.max(min, Math.round(from / step) * step + dir * step));
    this._error = "";
    // only the last tap in a quick run is saved
    window.clearTimeout(this._reserveTimer);
    this._reserveTimer = window.setTimeout(() => void this._saveReserve(), 700);
  }

  /** Save a level that's still waiting, so a run never starts on the old one. */
  private async _saveReserve() {
    window.clearTimeout(this._reserveTimer);
    const value = this._reserveDraft;
    if (value === null) return;
    try {
      await this._call("input_number", "set_value", { entity_id: this._ctl?.reserve_entity, value });
    } catch (e) {
      this._error = `Didn't go through: ${(e as Error).message}`;
    } finally {
      // keep a newer tap if one came in while saving
      if (this._reserveDraft === value) this._reserveDraft = null;
    }
  }

  private _batteryLevel(): number | null {
    const v = parseFloat(this._st(this._ctl?.reserve_soc_entity ?? this.config?.battery?.soc_entity) ?? "");
    return Number.isFinite(v) ? Math.round(v) : null;
  }

  private _renderReserve() {
    const saved = this._reserve();
    if (saved === null) return nothing;
    const { min, max } = this._reserveRange();
    const value = this._reserveDraft ?? saved;
    const now = this._batteryLevel();
    return html`
      <div class="reserve" role="group" aria-label="Stop fast charging when batteries drop to">
        <div class="reserve-top">
          <span>Stop fast charging when batteries drop to</span>
          <div class="step">
            <button aria-label="Lower by ${RESERVE_STEP}%" ?disabled=${value <= min} @click=${() => this._stepReserve(-1)}>−</button>
            <b aria-live="polite">${value}%</b>
            <button aria-label="Raise by ${RESERVE_STEP}%" ?disabled=${value >= max} @click=${() => this._stepReserve(1)}>+</button>
          </div>
        </div>
        <div class="msg">${now !== null && now <= value
          ? `The batteries are at ${now}%, so Fast and boosts will use spare solar only.`
          : `Then the car uses spare solar only.${now !== null ? ` Batteries now ${now}%.` : ""}`}</div>
      </div>`;
  }

  /** What a reserve run is doing, for the box at the top. */
  private _reserveText(phase: string): string {
    const r = `${this._reserveDraft ?? this._reserve()}%`;
    const end = "Goes back to automatic when the car is unplugged";
    if (phase === "Fast") return `Fast until the batteries drop to ${r}, then spare solar only. ${end}.`;
    if (phase === "Boost") return `Boosting until the batteries drop to ${r}, then spare solar only. ${end} or the boost finishes.`;
    if (phase === "Paused") return `Paused until the batteries are back to ${r}. ${end}.`;
    return `The batteries dropped to ${r}, so the car is on spare solar only. ${end}.`;
  }

  // ----------------------------------------------------------------- zappi

  private _zappiMode(mode: string) {
    const entity = this.config?.zappi?.mode_entity;
    if (!entity) return;
    this._pending = mode;
    this._pendingSince = Date.now();
    this._error = "";
    window.clearTimeout(this._modeTimer);
    // only the last tap in a quick run is written to the zappi
    this._modeTimer = window.setTimeout(() => {
      // Fast again after the reserve was reached still has to restart the run
      if (this._st(entity) === mode && !(this._reserve() !== null && mode === "Fast" && this._reservePhase() !== "Fast")) {
        this._pending = null;
        return;
      }
      void this._act(mode, () => this._call("select", "select_option", { entity_id: entity, option: mode }), "",
        mode === "Fast" ? "Fast" : "Off");
    }, MODE_DEBOUNCE_MS);
  }

  private _zappiBoost(kwh: number) {
    const entity = this.config?.zappi?.mode_entity;
    if (!entity) return;
    void this._act(null, () => this._call("myenergi", "myenergi_boost", { entity_id: entity, amount: kwh }),
      `Boost of ${kwh} kWh sent`, this._reservePhase() === "Fast" ? "Fast" : "Boost");
  }

  private _zappiStopBoost() {
    const entity = this.config?.zappi?.mode_entity;
    if (!entity) return;
    void this._act(null, () => this._call("myenergi", "myenergi_stop_boost", { entity_id: entity }), "Boost stopped");
  }

  private _renderZappi() {
    const modes = this._ctl?.modes ?? ["Eco", "Eco+", "Fast"];
    const amounts = this._ctl?.boost_amounts ?? [5, 10, 20];
    const boosting = /boost/i.test(this._st(this.config?.zappi?.status_entity) ?? "");
    return html`
      <div class="lbl">Charge mode</div>
      <div class="row" role="group" aria-label="Charge mode">
        ${modes.map((m) => html`<button class=${this._pillClass(m)} aria-pressed=${this._current() === m}
          @click=${() => this._zappiMode(m)}>${m}</button>`)}
        <button class=${this._pillClass("Stopped")} aria-pressed=${this._current() === "Stopped"}
          @click=${() => this._zappiMode("Stopped")}>Off</button>
      </div>
      <div class="lbl">Boost</div>
      <div class="row">
        ${amounts.map((a) => html`<button class="chip" @click=${() => this._zappiBoost(a)}>+${a} kWh</button>`)}
        ${boosting ? html`<button class="chip ghost" @click=${() => this._zappiStopBoost()}>Stop boost</button>` : nothing}
      </div>
      ${this._renderReserve()}`;
  }

  // ------------------------------------------------------------------ eddi

  private _eddiBoost(minutes: number) {
    const entity = this._ctl?.mode_entity;
    const heater = this._heater ?? "Heater 1";
    if (!entity) return;
    void this._act(null, async () => {
      if (this._st(entity) !== "Normal") await this._call("select", "select_option", { entity_id: entity, option: "Normal" });
      await this._call("myenergi", "myenergi_eddi_boost", { entity_id: entity, target: heater, time: minutes });
    }, `Boosting ${heater.toLowerCase()} for ${minutes} min`);
  }

  private _eddiMode(mode: "Normal" | "Stopped") {
    const entity = this._ctl?.mode_entity;
    if (!entity || this._st(entity) === mode) return;
    void this._act(mode, () => this._call("select", "select_option", { entity_id: entity, option: mode }));
  }

  private _renderEddi() {
    const times = this._ctl?.boost_times ?? [30, 60];
    const heaters: Array<"Heater 1" | "Heater 2"> = ["Heater 1", "Heater 2"];
    const cur = this._current();
    const cls = (v: string) => (this._pending ? (this._pending === v ? "pill pending" : "pill") : cur === v ? "pill on" : "pill");
    return html`
      <div class="lbl">Boost</div>
      <div class="row">
        ${heaters.map((h) => html`<button class=${this._heater === h ? "pill on" : "pill"} aria-pressed=${this._heater === h}
          @click=${() => (this._heater = h)}>${h}</button>`)}
      </div>
      <div class="row" style="margin-top:6px">
        ${times.map((t) => html`<button class="chip" @click=${() => this._eddiBoost(t)}>${t} min</button>`)}
      </div>
      <div class="lbl">Use spare solar</div>
      <div class="row" role="group" aria-label="Use spare solar">
        <button class=${cls("Normal")} aria-pressed=${cur === "Normal"} @click=${() => this._eddiMode("Normal")}>On</button>
        <button class=${cls("Stopped")} aria-pressed=${cur === "Stopped"} @click=${() => this._eddiMode("Stopped")}>Off</button>
      </div>`;
  }

  // ----------------------------------------------------------------- libbi

  private _dumpBlocked(): { blocked: boolean; soc: number | null } {
    const c = this._ctl;
    const soc = parseFloat(this._st(c?.dump_block_entity) ?? "");
    if (!Number.isFinite(soc)) return { blocked: false, soc: null };
    return { blocked: soc >= (c?.dump_block_above ?? 95), soc };
  }

  private _libbi(choice: "Normal" | "Charge" | "Dump" | "Stop") {
    const c = this._ctl;
    const mode = c?.mode_entity;
    const grid = c?.grid_charge_entity;
    if (!mode) return;
    if (choice === "Dump") {
      const { blocked } = this._dumpBlocked();
      if (blocked) {
        this._note = "";
        this._error = "Discharge isn't available while the batteries are nearly full.";
        return;
      }
    }
    if (this._current() === choice) return;
    const wantMode = choice === "Dump" ? "Export" : choice === "Stop" ? "Stopped" : "Normal";
    const wantGrid = choice === "Charge" ? "on" : "off";
    void this._act(choice, async () => {
      // grid charge off first so the Libbi never sees Export + grid charge together
      if (grid && wantGrid === "off" && this._st(grid) === "on") await this._call("switch", "turn_off", { entity_id: grid });
      if (this._st(mode) !== wantMode) await this._call("select", "select_option", { entity_id: mode, option: wantMode });
      if (grid && wantGrid === "on" && this._st(grid) !== "on") await this._call("switch", "turn_on", { entity_id: grid });
    });
  }

  private _renderLibbi() {
    const opts: Array<"Normal" | "Charge" | "Dump" | "Stop"> = ["Normal", "Charge", "Dump", "Stop"];
    const { blocked } = this._dumpBlocked();
    return html`
      <div class="lbl">${this._ctl?.name ?? "Libbi"}</div>
      <div class="row" role="group" aria-label="Libbi mode">
        ${opts.map((o) => html`<button class=${this._pillClass(o) + (o === "Dump" && blocked ? " ghost" : "")}
          aria-pressed=${this._current() === o} @click=${() => this._libbi(o)}>${LIBBI_LABELS[o]}</button>`)}
      </div>
      ${blocked ? html`<div class="msg">Discharge isn't available while the batteries are nearly full.</div>` : nothing}`;
  }

  // ----------------------------------------------------------------- render

  /** Who is in charge right now: the system, or a person. */
  private _renderWho() {
    if (!this._ctl?.hold_entity) return nothing;
    const held = this._held();
    const phase = this._reservePhase();
    const ts = this._holdTs();
    const indefinite = held && ts - Date.now() / 1000 > INDEFINITE_AFTER_S;
    const until = new Date(ts * 1000).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    const hrs = this._holdHours();
    const how = this._indefinite ? "until you change it back" : `for ${hrs} hour${hrs === 1 ? "" : "s"}`;
    return html`
      <div class=${held ? "who manual" : "who"}>
        <ha-icon icon=${held ? "mdi:account" : "mdi:autorenew"}></ha-icon>
        <div class="who-text">
          <div class="who-title">${held ? "Set by a person" : "Automatic"}</div>
          <div class="who-sub">${phase ? this._reserveText(phase) : held
            ? (indefinite ? "Stays this way until someone changes it back." : `Goes back to automatic at ${until}.`)
            : `The system is choosing. Pick a setting below to take over ${how}.`}</div>
        </div>
        ${held ? html`<button class="pill" @click=${() => this._resume()}>Back to automatic</button>` : nothing}
      </div>`;
  }

  private _renderKeep() {
    if (!this._ctl?.hold_entity || this._reservePhase()) return nothing;
    return html`
      <label class="check">
        <input type="checkbox" .checked=${this._indefinite} @change=${(e: Event) => this._toggleIndefinite(e)} />
        Keep my choice until I change it back
      </label>`;
  }

  render() {
    if (!this.hass) return nothing;
    // zappi can render with just mode_entity (no controls block needed);
    // eddi and libbi still require controls
    const dev = this.device;
    if (dev !== "zappi" && !this._ctl) return nothing;
    if (dev === "zappi" && !this.config?.zappi?.mode_entity) return nothing;
    const colour = dev === "battery" ? COLORS.battery : COLORS[dev];
    const body = dev === "zappi" ? this._renderZappi() : dev === "eddi" ? this._renderEddi() : this._renderLibbi();
    return html`
      <div style="--dev:${colour};--on:${ON_COLOUR[dev]}">
        ${this._renderWho()}
        ${body}
        ${this._error ? html`<div class="msg err" role="alert">${this._error}</div>`
          : this._note ? html`<div class="msg" aria-live="polite">${this._note}</div>` : nothing}
        ${this._renderKeep()}
      </div>`;
  }
}

if (!customElements.get(CONTROLS_TAG)) {
  customElements.define(CONTROLS_TAG, MyenergiDeviceControls);
}
