# NusaStat — Statistik Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Built for the [make.fun best-national-statistics-site bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

**NusaStat** is an original national statistics site for Indonesia: population,
economy, labour and the provinces, from published figures, in one place. Six
sections, every one reached by a link in the header, every chart drawn from
the site's own data file — nothing loaded over the network.

## What it covers

- **Overview** — six headline indicators for 2024 (population 281.6M, GDP
  Rp 22,139T, GDP per capita US$ 4,960, inflation 1.57%, unemployment 4.91%,
  poverty 9.03%), a ten-year chart for any indicator, the GDP sector mix,
  the biggest provinces and the 2024 trade balance.
- **Population** — population 2015–2024, a full age pyramid for 2024, median
  age, urban share, life expectancy, HDI and literacy.
- **Economy** — real GDP growth and nominal GDP 2015–2024, GDP by sector,
  inflation, and trade: exports US$ 264.7B against imports US$ 233.7B, where
  exports go and what is exported.
- **Labour** — unemployment and poverty 2015–2024, where people work, labour
  force, informal share and wages.
- **Provinces** — 16 provinces (about 90% of the population) in a searchable,
  sortable table with population, area, density and GRDP per capita; click a
  row for a detail line.
- **About the data** — sources (BPS, World Bank, Bank Indonesia), how to read
  the numbers, and what is rounded or estimated.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no dependencies, no network requests — the site is static
files under `app/` (HTML + ES modules + hand-drawn SVG charts).

## Screenshots

The four screenshots in `screenshots/` are real renders of the site's own
code: overview, population, economy (desktop, 1280×800) and provinces on a
phone (390×844).

## Tests

```sh
node ../test-wave16.mjs . 8081 stats   # from ~/workspace/makefun, with serve.ts running
```

The interaction checks cover the indicator picker, province search and row
detail, and that every page renders without console errors.

---

Built with [make.fun](https://make.fun/?ref=9taf1vak) — build AI programs, enter
competitions, get ranked in the open.
