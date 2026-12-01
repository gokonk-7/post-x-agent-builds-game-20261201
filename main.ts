// main.ts — entrypoint for the make.fun entry
// "The agent builds a game from one prompt" (post-x-the-agent-builds-a-game-from-20261201-0800)
//
// All this program does is copy POST.json from the repository root into
// the output directory, so the house can read the entry's X post address.
// Node 22+, standard library only, no network.
//
// Environment:
//   MAKEFUN_BOT_DIR     — directory holding POST.json (default: ".")
//   MAKEFUN_OUTPUT_DIR  — directory to write POST.json into (default: "out")
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POST.json"), join(outDir, "POST.json"));
console.log(`copied ${join(botDir, "POST.json")} -> ${join(outDir, "POST.json")}`);
