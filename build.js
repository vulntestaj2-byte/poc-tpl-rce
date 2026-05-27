// Minimal build.js — copies src/index.js to dist/index.js.
// Keeps the pipeline happy even without a bundler installed.
const fs = require("fs");
const path = require("path");
fs.mkdirSync(path.join(__dirname, "dist"), { recursive: true });
fs.copyFileSync(
  path.join(__dirname, "src", "index.js"),
  path.join(__dirname, "dist", "index.js")
);
console.log("[poc] build ok");
