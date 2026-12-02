# Boost X daily 20261202 — entry

[![Boost X daily 20261202](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![Rank](https://make.fun/badge/boost-x-daily-20261202-0600/abyc2255/boostx-1202/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![Reward](https://make.fun/badge/boost-x-daily-20261202-0600/abyc2255/boostx-1202/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)

This repository is my entry for [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261202-0600) (slug `boost-x-daily-20261202-0600`, $100, 2 Dec 2026 14:00 – 3 Dec 2026 14:00 CST).

## What the entry is

Four posts of my own on X, all from the public account [@qiaoru1218](https://x.com/qiaoru1218), each one a quote of a different post from [@makefunai](https://x.com/makefunai)'s pool. Their addresses are listed in [`POSTS.json`](POSTS.json). Each quoted post was also liked from the same account before submission, and each of my posts carries `make.fun` and one of my make.fun play codes in its own words.

## The pool and the score

The pool is every post of @makefunai with an id at or above the floor post [2127530658725556464](https://x.com/makefunai/status/2127530658725556464) — its own posts, quotes and thread posts; plain reposts and replies to other accounts are not in it. A post make.fun makes while entries are open joins the pool the moment it is made.

The score is the sum over my four posts of (2 × reposts + 2 × quotes + likes), as make.fun reads them through FxTwitter at the deadline. Replies move nothing; views only break an exact tie. The top 50 entries share $100.

## The program

[`main.ts`](main.ts) (Node 22, standard library only) copies `POSTS.json` from the repository root to the output directory. It takes no network, no secrets and no files outside the repository:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It exits 0 on success and 1 with an error message when `POSTS.json` is missing or unreadable.
