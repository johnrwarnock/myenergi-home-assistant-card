export type NodeId = "home" | "grid" | "solar" | "battery" | "zappi" | "eddi";

export interface NodeDef {
  id: NodeId;
  label: string;
  icon: string;
  color: string;
  powerW: number;
  subLabel?: string;
  socPct?: number | null;
  houseMood?: "smile" | "neutral" | "frown";
  active: boolean;
  complete?: boolean;
  /** Device is on a manual / timed boost — shows an up-arrow badge */
  boosting?: boolean;
  /** eddi only: which heater output is active ("1" / "2") */
  heater?: string;
  /** zappi only: charging at the maximum rate (Fast, boost, or a configured max-rate state) */
  maxRate?: boolean;
  /** On manual hold from the card's controls */
  held?: boolean;
  /** zappi only: no car plugged in */
  unplugged?: boolean;
  /** zappi: car plugged in but not drawing power (and not full). eddi: paused or stopped. */
  paused?: boolean;
  /** Entity whose more-info dialog opens when the node is tapped */
  tapEntity?: string;
  hidden?: boolean;
}

export interface SpokeDef {
  node: NodeId;
  powerW: number;
  /** 'in' = node → hub, 'out' = hub → node */
  direction: "in" | "out" | "idle";
  chevronColor: string;
}

export interface CardState {
  nodes: NodeDef[];
  spokes: SpokeDef[];
  selfConsumptionPct: number | null;
}
