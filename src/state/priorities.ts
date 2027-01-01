import type { PriorityDevice } from "../types/config.js";
import { toPriorities, type DevId, type Levels } from "../controls/priority-order.js";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Hass = any;

export const DEFAULT_NAMES: Record<DevId, string> = { zappi: "zappi", eddi: "eddi", battery: "libbi" };

function num(hass: Hass, entity?: string): number | null {
  const s = entity ? hass?.states?.[entity]?.state : undefined;
  const n = s === undefined ? NaN : Number(s);
  return Number.isFinite(n) ? n : null;
}

/** The chosen priority: the helper if there is one, else the device's own. */
export function chosenPriority(hass: Hass, d: PriorityDevice): number | null {
  return num(hass, d.target_entity ?? d.entity);
}

/** Levels from Home Assistant, highest first. Devices with no reading go last, on their own. */
export function levelsFromHass(hass: Hass, devices: PriorityDevice[]): Levels {
  const known = devices.filter((d) => chosenPriority(hass, d) !== null);
  const values = [...new Set(known.map((d) => chosenPriority(hass, d)!))].sort((a, b) => a - b);
  const levels: Levels = values.map((v) => known.filter((d) => chosenPriority(hass, d) === v).map((d) => d.node));
  for (const d of devices) if (chosenPriority(hass, d) === null) levels.push([d.node]);
  return levels;
}

/** The device hasn't caught up with the chosen priority yet (helper set, device not updated). */
export function lagging(hass: Hass, d: PriorityDevice): boolean {
  if (!d.target_entity) return false;
  const want = num(hass, d.target_entity);
  const have = num(hass, d.entity);
  return want !== null && have !== null && want !== have;
}

/** Write the new order: only the devices whose number changes. */
export async function writeLevels(hass: Hass, devices: PriorityDevice[], next: Levels): Promise<void> {
  const prio = toPriorities(next);
  await Promise.all(
    devices
      .filter((d) => prio[d.node] !== undefined && chosenPriority(hass, d) !== prio[d.node])
      .map((d) => {
        const entity = d.target_entity ?? d.entity;
        const domain = entity.startsWith("input_number.") ? "input_number" : "number";
        return hass.callService(domain, "set_value", { entity_id: entity, value: prio[d.node] });
      })
  );
}

/** What libbi will and won't power, given the order. libbi only powers devices above it. */
export function libbiNote(levels: Levels, name: (id: DevId) => string): string {
  const at = levels.findIndex((l) => l.includes("battery"));
  if (at < 0) return "";
  const others = levels.flat().filter((id) => id !== "battery");
  if (!others.length) return "";
  const list = (ids: DevId[], joiner = " and ") => ids.map(name).join(joiner);
  const above = levels.slice(0, at).flat();
  const notAbove = others.filter((id) => !above.includes(id));
  const libbi = name("battery");
  if (!above.length) return `${libbi} is first, so it won't power ${list(others, " or ")} from the battery. It still powers the house.`;
  if (!notAbove.length) return `${libbi} is last, so it can power ${list(above)} from the battery.`;
  return `${libbi} can power ${list(above)} from the battery, but not ${list(notAbove, " or ")}: it only powers devices ahead of it.`;
}
