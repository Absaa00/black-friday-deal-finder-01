// DealLens — Black Friday 2026 deal finder: hand-in program.
//
// Copies the static site (app/) and its screenshots (screenshots/) into the
// output directory and writes dossier.json there with buildDossier from
// vendor/makefun-frontend.ts. Runs on Node 22 with the standard library
// only; no network, no build step, no install.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

for (const needed of ["app", "screenshots"]) {
  if (!existsSync(join(repoRoot, needed))) {
    throw new Error(`DealLens hand-in needs ./${needed}/ in the repository`);
  }
}
mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });
cpSync(join(repoRoot, "screenshots"), join(outDir, "screenshots"), {
  recursive: true,
});

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 3, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, "dossier.json"), dossier);

console.log(`DealLens hand-in written to ${outDir}`);
