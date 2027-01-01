import type { PriorityDevice } from "../types/config.js";

export type DevId = PriorityDevice["node"];
/** Priority levels, highest first. Devices in the same level share surplus equally. */
export type Levels = DevId[][];
/** Where a dragged device would land: its own new level before `index`, or sharing level `index`. */
export type Drop = { kind: "insert" | "join"; index: number };

export const same = (a: Levels, b: Levels) => JSON.stringify(a) === JSON.stringify(b);

/** Move `id` to `drop` in `levels` (computed against the original levels). */
export function applyDrop(levels: Levels, id: DevId, drop: Drop): Levels {
  const out: Levels = [];
  levels.forEach((lvl, i) => {
    if (drop.kind === "insert" && drop.index === i) out.push([id]);
    const rest = lvl.filter((d) => d !== id);
    if (drop.kind === "join" && drop.index === i) rest.push(id);
    out.push(rest);
  });
  if (drop.kind === "insert" && drop.index >= levels.length) out.push([id]);
  return out.filter((l) => l.length > 0);
}

/** Every drop position, top to bottom: insert 0, join 0, insert 1, join 1 … insert n. */
export function allDrops(n: number): Drop[] {
  const out: Drop[] = [];
  for (let i = 0; i < n; i++) out.push({ kind: "insert", index: i }, { kind: "join", index: i });
  out.push({ kind: "insert", index: n });
  return out;
}

/** Arrow-key move: the nearest position up (-1) or down (+1) that changes the order, or null. */
export function stepMove(levels: Levels, id: DevId, step: -1 | 1): Levels | null {
  const drops = allDrops(levels.length);
  const at = levels.findIndex((l) => l.includes(id));
  if (at < 0) return null;
  for (let pos = 2 * at + 1 + step; pos >= 0 && pos < drops.length; pos += step) {
    const next = applyDrop(levels, id, drops[pos]);
    if (!same(next, levels)) return next;
  }
  return null;
}

/** Priority number (1 = first) for each device. */
export function toPriorities(levels: Levels): Partial<Record<DevId, number>> {
  const out: Partial<Record<DevId, number>> = {};
  levels.forEach((lvl, i) => lvl.forEach((id) => (out[id] = i + 1)));
  return out;
}

// ---------------------------------------------------------------- ring layout

/** Default clockwise order of the devices on the ring (between solar and grid). */
export const DEVICE_CLOCKWISE: DevId[] = ["battery", "eddi", "zappi"];

/**
 * Devices clockwise round the ring, lowest priority first, so priority 1 sits
 * next to the house on its left (going anticlockwise from the house = priority order).
 * Devices sharing a level keep their default order. Devices with no priority go first.
 */
export function clockwiseDevices(levels: Levels, visible: DevId[]): DevId[] {
  const listed = levels.flat();
  const byDefault = (a: DevId, b: DevId) => DEVICE_CLOCKWISE.indexOf(a) - DEVICE_CLOCKWISE.indexOf(b);
  const unlisted = visible.filter((d) => !listed.includes(d)).sort(byDefault);
  const ordered = [...levels].reverse().flatMap((l) => [...l].sort(byDefault));
  return [...unlisted, ...ordered.filter((d) => visible.includes(d))];
}

/**
 * Fractional slot index of a pointer at `angle` (degrees clockwise from 12
 * o'clock) along the device slots at `slotAngles` (clockwise, ascending).
 * The gap between the last and first slot (through the house) is split in half.
 */
export function ringCoordinate(angle: number, slotAngles: number[]): number {
  const m = slotAngles.length;
  if (m <= 1) return 0;
  const first = slotAngles[0];
  const span = slotAngles[m - 1] - first;
  const gap = 360 - span;
  let rel = (((angle - first) % 360) + 360) % 360;
  if (rel > span + gap / 2) rel -= 360;
  if (rel <= 0) return Math.max(-0.49, rel / (slotAngles[1] - first));
  if (rel >= span) return Math.min(m - 1 + 0.49, m - 1 + (rel - span) / (slotAngles[m - 1] - slotAngles[m - 2]));
  let k = 0;
  while (slotAngles[k + 1] - first < rel) k++;
  return k + (rel - (slotAngles[k] - first)) / (slotAngles[k + 1] - slotAngles[k]);
}

/** Within this many slots of another device, a drop shares its level. */
export const JOIN_RADIUS = 0.3;

/**
 * Where device `id`, dragged to ring coordinate `u`, lands. Measured against the
 * layout before the drag (`baseCw`), so the preview moving nodes around can't make
 * the target flicker. Null when it wouldn't change anything.
 */
export function ringDrop(levels: Levels, id: DevId, baseCw: DevId[], u: number): Drop | null {
  const others = baseCw.map((d, i) => ({ d, i })).filter((o) => o.d !== id);
  const over = others.find((o) => Math.abs(u - o.i) < JOIN_RADIUS);
  const result = (drop: Drop) => (same(applyDrop(levels, id, drop), levels) ? null : drop);
  if (over) {
    const index = levels.findIndex((l) => l.includes(over.d));
    return index < 0 ? null : result({ kind: "join", index });
  }
  // others clockwise-before the pointer = the dragged device's clockwise position
  const want = others.filter((o) => o.i < u).length;
  let best: Drop | null = null;
  let bestDiff = Infinity;
  for (const drop of allDrops(levels.length)) {
    if (drop.kind !== "insert") continue;
    const at = clockwiseDevices(applyDrop(levels, id, drop), baseCw).indexOf(id);
    const diff = Math.abs(at - want);
    if (diff < bestDiff) { best = drop; bestDiff = diff; }
  }
  return best ? result(best) : null;
}
