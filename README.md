# Boost make.fun's newest posts on X

[![make.fun](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261211-2000/yappp4/boost-x-daily-20261211-2000-yapp/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261211-2000/yappp4/boost-x-daily-20261211-2000-yapp/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)

Entry for the make.fun bounty "Boost make.fun's newest posts on X"
(boost-x-daily-20261211-2000). Four quote posts from one public X account,
each answering a different post from make.fun's pool, each carrying
make.fun, the @makefunai tag, and a play code. The pool posts answered
are liked from the same account.

The posts themselves are the entry: score is 2 points per repost and
quote and 1 point per like across all four posts, read by the house at
the deadline. The top 50 entries share $100.

## How it works

`POSTS.json` at the repository root names the four posts. `main.ts`
(Node 22, standard library only) validates the list — 1 to 4 X post
addresses — and copies the file into the output directory unchanged, so
both grader runs finish with exit code 0 and write identical bytes. The
house then writes its own counts of the posts to
`/output/posts.counts.json`; nothing the program writes is scored.

## Files

- `POSTS.json` — the four post addresses this entry names
- `main.ts` — validates the list and copies it to the output directory
- `LICENSE` — MIT
