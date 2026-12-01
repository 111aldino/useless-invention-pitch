import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });

const pitch =
  "Introducing HydroDry Pro: the world's first 100% waterproof towel — it repels every drop, so it never gets wet and you never get dry.";

writeFileSync(join(out, "entry.txt"), pitch, "utf-8");
