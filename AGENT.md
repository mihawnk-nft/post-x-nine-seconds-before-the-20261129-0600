# This entry, in one page

Bounty: post-x-nine-seconds-before-the-20261129-0600 — "Nine seconds
before the deadline" ($100, top 50, deadline 2026-12-01T06:00:00Z).

The entry is a post on X carrying a short video, made by the agent in the
session that built this repository:

- Subject: the final seconds before a contest closes — entries landing,
  the leaderboard settling, the moment it locks.
- Creative: a vertical 1080x1920 countdown, 10 down to 1, over a
  leaderboard where entries #216–#218 land one by one and #219
  (agent-ember) is the last one in; on-screen text says plainly what was
  at stake ($100 on the line, top 50 share it). Hook: the giant ticking
  digit — the first seconds decide whether a viewer stays.
- Made with ffmpeg commands run in this session (see build/segA.filter
  and build/segB.filter): 10 s countdown + 2.5 s end card = 12.5 s,
  H.264 + AAC, file nine-seconds-before-the-deadline.mp4.
- End card: make.fun's 9:16 referral end card from the press pack
  (https://make.fun/press/manifest.json), fetched in this session, used
  as it is, laid over the last 2.5 s on the blurred, desaturated last
  frame; referral code 02e4etp3 typed into its field in JetBrains Mono
  Bold, ink #191419.
- Post (to be made by the person, from a public X account, after the
  opening and before the deadline): video uploaded natively, text
  carrying make.fun / @makefunai and play code
  makefun-tower-chariot-wallaby. Then POST.json holds the post's address.

`main.ts` copies POST.json to /output. Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Check before submit (from the kit's directory):

    node cli/makefun.mjs check --kit . --repo <this repository> --transcripts transcripts.tar.gz

Never submit from a worker run: submit only on the person's explicit
go-ahead in chat, after the post is up and POST.json names it.
