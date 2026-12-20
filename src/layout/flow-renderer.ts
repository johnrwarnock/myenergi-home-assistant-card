import { svg } from "lit";
import type { NodePosition } from "./radial-layout.js";
import type { SpokeDef } from "../types/flow.js";
import { CENTRE_X, CENTRE_Y, HUB_R, NODE_R, COLORS } from "./theme.js";

/** Seconds per chevron cycle — faster for bigger flows. */
function chevDuration(powerW: number, speed: string): number {
  if (speed === "off") return 0;
  if (speed === "fast") return 0.8;
  if (speed === "slow") return 3;
  const abs = Math.abs(powerW);
  if (abs <= 0) return 0;
  // light trickles (under 0.6 kW) crawl, so they read as small at a glance
  if (abs < 600) return 6;
  return Math.max(0.6, Math.min(3, 7500 / abs));
}

/** Chevrons on a spoke: 1–2 for light flows, rising to a maximum of 4. */
function chevCount(powerW: number): number {
  const abs = Math.abs(powerW);
  if (abs < 300) return 1;
  if (abs < 1500) return 2;
  if (abs < 5000) return 3;
  return 4;
}

function spokeWidth(powerW: number): number {
  return Math.min(8, 2 + Math.sqrt(Math.max(0, powerW) / 1000) * 2);
}

export function renderSpokes(
  spokes: SpokeDef[],
  positions: NodePosition[],
  animSpeed = "auto"
) {
  const posMap = new Map(positions.map((p) => [p.id, p]));

  return spokes.map((spoke) => {
    const node = posMap.get(spoke.node);
    if (!node) return svg``;

    const dx = node.cx - CENTRE_X;
    const dy = node.cy - CENTRE_Y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const ux = dx / dist;
    const uy = dy / dist;

    // hub edge → node edge
    const hx = CENTRE_X + ux * HUB_R;
    const hy = CENTRE_Y + uy * HUB_R;
    const nx = node.cx - ux * NODE_R;
    const ny = node.cy - uy * NODE_R;

    // Draw the animated line in the direction of flow
    const [x1, y1, x2, y2] =
      spoke.direction === "in" ? [nx, ny, hx, hy] : [hx, hy, nx, ny];

    const dur = chevDuration(spoke.powerW, animSpeed);
    const isActive = spoke.direction !== "idle" && dur > 0;
    const width = spokeWidth(spoke.powerW);
    const count = chevCount(spoke.powerW);

    return svg`
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
        stroke="${COLORS.spokeTrack}" stroke-width="2" stroke-linecap="round"/>
      ${
        isActive
          ? svg`
              <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
                stroke="${spoke.chevronColor}" stroke-width="${width}" stroke-linecap="round" opacity="0.45"/>
              ${Array.from({ length: count }, (_, i) => i).map(
                (index) => svg`
                  <g>
                    <animateMotion
                      dur="${dur}s"
                      begin="${(-dur * index) / count}s"
                      repeatCount="indefinite"
                      rotate="auto"
                      path="M ${x1} ${y1} L ${x2} ${y2}"/>
                    <path d="M -5 -5 L 0 0 L -5 5"
                      fill="none"
                      stroke="${spoke.chevronColor}"
                      stroke-width="${Math.max(1.5, width * 0.42)}"
                      stroke-linecap="round"
                      stroke-linejoin="round"/>
                  </g>
                `
              )}
            `
          : ""
      }
    `;
  });
}
