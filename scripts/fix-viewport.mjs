import fs from "fs";
import { globSync } from "node:fs";
const dir = new URL("../src/components/", import.meta.url);
for (const f of fs.readdirSync(dir)) {
  const p = new URL(f, dir);
  if (!p.href.endsWith(".tsx")) continue;
  let c = fs.readFileSync(p, "utf8");
  const before = c;
  c = c.replace(/viewport=\{\{ once: true, margin: "-\d+px" \}\}/g, 'viewport={{ once: true, amount: 0.05 }}');
  if (c !== before) { fs.writeFileSync(p, c); console.log("fixed", f); }
}
console.log("done");
