// Element names, stamped at build time: "myenergi-flow-card" for the release,
// "myenergi-flow-card-dev" for the dev build (DEV=1), so a dev copy can load next to
// the HACS release without either build claiming the other's elements.
declare const __CARD_TAG__: string;

export const CARD_TAG: string = __CARD_TAG__;
export const CONTROLS_TAG: string = CARD_TAG.replace("-flow-card", "-device-controls");
