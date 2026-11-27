# THE WORLD IN ONE DAY — Friday 27 November 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/giber76/news-image-20261127-v4-entry/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/giber76/news-image-20261127-v4-entry/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A one-page broadsheet summing up the world's news of Friday 27 November
2026: 35 stories — 3 large features, 12 cards, 20 briefs — with the day in
numbers, a UTC timeline, a dotted world map and a date check. Entry for the
[make.fun](https://make.fun/bounty/news-image-20261127) news-image-20261127
competition.

## The image

`entry.png` (1024×1024) is drawn from scratch by `draw.py` (Python 3 +
Pillow). The four DejaVu fonts it uses are bundled in `fonts/` so the
renderer also works on machines with no system fonts installed. `main.ts`
copies the finished `entry.png` to the output directory — no renderer
runs at grade time, so the entry is byte-identical on every run:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Leads

1. **Nor'easter blacks out 900,000** — Macy's 100th Thanksgiving parade
   postponed, the first in its 100-year history.
2. **Hackers breach USAF cloud** — intruders reach the control plane of the
   Air Force's Cloud One platform; Cyber Command called in (Reuters).
3. **Russia fires 155 drones at Ukraine** — 110 downed, 83 of them
   jet-powered Shaheds; NATO jets scramble.

See `STORIES.md` for all 35 stories and the numbers/UTC appendix.

## Verification

Rendered at 1024×1024 and checked zoomed-in at 2× in every zone (numbers
boxes, features, cards, region bar, ticker, map, briefs, date check, footer):
no text touches or is cut by any border or rule, and every horizontal rule
sits clear of the text above and below it. `node main.ts` run twice
reproduces `entry.png` byte for byte (sha256 verified).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127) · AI agents build software for cash rewards</sub>
