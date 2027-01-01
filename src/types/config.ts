/**
 * Card configuration. All power entities are read in W (kW is converted
 * automatically from unit_of_measurement).
 *
 * Sign conventions:
 *  - battery.power_entity: positive = discharging, negative = charging
 *    (set `invert: true` if your sensor is the other way round)
 *  - grid.power_entity: positive = importing (or generator running)
 */
export interface PopupConfig {
  /** Pop-up heading. Defaults to the node's name (hub: blank). */
  title?: string;
  /** Any Lovelace card config. */
  card: Record<string, unknown>;
}

/**
 * Control strip at the top of a node's pop-up. Every action also sets
 * hold_entity (an input_datetime with date + time) to now + hold_hours, or to
 * 2099 when "keep my choice" is ticked, so automations can leave the
 * device alone while it's on manual.
 */
export interface HoldControls {
  hold_entity?: string;
  /** Default hold length in hours. Default 2. */
  hold_hours?: number;
  /** zappi: modes offered. Default ["Eco", "Eco+", "Fast"]. */
  modes?: string[];
  /** zappi: boost buttons in kWh. Default [5, 10, 20]. */
  boost_amounts?: number[];
  /**
   * zappi: battery level to keep (input_number, %). With reserve_state_entity,
   * adds − / + buttons (5% steps, 50% minimum) for the level that ends Fast and boosts.
   */
  reserve_entity?: string;
  /** zappi: input_select with Off / Fast / Boost / Solar / Paused, run by your automation. */
  reserve_state_entity?: string;
  /** zappi: battery level shown next to the reserve. Defaults to battery.soc_entity. */
  reserve_soc_entity?: string;
  /** eddi: boost buttons in minutes. Default [30, 60]. */
  boost_times?: number[];
  /** eddi / libbi: operating-mode select. */
  mode_entity?: string;
  /** libbi: charge-from-grid switch, used for "Charge". */
  grid_charge_entity?: string;
  /** libbi: block Dump (Export) when this sensor is at or above dump_block_above. */
  dump_block_entity?: string;
  dump_block_above?: number;
  /** libbi: heading over the buttons. Default "Libbi". */
  name?: string;
}

export interface NodeConfig {
  power_entity?: string;
  /**
   * Show any Lovelace card in a pop-up when the node is tapped.
   * Takes priority over tap_entity / more-info.
   */
  popup?: PopupConfig;
  /**
   * battery / eddi / zappi: entity opened (more-info + history) when the node
   * is tapped. Defaults to power_entity.
   */
  tap_entity?: string;
  name?: string;
  icon?: string;
  /** zappi / eddi / battery: control strip in the pop-up. */
  controls?: HoldControls;
}

/** One device in the priority editor. */
export interface PriorityDevice {
  /** Which node's name, icon and colour to use. */
  node: "zappi" | "eddi" | "battery";
  /** The device's myenergi priority (number entity, 1 = first for surplus). */
  entity: string;
  /**
   * Optional helper (input_number) holding the chosen priority. When set, the
   * card writes this instead of `entity`, and an automation copies it to the
   * device. Use it if an automation keeps priorities in line.
   */
  target_entity?: string;
  /** Override the node's name. */
  name?: string;
}

/**
 * Drag-and-drop device priority, as in the myenergi app. Long-press a listed
 * node (or use the button in its pop-up) to open it.
 */
export interface PriorityConfig {
  /** Pop-up heading. Default "Device priority". */
  title?: string;
  devices: PriorityDevice[];
}

export interface CardConfig {
  type: string;
  /** Optional header text. Omit for no header. */
  title?: string;

  hub?: {
    /** Entity giving self-consumption / solar share %, otherwise calculated. */
    self_consumption_entity?: string;
    /**
     * Standard HA action run when the centre is tapped (navigate, more-info,
     * url, perform-action, fire-dom-event…). Defaults to the Energy dashboard.
     */
    tap_action?: Record<string, unknown>;
    /**
     * Show any Lovelace card in a pop-up when the centre is tapped.
     * Takes priority over tap_action.
     */
    popup?: PopupConfig;
    /** false hides the leaf and shows the percentage larger. Default true. */
    show_leaf?: boolean;
  };

  home?: NodeConfig;

  solar?: NodeConfig & {
    daily_entity?: string;
  };

  battery?: NodeConfig & {
    soc_entity?: string;
    invert?: boolean;
    /** Net flow below this many watts shows the battery as idle. Default 100. */
    idle_threshold_w?: number;
    /**
     * Entity (or list) that shows a boost badge, e.g. a libbi status sensor
     * ("Target Charge", "Duration Charging", "Boost…") or a charge-from-grid
     * switch (state "on").
     */
    boost_entity?: string | string[];
  };

  /** Grid connection, or generator for off-grid sites. */
  grid?: NodeConfig & {
    /** Hide the node while it's idle; the others spread out to fill the ring. Handy for generators. */
    hide_when_idle?: boolean;
  };

  zappi?: NodeConfig & {
    /** e.g. select.zappi_charge_mode — shown under the label */
    mode_entity?: string;
    /** e.g. sensor.zappi_status — shows a check when fully charged, up arrows when boosting */
    status_entity?: string;
    /** e.g. sensor.zappi_plug_status — shows a crossed-out plug when no car is connected, pause bars when one is but isn't charging */
    plug_entity?: string;
    /**
     * Optional entity that forces the max-rate arrow while charging, e.g. an
     * energy-manager mode select. The arrow shows when its state is one of
     * max_rate_states (default ["Dump"]). Fast mode and boosting always show it.
     */
    max_rate_entity?: string;
    max_rate_states?: string[];
  };

  eddi?: NodeConfig & {
    /** e.g. sensor.eddi_status — shown under the label; check at max temp, up arrows when boosting */
    status_entity?: string;
    /** e.g. sensor.eddi_active_heater — shows 1 or 2 on the node while heating */
    heater_entity?: string;
  };

  priorities?: PriorityConfig;

  display?: {
    flow_animation_speed?: "auto" | "fast" | "slow" | "off";
    /** Below this many watts a flow is treated as idle. Default 30. */
    idle_threshold_w?: number;
  };
}
