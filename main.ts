/**
 * Starfall Vale — make.fun "best open world game" entry builder.
 *
 * Runs with Node.js 22.18+ using only the standard library.
 * Copies `game/` and `screenshots/` into the output directory
 * (`/output` on the bounty runner; override with OUTPUT_DIR locally)
 * and writes a deterministic `dossier.json` via `buildDossier`.
 * Running it twice produces byte-identical output.
 */
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

for (const dir of ["game", "screenshots"]) {
  const src = join(root, dir);
  if (!existsSync(src)) throw new Error(`Missing required directory: ${dir}/`);
  cpSync(src, join(outputDir, dir), { recursive: true });
}

const dossier = buildDossier(outputDir);
writeFileSync(
  join(outputDir, "dossier.json"),
  JSON.stringify(dossier, null, 2) + "\n",
  "utf8",
);

console.log(
  `Starfall Vale: copied game/ and screenshots/ to ${outputDir}, ` +
    `wrote dossier.json (${dossier.files.length} files, ` +
    `${dossier.screenshots.length} screenshots).`,
);
