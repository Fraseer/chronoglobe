// Runs the parts of the end-to-end suite side by side: node tests/run.cjs
const { spawn } = require("child_process");
const path = require("path");
const PARTS = ["app", "quiz", "cloud", "phones"];
Promise.all(PARTS.map((name) => new Promise((resolve) => {
  let out = "";
  const c = spawn(process.execPath, [path.join(__dirname, "e2e.cjs"), name], { env: process.env });
  c.stdout.on("data", (d) => (out += d)); c.stderr.on("data", (d) => (out += d));
  c.on("close", (code) => { console.log(`== ${name}\n${out.trim()}\n`); resolve(code || 0); });
}))).then((codes) => { const bad = PARTS.filter((_, i) => codes[i]); console.log(bad.length ? `FAILED: ${bad.join(", ")}` : "EVERY PART PASSED"); process.exit(bad.length ? 1 : 0); });
