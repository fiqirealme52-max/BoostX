# Boost make.fun's newest posts on X

[![Boost make.fun's newest posts on X](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![Boost make.fun's newest posts on X rank](https://make.fun/badge/boost-x-daily-20261129-0000/fiqirealme52-max/BoostX/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![Boost make.fun's newest posts on X reward](https://make.fun/badge/boost-x-daily-20261129-0000/fiqirealme52-max/BoostX/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

Entri untuk bounty "Boost make.fun's newest posts on X" — 4 quote post di X yang nge-boost postingan terbaru make.fun, masing-masing dengan play code `makefun-cabin-soybean-latch`.

Daftar postingan ada di `POSTS.json`: tiap entri berisi `quote_url` (postingan quote kita), `quoted_url` (postingan asli make.fun yang di-quote), dan `text` (teks quote-nya).

## Cara jalanin

```bash
node main.ts
```

`main.ts` (Node 22, stdlib only, tanpa network) baca `POSTS.json`, validasi tepat 4 postingan, tiap teks berisi `make.fun` dan play code `makefun-cabin-soybean-latch`, tiap URL format `https://x.com/<handle>/status/<angka>`, lalu print satu baris per postingan. Kalau validasi gagal, print error dan exit 1.
