import { svg, nothing } from "lit";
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

/** At or above this flow, a spoke carries two chevrons instead of one. */
const TWO_CHEVRONS_W = 2000;

/** Width of the soft band: wider for bigger flows, as in the myenergi app. */
function spokeWidth(powerW: number): number {
  return Math.min(18, 5 + Math.sqrt(Math.max(0, powerW) / 1000) * 4.5);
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
    const flowing = spoke.direction !== "idle";
    const width = spokeWidth(spoke.powerW);

    if (!flowing) {
      return svg`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
        stroke="${COLORS.spokeTrack}" stroke-width="2.5" stroke-linecap="round"/>`;
    }
    // A soft band in the flow's colour, with chevrons riding along it: one, or two
    // (half a cycle apart) once the flow reaches 2 kW.
    const count = Math.abs(spoke.powerW) >= TWO_CHEVRONS_W ? 2 : 1;
    return svg`
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
        stroke="${spoke.chevronColor}" stroke-width="${width}" stroke-linecap="butt" opacity="0.42"/>
      ${
        dur > 0
          ? Array.from({ length: count }, (_, i) => svg`
              <g>
                <animateMotion dur="${dur}s" begin="${(-dur * i) / count}s" repeatCount="indefinite" rotate="auto"
                  path="M ${x1} ${y1} L ${x2} ${y2}"/>
                <path d="M -4 -6.5 L 2.5 0 L -4 6.5" fill="none" stroke="${spoke.chevronColor}"
                  stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
              </g>`)
          : nothing
      }
    `;
  });
}
