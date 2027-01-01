import { svg } from "lit";
import type { NodeId } from "../types/flow.js";
import { NODE_ICON_SIZE } from "../layout/theme.js";

const icon = (paths: unknown) =>
  svg`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.95"
    stroke-linecap="round" stroke-linejoin="round" width="${NODE_ICON_SIZE}" height="${NODE_ICON_SIZE}">${paths}</svg>`;

export const homeIcon = (mood: "smile" | "neutral" | "frown" = "neutral") =>
  icon(svg`
    <path d="M2.5 11.5 12 3.8l9.5 7.7"/>
    <path d="M5 9.6v10.9h14V9.6"/>
    <path d="M15.6 6.6V4h2.4v4.5"/>
    <circle cx="9.6" cy="13" r=".7" fill="currentColor" stroke="none"/>
    <circle cx="14.4" cy="13" r=".7" fill="currentColor" stroke="none"/>
    ${
      mood === "smile"
        ? svg`<path d="M9.8 16.1q2.2 2.1 4.4 0"/>`
        : mood === "frown"
          ? svg`<path d="M9.8 17.6q2.2-2.1 4.4 0"/>`
          : svg`<path d="M10 16.8h4"/>`
    }
  `);

export const gridIcon = () =>
  icon(svg`
    <path d="M12 2.5 7.6 21.5M12 2.5l4.4 19"/>
    <path d="M5 7h14M6.5 10.5h11"/>
    <path d="M10.6 7l3.6 3.5-5 5 6.2 6M13.4 7l-3.6 3.5 5 5-6.2 6"/>
  `);

export const solarIcon = () =>
  icon(svg`
    <path d="M9.2 6.2a2.8 2.8 0 0 1 5.6 0"/>
    <path d="M12 1.6v1.3M8.3 3.1l.9.9M15.7 3.1l-.9.9M6.8 6.2h1.1M16.1 6.2h1.1"/>
    <path d="M4.6 8.4h14.8l2 7.6H2.6z"/>
    <path d="M3.6 12.2h16.8M9.6 8.4 9 16M14.4 8.4l.6 7.6"/>
    <path d="M12 16v3.6M8.6 20.5h6.8"/>
  `);

export const libbiIcon = (socPct: number | null = null) => {
  const filledBars = socPct === null ? 0 : Math.floor(Math.max(0, Math.min(100, socPct)) / 10);
  return icon(svg`
    <g transform="rotate(90 12 12)">
      <rect x="6" y="4" width="12" height="18" rx="2"/>
      <path d="M10 2h4"/>
      ${Array.from({ length: 10 }, (_, i) =>
        svg`<path d="M8 ${6.5 + (9 - i) * 1.45}h8"
          stroke-width="0.6"
          opacity="${i < filledBars ? 1 : 0.25}"/>`
      )}
    </g>
  `);
};

export const zappiIcon = () =>
  icon(svg`
    <!-- the sill stops at each wheel instead of running through it -->
    <path d="M5.6 17.2H3v-3.4l1.7-3.6a2 2 0 0 1 1.8-1.1h8.1a2 2 0 0 1 1.6.8l2.5 3.3 1.5.5a1.4 1.4 0 0 1 .9 1.3v2.2h-2.6"/>
    <path d="M9.2 17.2h5.6"/>
    <circle cx="7.4" cy="17.4" r="1.8"/>
    <circle cx="16.6" cy="17.4" r="1.8"/>
    <path d="M4.2 10.6V8.6a3.8 3.8 0 0 1 3.8-3.8h6.4"/>
    <path d="M14.4 3.2h2.8v3.2h-2.8zM17.2 4h1.9M17.2 5.6h1.9"/>
  `);

export const eddiIcon = () =>
  icon(svg`
    <path d="M5.2 20.5a2 2 0 0 1-2-2V8.4a3 3 0 0 1 3-3h3.6a3 3 0 0 1 3 3v10.1a2 2 0 0 1-2 2z"/>
    <path d="M3.2 16.8h9.6"/>
    <path d="M8 5.4V3.6A1.6 1.6 0 0 1 9.6 2h6.2a2 2 0 0 1 2 2v2.4"/>
    <path d="M15.2 6.6h5.2"/>
    <path d="M16 9.2l-.4 1.6M17.8 9.2v1.6M19.6 9.2l.4 1.6"/>
  `);

export const leafIcon = () =>
  svg`<svg viewBox="0 0 24 24" width="20" height="20">
    <path fill="#55FF00" d="M2 1c8 0 15 3 18 9 3 6-1 12-7 13C7 24 2 18 2 11 2 7 2 3 2 1z"/>
    <path d="M4 3 20 21M8 8l-4 1m8 3-5 1m9-1 2-4m-5 9 3-1"
      fill="none" stroke="#1a1a1a" stroke-width="0.65" stroke-linecap="round"/>
  </svg>`;

export const M2_DEFAULT_ICONS: Record<NodeId, string> = {
  home: "mdi:home",
  grid: "mdi:transmission-tower",
  solar: "mdi:solar-panel",
  battery: "mdi:home-battery",
  zappi: "mdi:ev-station",
  eddi: "mdi:water-boiler",
};

export const m2NodeIcon = (
  id: NodeId,
  socPct: number | null = null,
  houseMood: "smile" | "neutral" | "frown" = "neutral"
) => {
  switch (id) {
    case "home":
      return homeIcon(houseMood);
    case "grid":
      return gridIcon();
    case "solar":
      return solarIcon();
    case "battery":
      return libbiIcon(socPct);
    case "zappi":
      return zappiIcon();
    case "eddi":
      return eddiIcon();
  }
};
