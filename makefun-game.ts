/**
 * LOCAL PLACEHOLDER — READ vendor/README.md BEFORE SUBMITTING.
 *
 * The make.fun bounty requires `vendor/makefun-game.ts` copied verbatim
 * from the official bounty materials. This file is NOT that official
 * copy; it is a minimal local stand-in implementing the same
 * `buildDossier` surface described on the bounty page, so the project
 * can be built and tested locally. Replace this file with the official
 * verbatim file before any submission.
 */
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

export interface DossierFile {
  path: string;
  bytes: number;
  sha256: string;
}

export interface Dossier {
  title: string;
  entry: string;
  screenshots: string[];
  files: DossierFile[];
}

function walk(dir: string, root: string, out: DossierFile[]): void {
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, root, out);
    else {
      const data = readFileSync(full);
      out.push({
        path: relative(root, full).split("\\").join("/"),
        bytes: data.length,
        sha256: createHash("sha256").update(data).digest("hex"),
      });
    }
  }
}

export function buildDossier(outputDir: string): Dossier {
  const files: DossierFile[] = [];
  walk(outputDir, outputDir, files);
  files.sort((a, b) => a.path.localeCompare(b.path));
  return {
    title: "Starfall Vale",
    entry: "game/index.html",
    screenshots: files
      .map((f) => f.path)
      .filter((p) => p.startsWith("screenshots/")),
    files,
  };
}
