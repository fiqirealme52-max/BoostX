# Boost make.fun's newest posts on X

Entry for the make.fun bounty **"Boost make.fun's newest posts on X"**
(`boost-x-daily-20261129-0000`).

Four quote posts from [@Urashikien99](https://x.com/Urashikien99), each quoting a
different one of [@makefunai](https://x.com/makefunai)'s newest posts, with a
short natural reaction. Every quote text contains `make.fun` and the play code
`makefun-cabin-soybean-latch`.

[![Boost make.fun's newest posts on X](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![Boost make.fun's newest posts on X rank](https://make.fun/badge/boost-x-daily-20261129-0000/fiqirealme52-max/BoostX/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![Boost make.fun's newest posts on X reward](https://make.fun/badge/boost-x-daily-20261129-0000/fiqirealme52-max/BoostX/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

## Posts

See [`POSTS.json`](POSTS.json) — 4 entries, each with `quote_url`,
`quoted_url`, and `text`.

1. Token launch radar ($1,325) — https://x.com/Urashikien99/status/2126879116767166894
2. Snag, built with Claude Code ($30K/month) — https://x.com/Urashikien99/status/2126881728245678171
3. Black Friday deal finder ($250) — https://x.com/Urashikien99/status/2126882048589828392
4. Frontrun, built with Claude Code ($10K MRR) — https://x.com/Urashikien99/status/2126882411791417486

## Run

Requires Node 22.18+.

```sh
node main.ts
```

`main.ts` reads `POSTS.json`, validates that there are exactly 4 posts, that
every text contains both `make.fun` and the play code
`makefun-cabin-soybean-latch`, and that every URL is a valid `x.com` status
URL, then prints a one-line summary per post. It uses only the Node standard
library and makes no network requests.
