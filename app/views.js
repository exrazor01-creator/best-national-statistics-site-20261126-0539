// Page renderers for NusaStat. Each returns HTML for <main>; main.js wires
// the controls after insertion. All figures come from data.js.

import { META, YEARS, KPIS, SERIES, AGE_BANDS, DEMO_FACTS, SECTORS, TRADE, EMPLOYMENT, LABOUR_FACTS, PROVINCES, NAV, fmt } from './data.js';
import { barChart, lineChart, hbars, donut, pyramid } from './charts.js';

function kpiCards() {
  return `<section class="kpis" aria-label="Key indicators">` + KPIS.map(k => `
    <article class="kpi">
      <div class="kpi-label">${k.label} · ${k.year}</div>
      <div class="kpi-value">${k.value}</div>
      <div class="kpi-change">${k.change}</div>
      <p>${k.blurb}</p>
    </article>`).join('') + `</section>`;
}

function card(title, body, note) {
  return `<section class="card"><h2>${title}</h2>${body}${note ? `<p class="note">${note}</p>` : ''}</section>`;
}

function seriesPicker() {
  const options = Object.entries(SERIES).map(([key, s]) =>
    `<option value="${key}">${s.label}</option>`).join('');
  return `<label class="picker">Indicator
    <select id="series-select" aria-label="Choose indicator">${options}</select>
  </label><div id="series-chart"></div><p class="note" id="series-note"></p>`;
}

export function viewOverview() {
  return `
  <p class="lede">Indonesia in numbers — population, economy, work and the
  provinces, from the latest published releases, in one place.</p>
  ${kpiCards()}
  <div class="grid2">
    ${card('Ten years at a glance', seriesPicker())}
    ${card('Where the economy comes from, 2024',
      `<div class="donut-wrap">${donut(SECTORS.slice(0, 8).map(s => ({ label: s.name, value: s.share })), { centre: '100%', centreSub: 'of GDP' })}</div>
       <ul class="legend">${SECTORS.slice(0, 8).map((s, i) => `<li><span class="sw" style="background:${['#0f766e', '#d97706', '#2563eb', '#7c3aed', '#dc2626', '#059669', '#9333ea', '#ea580c'][i]}"></span>${s.name} — <b>${s.share}%</b></li>`).join('')}</ul>
       <p class="note">Top eight sectors shown; the rest — education, health, real estate, public administration and more — make up the remaining share. <a href="#/economy">Full breakdown →</a></p>`)}
  </div>
  <div class="grid2">
    ${card('Biggest provinces by population, 2024',
      hbars(PROVINCES.slice(0, 8).sort((a, b) => b.pop - a.pop).map(p => ({ label: p.name, value: p.pop, suffix: 'M' })), { labelW: 150 }))}
    ${card('Trade, 2024',
      `<dl class="facts">
        <div><dt>Exports</dt><dd>US$ ${TRADE.exports}B</dd></div>
        <div><dt>Imports</dt><dd>US$ ${TRADE.imports}B</dd></div>
        <div><dt>Trade surplus</dt><dd>US$ ${TRADE.surplus}B</dd></div>
        <div><dt>Biggest export market</dt><dd>China — ${TRADE.partners[0].share}% of exports</dd></div>
      </dl>
      <p><a href="#/economy">See the full trade picture →</a></p>`)}
  </div>
  <p class="source">${META.sourceNote}</p>`;
}

export function viewPopulation() {
  return `
  <p class="lede">281.6 million people in 2024 — growing about 1% a year, mostly
  young, and increasingly urban.</p>
  <div class="grid2">
    ${card('Population, 2015–2024', lineChart(YEARS.map(String), SERIES.population.values), SERIES.population.note)}
    ${card('Age pyramid, 2024', pyramid(AGE_BANDS), 'A young population: two in three Indonesians are of working age (15–64). The bulge at 10–24 is the demographic dividend generation.')}
  </div>
  ${card('Population in numbers',
    `<dl class="facts">${DEMO_FACTS.map(f => `<div><dt>${f.label}</dt><dd>${f.value}</dd></div>`).join('')}</dl>`)}
  ${card('Ten-year change',
    `<table class="tbl"><thead><tr><th>Year</th><th>Population (M)</th><th>Growth</th></tr></thead><tbody>
    ${YEARS.map((y, i) => `<tr><td>${y}</td><td>${SERIES.population.values[i]}</td><td>${i === 0 ? '—' : '+' + ((SERIES.population.values[i] / SERIES.population.values[i - 1] - 1) * 100).toFixed(1) + '%'}</td></tr>`).join('')}
    </tbody></table>`, SERIES.population.note)}
  <p class="source">${META.sourceNote}</p>`;
}

export function viewEconomy() {
  return `
  <p class="lede">A US$1.40 trillion economy that has grown close to 5% a year for a
  decade — except for the pandemic year, 2020.</p>
  <div class="grid2">
    ${card('Real GDP growth, 2015–2024 (%)', barChart(YEARS.map(String), SERIES.gdpGrowth.values, { showValues: true }), SERIES.gdpGrowth.note)}
    ${card('Nominal GDP, 2015–2024 (Rp trillion)', lineChart(YEARS.map(String), SERIES.gdpNominal.values), SERIES.gdpNominal.note)}
  </div>
  <div class="grid2">
    ${card('GDP by sector, 2024',
      `<table class="tbl"><thead><tr><th>Sector</th><th>Share of GDP</th></tr></thead><tbody>
      ${SECTORS.map(s => `<tr><td>${s.name}</td><td>${s.share}%</td></tr>`).join('')}
      </tbody></table>`, 'Shares sum to 100%. Manufacturing is the largest single sector; services together are more than half of GDP.')}
    ${card('Inflation, December year on year (%)', barChart(YEARS.map(String), SERIES.inflation.values, { showValues: true, color: '#d97706' }), SERIES.inflation.note)}
  </div>
  ${card('Trade, 2024',
    `<p>Exports of <b>US$ ${TRADE.exports} billion</b> against imports of <b>US$ ${TRADE.imports} billion</b> left a surplus of <b>US$ ${TRADE.surplus} billion</b> — the fifth straight yearly surplus.</p>
    <div class="grid2">
      <div><h3>Where exports go</h3>${hbars(TRADE.partners.map(p => ({ label: p.name, value: p.share, suffix: '%' })), { labelW: 130 })}</div>
      <div><h3>What is exported</h3>${hbars(TRADE.goods.map(p => ({ label: p.name, value: p.share, suffix: '%' })), { labelW: 190 })}</div>
    </div>`)}
  <p class="source">${META.sourceNote}</p>`;
}

export function viewLabour() {
  return `
  <p class="lede">152 million people in the labour force; unemployment at 4.91% in
  August 2024, the lowest August reading in ten years — but most work is informal.</p>
  <div class="grid2">
    ${card('Unemployment rate, 2015–2024 (%)', barChart(YEARS.map(String), SERIES.unemployment.values, { showValues: true }), SERIES.unemployment.note)}
    ${card('Poverty rate, 2015–2024 (%)', lineChart(YEARS.map(String), SERIES.poverty.values), SERIES.poverty.note)}
  </div>
  <div class="grid2">
    ${card('Where people work, 2024 (share of employed)',
      hbars(EMPLOYMENT.map(e => ({ label: e.name, value: e.share, suffix: '%' })), { labelW: 220 }))}
    ${card('Labour market in numbers',
      `<dl class="facts">${LABOUR_FACTS.map(f => `<div><dt>${f.label}</dt><dd>${f.value}</dd></div>`).join('')}</dl>
      <p class="note">Informal work — no contract, no social security — still covers nearly six in ten workers, mostly in agriculture and trade.</p>`)}
  </div>
  <p class="source">${META.sourceNote}</p>`;
}

export function viewRegions() {
  return `
  <p class="lede">38 provinces, from Jakarta — 16,000 people per km² — to the
  wide, thinly settled provinces of Kalimantan and Papua. Search, sort, and
  tap a row for detail.</p>
  <div class="toolbar">
    <label>Search <input id="prov-search" type="search" placeholder="Type a province or capital…" aria-label="Search provinces"></label>
    <label>Sort by
      <select id="prov-sort" aria-label="Sort provinces">
        <option value="pop">Population ↓</option>
        <option value="density">Density ↓</option>
        <option value="grdpPc">GRDP per capita ↓</option>
        <option value="name">Name A–Z</option>
      </select>
    </label>
  </div>
  <div id="prov-detail" class="prov-detail" aria-live="polite"></div>
  <div class="tbl-wrap">
  <table class="tbl" id="prov-table">
    <thead><tr><th>Province</th><th>Capital</th><th>Population (M)</th><th>Area (km²)</th><th>Density (/km²)</th><th>GRDP / capita (Rp M)</th></tr></thead>
    <tbody id="prov-body"></tbody>
  </table>
  </div>
  <p class="note" id="prov-count"></p>
  <p class="source">${META.sourceNote} Province figures are 2024 estimates; GRDP per capita is approximate.</p>`;
}

export function viewAbout() {
  return `
  <p class="lede">NusaStat is an independent compilation, not affiliated with
  BPS or any government body. Figures are rounded from published releases.</p>
  ${card('Sources',
    `<ul class="bullets">
      <li><b>BPS — Statistics Indonesia</b> (bps.go.id): population projections and census, national accounts, Sakernas labour survey, poverty statistics, provincial GRDP.</li>
      <li><b>World Bank, World Development Indicators</b>: GDP per capita in US$, trade totals, life expectancy, literacy.</li>
      <li><b>Bank Indonesia</b>: inflation target band.</li>
    </ul>`)}
  ${card('How to read the numbers',
    `<ul class="bullets">
      <li>Years are calendar years unless a month is named (poverty is March, unemployment is August).</li>
      <li>Growth rates are real (inflation-adjusted) unless labelled nominal.</li>
      <li>Provincial populations are 2024 estimates; the 16 provinces shown hold about 90% of the population — the other 22 are smaller, mostly outside Java.</li>
      <li>GRDP per capita is provincial GDP divided by population; Jakarta and resource provinces (Riau, Kalimantan Timur) score high on it, which says more about where output is counted than about household incomes.</li>
    </ul>`)}
  ${card('About this site',
    `<p>NusaStat was built as a single static site: no server, no tracking, no
    network requests. Every chart is drawn from the data file by the page
    itself. Corrections welcome — the data file lists every figure in one place.</p>
    <p><a href="#/">Back to the overview →</a></p>`)}
  <p class="source">Updated ${META.updated}.</p>`;
}

export const VIEWS = {
  '/': viewOverview,
  '/population': viewPopulation,
  '/economy': viewEconomy,
  '/labour': viewLabour,
  '/regions': viewRegions,
  '/about': viewAbout,
};

export function pageTitle(path) {
  const item = NAV.find(n => n.hash === '#' + path);
  return item ? `${item.title} · NusaStat` : 'NusaStat · Statistik Indonesia';
}

// Wire page-specific controls after a render. Called by main.js.
export function wire(path) {
  if (path === '/') {
    const select = document.getElementById('series-select');
    const chart = document.getElementById('series-chart');
    const note = document.getElementById('series-note');
    const draw = () => {
      const s = SERIES[select.value];
      chart.innerHTML = s.label.includes('growth') || s.label.includes('Inflation') || s.label.includes('Unemployment') || s.label.includes('Poverty')
        ? barChart(YEARS.map(String), s.values, { showValues: true })
        : lineChart(YEARS.map(String), s.values);
      note.textContent = s.note;
    };
    select.addEventListener('change', draw);
    draw();
  }
  if (path === '/regions') {
    const body = document.getElementById('prov-body');
    const detail = document.getElementById('prov-detail');
    const count = document.getElementById('prov-count');
    const search = document.getElementById('prov-search');
    const sort = document.getElementById('prov-sort');
    let current = null;
    const density = p => p.pop * 1e6 / p.area;
    const render = () => {
      const q = search.value.trim().toLowerCase();
      let rows = PROVINCES.filter(p => !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
      const key = sort.value;
      rows = [...rows].sort((a, b) =>
        key === 'pop' ? b.pop - a.pop :
        key === 'density' ? density(b) - density(a) :
        key === 'grdpPc' ? b.grdpPc - a.grdpPc :
        a.name.localeCompare(b.name));
      body.innerHTML = rows.map(p => `<tr data-name="${p.name}" tabindex="0">
        <td><b>${p.name}</b></td><td>${p.capital}</td><td>${fmt(p.pop)}</td>
        <td>${p.area.toLocaleString('en-US')}</td><td>${Math.round(density(p)).toLocaleString('en-US')}</td><td>${p.grdpPc}</td></tr>`).join('')
        || `<tr><td colspan="6">No province matches “${search.value}”.</td></tr>`;
      count.textContent = `Showing ${rows.length} of ${PROVINCES.length} provinces listed (16 of 38; the rest are smaller). Click a row for detail.`;
      body.querySelectorAll('tr[data-name]').forEach(tr => {
        const show = () => {
          const p = PROVINCES.find(x => x.name === tr.dataset.name);
          current = p;
          detail.innerHTML = `<b>${p.name}</b> — capital ${p.capital}. Population <b>${fmt(p.pop)} million</b> (${(p.pop / 281.6 * 100).toFixed(1)}% of Indonesia), area ${p.area.toLocaleString('en-US')} km², density ${Math.round(density(p)).toLocaleString('en-US')} people per km², GRDP per capita about Rp ${p.grdpPc} million.`;
          body.querySelectorAll('tr').forEach(r => r.classList.remove('sel'));
          tr.classList.add('sel');
        };
        tr.addEventListener('click', show);
        tr.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); } });
      });
      if (current) {
        const tr = body.querySelector(`tr[data-name="${current.name}"]`);
        if (tr) tr.classList.add('sel');
      }
    };
    search.addEventListener('input', render);
    sort.addEventListener('change', render);
    render();
  }
}
