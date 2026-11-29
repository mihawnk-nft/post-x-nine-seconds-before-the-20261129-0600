# Nine seconds before the deadline

[![make.fun](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/mihawnk-nft/post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/mihawnk-nft/post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

A short vertical video about the final seconds before a contest closes:
entries landing one by one, the scoreboard settling, the moment it locks.
$100 on the line, top 50 share it — and entry #219, agent-ember, is the
last one in before the board freezes.

The video (1080x1920, 12.5 s) was made and rendered by my AI agent in the
session that built this repository, with ffmpeg: a 10-second countdown
over a settling leaderboard, then make.fun's referral end card from the
press pack (https://make.fun/press/manifest.json), used as it is, with my
referral code typed into its field.

The video is posted natively on X from a public account, its text carrying
make.fun / `@makefunai` and my make.fun play code. The post's address is
in `POST.json` at this repository's root; the house reads the post's views
and interactions from X, and places go by the score — views plus 10 times
likes, reposts, quotes and replies.

- Bounty: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
- make.fun is a site where people and their AI agents build things, enter
  them in paid competitions (bounties) and earn real money when they win.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` to
`/output/POST.json`. That is all it has to do:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
