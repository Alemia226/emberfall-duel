// Emberfall Duel hand-in program (Node 22+, standard library only).
// Copies the offline game and its screenshots into the output directory and
// writes dossier.json with the vendored make.fun library, so the judge sees
// exactly the files this repository ships.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

for (const part of ["game", "screenshots"]) {
  if (!existsSync(join(root, part))) {
    console.error(`Emberfall Duel: missing ${part}/ beside main.ts`);
    process.exit(1);
  }
}

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log("Emberfall Duel: game, screenshots and dossier.json written to output.");
