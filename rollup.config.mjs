import resolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";

// DEV=1 builds a copy registered as <myenergi-flow-card-dev> into dist-dev/,
// for testing on the live dashboard next to the HACS release.
const dev = process.env.DEV === "1";
const tag = dev ? "myenergi-flow-card-dev" : "myenergi-flow-card";

const cardTag = () => ({
  name: "card-tag",
  transform(code, id) {
    if (!id.endsWith(".ts")) return null;
    return { code: code.replaceAll("__CARD_TAG__", JSON.stringify(tag)), map: null };
  },
});

export default {
  input: "src/myenergi-flow-card.ts",
  output: {
    file: dev ? "dist-dev/myenergi-flow-card-dev.js" : "dist/myenergi-flow-card.js",
    format: "es",
    sourcemap: true,
  },
  plugins: [
    resolve(),
    typescript({ tsconfig: "./tsconfig.json" }),
    cardTag(),
  ],
};
