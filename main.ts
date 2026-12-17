// "Snooze, Cuddled" — the world's worst alarm clock, demoted to a teddy
// bear by an orange cat who has never once woken up on time.
//
// The picture ships beside this file as asset.jpg (1024x1024). The entry
// program's whole job is to place it where the judge looks:
// /output/entry.png (JPEG bytes under that name are accepted by the gate).
import { chmodSync, copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, "asset.jpg");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
// copyFileSync carries the source mode; the judge reads /output as another
// user, so make the copy world-readable after placing it.
copyFileSync(picture, join(outDir, "entry.png"));
chmodSync(join(outDir, "entry.png"), 0o644);
