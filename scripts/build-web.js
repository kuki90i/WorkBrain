const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "www");
const files = ["index.html", "app.js", "style.css"];

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const file of files) {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
}
fs.mkdirSync(path.join(output, "assets"), { recursive: true });
fs.copyFileSync(
  path.join(root, "assets", "icon.png"),
  path.join(output, "assets", "icon.png"),
);
console.log(`Capacitor web assets prepared in ${output}`);
