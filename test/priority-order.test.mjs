// Run: node test/priority-order.test.mjs   (transpiles the TS module on the fly)
import ts from "typescript";
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";

const src = readFileSync(new URL("../src/controls/priority-order.ts", import.meta.url), "utf8");
const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 } }).outputText;
const file = join(mkdtempSync(join(tmpdir(), "prio-")), "priority-order.mjs");
writeFileSync(file, js);
const { applyDrop, stepMove, toPriorities, allDrops } = await import(file);

const L = [["zappi"], ["eddi"], ["battery"]];
let n = 0;
const eq = (a, b, msg) => { assert.deepEqual(a, b, msg); n++; };

// reorder
eq(applyDrop(L, "battery", { kind: "insert", index: 0 }), [["battery"], ["zappi"], ["eddi"]], "libbi to top");
eq(applyDrop(L, "zappi", { kind: "insert", index: 3 }), [["eddi"], ["battery"], ["zappi"]], "zappi to bottom");
eq(applyDrop(L, "zappi", { kind: "insert", index: 2 }), [["eddi"], ["zappi"], ["battery"]], "zappi down one");
// no-ops: dropping a lone device next to itself
eq(applyDrop(L, "eddi", { kind: "insert", index: 1 }), L, "insert before own level");
eq(applyDrop(L, "eddi", { kind: "insert", index: 2 }), L, "insert after own level");
eq(applyDrop(L, "eddi", { kind: "join", index: 1 }), L, "join own level");
// share
eq(applyDrop(L, "battery", { kind: "join", index: 1 }), [["zappi"], ["eddi", "battery"]], "libbi shares with eddi");
eq(applyDrop(L, "zappi", { kind: "join", index: 2 }), [["eddi"], ["battery", "zappi"]], "zappi joins libbi, gap closes");
// split out of a shared level
const S = [["zappi", "eddi"], ["battery"]];
eq(applyDrop(S, "eddi", { kind: "insert", index: 0 }), [["eddi"], ["zappi"], ["battery"]], "split above");
eq(applyDrop(S, "eddi", { kind: "insert", index: 1 }), [["zappi"], ["eddi"], ["battery"]], "split below");
eq(applyDrop([["zappi", "eddi", "battery"]], "eddi", { kind: "insert", index: 1 }), [["zappi", "battery"], ["eddi"]], "split from triple");
// priorities are contiguous from 1
eq(toPriorities([["eddi", "battery"], ["zappi"]]), { eddi: 1, battery: 1, zappi: 2 }, "numbers");
// arrow keys walk: own level -> share above -> own level above
eq(stepMove(L, "battery", -1), [["zappi"], ["eddi", "battery"]], "up 1: share with eddi");
eq(stepMove([["zappi"], ["eddi", "battery"]], "battery", -1), [["zappi"], ["battery"], ["eddi"]], "up 2: own level above eddi");
eq(stepMove([["zappi"], ["battery"], ["eddi"]], "battery", -1), [["zappi", "battery"], ["eddi"]], "up 3: share with zappi");
eq(stepMove([["zappi", "battery"], ["eddi"]], "battery", -1), [["battery"], ["zappi"], ["eddi"]], "up 4: top");
eq(stepMove([["battery"], ["zappi"], ["eddi"]], "battery", -1), null, "already top");
eq(stepMove(L, "battery", 1), null, "already bottom");
eq(stepMove([["zappi", "eddi"]], "eddi", 1), [["zappi"], ["eddi"]], "down out of shared");
// every drop result keeps all devices exactly once
for (const lv of [L, S, [["zappi", "eddi", "battery"]]]) for (const id of lv.flat()) for (const d of allDrops(lv.length)) {
  const r = applyDrop(lv, id, d);
  eq(r.flat().sort(), lv.flat().sort(), "devices preserved");
  assert.ok(r.every((l) => l.length), "no empty levels"); 
}
console.log(`priority-order: ${n} checks passed`);

// ---- ring layout
const { clockwiseDevices, ringCoordinate, ringDrop } = await import(file);
const ALL = ["battery", "eddi", "zappi"];
eq(clockwiseDevices(L, ALL), ["battery", "eddi", "zappi"], "default priorities = default ring (zappi next to house)");
eq(clockwiseDevices([["battery"], ["zappi"], ["eddi"]], ALL), ["eddi", "zappi", "battery"], "libbi first sits next to the house");
eq(clockwiseDevices([["zappi"], ["eddi", "battery"]], ALL), ["battery", "eddi", "zappi"], "shared keeps default order");
eq(clockwiseDevices([["zappi"], ["eddi"]], ALL), ["battery", "eddi", "zappi"], "unlisted device goes first clockwise");
// 5 visible nodes: home 0, solar 72, then device slots 144, 216, 288
const A = [144, 216, 288];
eq(ringCoordinate(144, A), 0, "on slot 0"); eq(ringCoordinate(252, A), 1.5, "between 1 and 2");
eq(ringCoordinate(288, A), 2, "on slot 2"); eq(ringCoordinate(350, A) > 2, true, "past last slot, towards house");
eq(ringCoordinate(10, A), 2.49, "just right of house counts as nearest the house (left side wraps)");
eq(ringCoordinate(100, A) < 0, true, "near solar = before first slot");
// drops measured on the base ring ["battery","eddi","zappi"] (slot 0,1,2)
const base = ["battery", "eddi", "zappi"];
eq(ringDrop(L, "battery", base, 2.45), { kind: "insert", index: 0 }, "libbi dragged next to house = priority 1");
eq(applyDrop(L, "battery", ringDrop(L, "battery", base, 2.45)), [["battery"], ["zappi"], ["eddi"]], "…result");
eq(ringDrop(L, "battery", base, 1.05), { kind: "join", index: 1 }, "libbi over eddi = share");
eq(ringDrop(L, "battery", base, 0.1), null, "libbi back on its own slot = no change");
eq(applyDrop(L, "battery", ringDrop(L, "battery", base, 1.6)), [["zappi"], ["battery"], ["eddi"]], "libbi between eddi and zappi");
eq(applyDrop(L, "zappi", ringDrop(L, "zappi", base, -0.4)), [["eddi"], ["battery"], ["zappi"]], "zappi to far end = last");
eq(ringDrop(L, "zappi", base, 2.0), null, "zappi on its own slot");
console.log(`ring layout: all checks passed (${n} total)`);
