// Entry program for "Nine seconds before the deadline"
// (post-x-nine-seconds-before-the-20261129-0600, program/v1, Node 22,
// standard library only). The entry itself is the post on X: a short
// vertical video about the final seconds before a contest closes, as
// entries land and the leaderboard locks, ending with make.fun's referral
// end card carrying the entrant's referral code. The video was made and
// rendered in the agent session that built this repository (ffmpeg,
// 1080x1920, 12.5 s) and posted natively on X from a public account with
// make.fun / @makefunai and the entrant's play code in the post's text.
//
// This program does the one thing the gate needs: it copies POST.json
// from the repository root to /output/POST.json, where the house reads
// the post's address and then reads the post itself from X. Nothing this
// program writes about the post is scored.
//
// Run locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
