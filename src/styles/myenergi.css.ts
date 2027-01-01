import { css } from "lit";
import { NODE_ICON_SIZE } from "../layout/theme.js";

export const cardStyles = css`
  @font-face {
    font-family: "Overpass";
    font-style: normal;
    font-weight: 100;
    font-display: swap;
    src: url("https://fonts.gstatic.com/s/overpass/v19/qFda35WCmI96Ajtm83upeyoaX6QPnlo6_PLrOQ.ttf") format("truetype");
  }

  @font-face {
    font-family: "Overpass";
    font-style: normal;
    font-weight: 400;
    font-display: swap;
    src: url("https://fonts.gstatic.com/s/overpass/v19/qFda35WCmI96Ajtm83upeyoaX6QPnlo6_PPrOQ.ttf") format("truetype");
  }

  @font-face {
    font-family: "Overpass";
    font-style: normal;
    font-weight: 700;
    font-display: swap;
    src: url("https://fonts.gstatic.com/s/overpass/v19/qFda35WCmI96Ajtm83upeyoaX6QPnlo6G_TbPpqKl8Kuo8Az.woff2") format("woff2");
  }

  :host {
    display: block;
  }

  ha-card {
    background: var(--myenergi-flow-bg, #1a1a1a);
    padding: 12px 8px 8px;
    color: #ffffff;
    font-family: "Overpass", sans-serif;
    font-weight: 700;
    user-select: none;
  }

  .card-header {
    font-size: 18.4px;
    font-weight: 700;
    padding: 0 8px 4px;
    color: var(--primary-text-color, #fff);
  }

  .card-svg {
    display: block;
    width: 100%;
    max-width: 460px;
    margin: 0 auto;
    height: auto;
    overflow: visible;
  }

  .node-icon {
    --mdc-icon-size: ${NODE_ICON_SIZE}px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: ${NODE_ICON_SIZE}px;
    height: ${NODE_ICON_SIZE}px;
    color: #ffffff;
  }

  .tappable {
    cursor: pointer;
    outline: none;
  }

  .pressable {
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    user-select: none;
  }

  /* Nodes and spokes swing round the hub to their new slot when the priority order changes.
     The transforms share one function list, so the angle is what animates: they travel along the ring. */
  .node-pos {
    transform-origin: 0 0;
    transition: transform 420ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 200ms;
  }
  .pivot {
    transition: transform 420ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  .node-pos.dragging, .pivot.dragging {
    transition: none;
  }
  .node-pos.dragging {
    filter: drop-shadow(0 6px 10px rgba(0, 0, 0, 0.7));
  }
  .spokes, .hub-layer {
    transition: opacity 200ms;
  }
  .node-fixed {
    transition: opacity 200ms;
  }
  .arranging .spokes, .arranging .hub-layer, .node-fixed.faded {
    opacity: 0.3;
    pointer-events: none;
  }
  .arranging .pressable {
    cursor: grab;
    touch-action: none;
  }
  .node-pos.dragging .pressable {
    cursor: grabbing;
  }
  @media (prefers-reduced-motion: reduce) {
    .node-pos, .pivot { transition: none; }
  }

  .rail {
    pointer-events: none;
    animation: rail-in 250ms ease-out;
  }
  @keyframes rail-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .arrange {
    padding: 0 16px 14px;
    font-size: 13px;
    line-height: 1.4;
    color: var(--secondary-text-color, #cecdcd);
  }
  .arrange-top {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .arrange-top span { flex: 1; }
  .done {
    flex: none;
    font: inherit;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    border-radius: 999px;
    padding: 8px 18px;
    color: #111;
    background: #ffffff;
    border: 0;
  }
  .arrange-msg { margin-top: 8px; }
  .arrange-msg.err { color: #f91561; }

  .tappable:focus-visible > circle:first-child {
    stroke: #ffffff55;
    stroke-width: 1.5;
  }

  .node-icon.idle {
    color: #8a8a8a;
  }

  @keyframes chev {
    from { stroke-dashoffset: 0; }
    to   { stroke-dashoffset: -36; }
  }

  @media (prefers-reduced-motion: reduce) {
    line { animation: none !important; }
  }
`;
