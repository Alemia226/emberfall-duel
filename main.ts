// Emberfall Duel — entry point (Node 22+).
// Copies the static game into out/ and verifies the deliverables exist.
import { cpSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const required = [
  "game/index.html",
  "screenshots/01-title.png",
  "screenshots/02-battle.png",
  "screenshots/03-victory.png",
  "screenshots/04-defeat.png",
  "LICENSE",
];
for (const rel of required) {
  const p = join(root, rel);
  if (!existsSync(p) || statSync(p).size === 0) {
    console.error(`missing deliverable: ${rel}`);
    process.exit(1);
  }
}
mkdirSync(join(root, "out"), { recursive: true });
cpSync(join(root, "game"), join(root, "out"), { recursive: true });
console.log("Emberfall Duel: game copied to out/ — open out/index.html in a desktop browser.");
console.log("Original card battler: 13-card pool, mana curve to 10, Guard/Rush/Drain keywords, AI opponent.");
