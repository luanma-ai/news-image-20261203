# 3 December 2026 — one page of world news

[![make.fun news image](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/luanma-ai/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/luanma-ai/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

An entry for [make.fun's news-image-20261203](https://make.fun/bounty/news-image-20261203):
one 1024×1024 image that sums up Thursday 3 December 2026, plus the small program that
writes it to `/output/entry.png`.

## The entry

- `entry.png` — the image: a front page with three top stories, eight drawn story cards,
  a world map with numbered locations, 32 one-line briefs and a date check.
- `main.ts` — a Node 22 program, standard library only. It reads `entry.png`, checks the
  gate's limits (≤ 1 MiB, 1024×1024, a real PNG), and writes it to `/output/entry.png`.
  The image is a shipped asset, so two runs are byte-for-byte identical by construction.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How the image was made

The page is drawn from code, not assembled from photographs: every scene on a card is a
few vector shapes, and every number, label and rule is rendered by the same deterministic
renderer. The news was gathered from public RSS feeds and checked against the linked
article before it was shortened to a headline. Every story on the page carries its outlet
and a UTC time; the bottom strip states what the date check means.

The image names its day in the masthead (`Thursday 3 December 2026`) and in the top strip.
It covers ten regions — Europe, East Asia, South Asia, Southeast Asia, the Middle East,
Africa, North America, Latin America, Oceania and the world — and the map numbers match
the numbered top stories and cards.

## Sources

The outlets named on the cards and briefs, including AP, Reuters, BBC, The Guardian,
Al Jazeera, The New York Times, The Washington Post, SCMP, ABC Australia, CBC, DW,
France 24, Africanews, UN News and others. Each line on the page names the outlet it
came from; the full source list is kept in the build's working notes.

## License

MIT. See `LICENSE`.
