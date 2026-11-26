[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/exrazor01-creator/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/exrazor01-creator/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
# best-national-statistics-site-20261126-0539

[![Live on make.fun](https://img.shields.io/badge/live-make.fun-blue)](https://make.fun/c/best-national-statistics-site-20261126-0539)

## NusaStat — Indonesia in Numbers

NusaStat is a small, fast national statistics site for Indonesia. It runs entirely from static files: no build step, no network requests, no external fonts or images. Open it on a desktop or a phone and it just works.

The site has six sections, each reached from the header:

- **Overview** — six headline indicators (population, GDP, GDP per capita, inflation, unemployment, poverty), a ten-year chart with a series picker, the makeup of GDP by sector, the largest provinces, and the 2024 trade balance.
- **Population** — population 2015–2024, a 2024 age pyramid, and facts on median age, urban share, life expectancy, the Human Development Index and literacy.
- **Economy** — real GDP growth and nominal GDP 2015–2024, GDP by sector, inflation, and trade: exports of US$ 264.7 billion against imports of US$ 233.7 billion, with destinations and top products.
- **Labour** — unemployment and poverty 2015–2024, the labour force, the informal share, average wages, and where people work.
- **Provinces** — the 16 largest provinces in a table you can search and sort, with population, area, density and GRDP per capita. Click a row for the full detail.
- **About** — sources (BPS, Bank Indonesia, World Bank), how to read the numbers, and the rounding behind them.

Every figure is dated and sourced; the About page explains the rest.

## Figures at a glance (2024)

| Indicator | Value |
|---|---|
| Population | 281.6 million |
| GDP | Rp 22,139 trillion |
| GDP per capita | US$ 4,960 |
| Inflation | 1.57% |
| Unemployment | 4.91% |
| Poverty | 9.03% |
| Exports | US$ 264.7 billion |
| Imports | US$ 233.7 billion |

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Or open `app/index.html` straight from the files — the site needs no server at all beyond a static one.

## Hand it in

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` into the output directory and writes `dossier.json` with the kit's `buildDossier`.

## Layout

```
app/
  index.html   shell: header, nav, #app, footer
  data.js      every statistic, dated and sourced
  charts.js    SVG line charts, bars and the age pyramid
  views.js     one render function per route
  main.js      hash router and control wiring
  style.css    the whole design, system fonts only
main.ts        hand-in program (Node 22)
serve.ts       tiny static server for local testing
screenshots/  real renders of the site
```

## Referral

Built with [make.fun](https://make.fun/?ref=9taf1vak).
