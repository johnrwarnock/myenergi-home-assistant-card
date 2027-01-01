export const COLORS = {
  card: "#303030",
  stroke: "#3a3a3a",
  grid: "#F91561",
  solar: "#55FF00",
  zappi: "#0086FF",
  eddi: "#56C1DD",
  home: "#F91CDF",
  battery: "#FF9234",
  leafGreen: "#55FF00",
  text: "#ffffff",
  muted: "#cecdcd",
  dim: "#6b6b6b",
  /** Idle node: a flat dark disc. */
  idleFill: "#2e2e2e",
  idleIcon: "#8a8a8a",
  badge: "#0b0b0b",
  spokeTrack: "rgba(255,255,255,0.12)",
} as const;

export const HUB_R = 44;
export const NODE_R = 39;
export const NODE_ICON_SIZE = NODE_R * 2 * 0.65;
export const ORBIT_R = 146;

/** Card SVG viewBox dimensions */
export const SVG_W = 380;
export const SVG_H = 458;
export const CENTRE_X = SVG_W / 2;
export const CENTRE_Y = 228;

/**
 * Clockwise slots from 12 o'clock, as in the myenergi app: house, grid/generator, solar,
 * then the devices (battery, eddi, zappi by default; their order follows priority).
 */
export const SLOT_ORDER = ["home", "grid", "solar", "battery", "eddi", "zappi"] as const;
