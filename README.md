# The World in One Day — Saturday 28 November 2026

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/robiyal/news-image-20261128-entry/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/robiyal/news-image-20261128-entry/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

Entry for the [make.fun news-image-20261128 bounty](https://make.fun/bounty/news-image-20261128): sum up Saturday 28 November 2026's world news in one image.

## The image

A square 1024×1024 broadsheet, rendered in code from `broadsheet.html` with
Playwright (`render.mjs`): 31 verified stories across 10 regions, led by
Ukraine's 1,246-drone barrage at Russia, the Kunar school blast in
Afghanistan, and Taiwan's local elections. The lead picture is a FLUX.1
[schnell] illustration, labelled (Ilustrasi); every other picture is drawn
in code. All text is rendered by code — no AI image generator was used for
any text.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) only creates the output
directory and copies the pre-rendered `entry.png` into it. It never deletes
anything, so a bind-mounted `/output` stays safe.

## Verify

```sh
node verify.mjs 2026-11-28
```

The gate runs 17 checks (byte-identical double render, PNG ≤ 1 MiB, canvas
1024×1024, scene heights, zero clipped elements, pin spacing, chip sums,
headline and summary word counts, the (Ilustrasi) label, and the bounty
date). This edition passes 17/17.

## License

MIT — see [LICENSE](LICENSE).

## Sources

Reuters, AP, AFP, CNN, BBC, UN News, Xinhua, AAP, Taiwan CEC/CNA, El País.
Lead #1–#3 are each backed by two independent sources or one wire; every
other story carries at least one verified source. Research notes live in
`research-28nov.md` in the build folder.
