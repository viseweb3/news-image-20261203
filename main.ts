import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

if (!existsSync(source)) {
  throw new Error("entry.png is missing next to main.ts");
}

mkdirSync("/output", { recursive: true });
copyFileSync(source, "/output/entry.png");

const out = "/output/entry.png";
if (!existsSync(out) || statSync(out).size !== statSync(source).size) {
  throw new Error("entry.png was not copied to /output correctly");
}
console.log("wrote /output/entry.png");
