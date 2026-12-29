import { readFile, writeFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const original = await readFile(
  resolve(root, "DEADBEAT_DISCO_4_ORIGINAL.html"),
  "utf8",
);
const js = await readFile(resolve(root, "src/game.js"), "utf8");
const css = await readFile(resolve(root, "src/style.css"), "utf8");
const style = /<style[^>]*>[\s\S]*?<\/style>/i;
const script = /<script\s+type=["']module["'][^>]*>[\s\S]*?<\/script>/i;
if (!style.test(original) || !script.test(original))
  throw new Error("Original HTML is missing inline style or module script");
const html = original
  .replace(style, `<style>\n${css}\n</style>`)
  .replace(script, `<script type="module">\n${js}\n</script>`);
await writeFile(resolve(root, "DEADBEAT_DISCO_4.html"), html);
console.log(
  `Built standalone DEADBEAT_DISCO_4.html (${Buffer.byteLength(html)} bytes)`,
);
