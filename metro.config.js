// Learn more https://docs.expo.dev/guides/customizing-metro
const fs = require("node:fs");
const path = require("node:path");
const { getDefaultConfig } = require("expo/metro-config");
const { withUniwindConfig } = require("uniwind/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// expo-sqlite on web ships its engine as a .wasm asset.
config.resolver.assetExts.push("wasm");

// Uniwind rewrites its theme typings on every Metro start. They go to `.expo/`
// (gitignored, outside lint and tsc) so the tree never changes under you; the
// `className` prop types come from the committed `uniwind-env.d.ts`.
fs.mkdirSync(path.join(__dirname, ".expo"), { recursive: true });

// Must stay the outermost wrapper. Both paths are relative to the project root.
module.exports = withUniwindConfig(config, {
  cssEntryFile: "./src/global.css",
  dtsFile: "./.expo/uniwind-types.d.ts",
});
