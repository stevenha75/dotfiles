// Preloaded into Playwright MCP by bin/playwright-mcp (NODE_OPTIONS=--require).
//
// Extension mode connects with noDefaults, which skips Playwright's focus
// emulation. Without it, --background tabs are hidden: Chromium stops rendering
// them and drops their input, so agents can read pages but clicks and typing
// time out. This turns that one override back on. It only reaches tabs the
// agent controls, and Chromium drops it when the agent disconnects.
const Module = require("node:module");
const fs = require("node:fs");
const path = require("node:path");

const bundle = path.join("playwright-core", "lib", "coreBundle.js");
const skipFocus = /if \(this\._isMainFrame\(\) && !skipDefaultOverrides\)(\s*promises2\.push\(this\._client\.send\("Emulation\.setFocusEmulationEnabled")/;

const load = Module._extensions[".js"];
Module._extensions[".js"] = function (module, filename) {
  if (!filename.endsWith(bundle)) return load(module, filename);
  const source = fs.readFileSync(filename, "utf8");
  const patched = source.replace(skipFocus, "if (this._isMainFrame())$1");
  if (patched === source) {
    process.stderr.write("playwright-mcp-focus: patch did not apply, agents can't click in background tabs\n");
  }
  module._compile(patched, filename);
};
