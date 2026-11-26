// NusaStat views: one render function per route. Each returns an HTML string
// for #app; main.js drops it in and wires the controls afterwards.
(function (global) {
  'use strict';

  var F = NUSA_CHARTS.fmt;

  function kpiCards() {
    return '<div class="kpi-grid">' + NUSA.kpis.map(function (k) {
      return '<article class="kpi"><p class="kpi-label">' + k.label + '</p>' +
        '<p class="kpi-value">' + k.value + '</p><p class="kpi-sub">' + k.sub + '</p></article>';
    }).join('') + '</div>';
  }

  function seriesOptions() {
    return Object.keys(NUSA.series).map(function (key) {
      return '<option value="' + key + '">' + NUSA.series[key].label + '</option>';
    }).join('');
  }

  function renderOverview() {
    var trade = NUSA.trade;
    var biggest = NUSA.provinces.slice().sort(function (a, b) { return b.popM - a.popM; }).slice(0, 5);
    var provRows = biggest.map(function (p) {
      return '<tr><td>' + p.name + '</td><td class="num">' + p.popM.toFixed(1) + 'm</td>' +
        '<td class="num">' + (p.popM / 281.6 * 100).toFixed(1) + '%</td></tr>';
    }).join('');
    return '<section class="hero"><h1>Indonesia in numbers</h1>' +
      '<p class="lede">NusaStat gathers the country\u2019s headline statistics in one place: how many of us there are, what we make, what we earn, and where we live \u2014 each figure dated and sourced.</p></section>' +
      kpiCards() +
      '<section class="panel"><h2>Ten years at a glance</h2>' +
      '<div class="controls"><label for="series-select">Series</label>' +
      '<select id="series-select">' + seriesOptions() + '</select></div>' +
      '<div id="series-chart">' + NUSA_CHARTS.lineChart(NUSA.series.population.values, NUSA.series.population.unit) + '</div>' +
      '<p id="series-note" class="note">' + NUSA.series.population.note + '</p>' +
      '<p id="series-source" class="source">Source: ' + NUSA.series.population.source + '.</p></section>' +
      '<div class="two-col">' +
      '<section class="panel"><h2>What the economy makes</h2><p class="panel-sub">Share of GDP by sector, 2024</p>' +
      NUSA_CHARTS.barChart(NUSA.sectors, 'share', '%') +
      '<p class="source">Source: BPS, national accounts 2024.</p></section>' +
      '<section class="panel"><h2>Largest provinces</h2><p class="panel-sub">Five biggest by population, 2024</p>' +
      '<table class="mini"><thead><tr><th>Province</th><th class="num">People</th><th class="num">Share</th></tr></thead>' +
      '<tbody>' + provRows + '</tbody></table>' +
      '<p class="more"><a href="#/regions">See all 16 largest provinces \u2192</a></p></section></div>' +
      '<section class="panel"><h2>Trade in 2024</h2>' +
      '<p class="lede">Indonesia exported <strong>US$ ' + trade.exportsUsdBn.toFixed(1) + ' billion</strong> and imported ' +
      '<strong>US$ ' + trade.importsUsdBn.toFixed(1) + ' billion</strong>, a surplus of <strong>US$ ' + trade.surplusUsdBn.toFixed(1) + ' billion</strong> \u2014 the fifth straight year in the black.</p>' +
      '<p class="source">Source: BPS foreign trade statistics; Bank Indonesia.</p></section>';
  }

  function renderPopulation() {
    var facts = NUSA.populationFacts.map(function (f) {
      return '<article class="fact"><h3>' + f.label + '</h3><p class="fact-value">' + f.value + '</p><p>' + f.text + '</p></article>';
    }).join('');
    return '<section class="hero"><h1>Population</h1>' +
      '<p class="lede">281.6 million people in 2024, spread across more than 17,000 islands and 38 provinces. The population is young, urbanising fast, and living longer than ever.</p></section>' +
      '<section class="panel"><h2>Population, 2015\u20132024</h2>' +
      NUSA_CHARTS.lineChart(NUSA.series.population.values, NUSA.series.population.unit) +
      '<p id="series-note" class="note">' + NUSA.series.population.note + '</p></section>' +
      '<section class="panel"><h2>Age pyramid, 2024</h2><p class="panel-sub">Share of the total population in each age band, men left, women right</p>' +
      NUSA_CHARTS.pyramidChart(NUSA.pyramid) +
      '<p class="note">The wide base is narrowing: each cohort under 15 is smaller than the one above it, a shape that will age the country over the next two decades.</p></section>' +
      '<div class="fact-grid">' + facts + '</div>';
  }

  function renderEconomy() {
    var trade = NUSA.trade;
    var destRows = trade.destinations.map(function (d) {
      return '<tr><td>' + d.name + '</td><td class="num">' + d.share.toFixed(1) + '%</td></tr>';
    }).join('');
    var goodsRows = trade.goods.map(function (g) {
      return '<tr><td>' + g.name + '</td><td class="num">US$ ' + g.valueUsdBn.toFixed(1) + 'bn</td></tr>';
    }).join('');
    return '<section class="hero"><h1>Economy</h1>' +
      '<p class="lede">Southeast Asia\u2019s largest economy: Rp 22,139 trillion of output in 2024, growing near 5% a year, with a trade surplus and inflation back inside target.</p></section>' +
      '<div class="two-col">' +
      '<section class="panel"><h2>Real GDP growth</h2>' +
      NUSA_CHARTS.lineChart(NUSA.series.gdpGrowth.values, NUSA.series.gdpGrowth.unit) +
      '<p class="note">' + NUSA.series.gdpGrowth.note + '</p></section>' +
      '<section class="panel"><h2>Nominal GDP</h2>' +
      NUSA_CHARTS.lineChart(NUSA.series.nominalGdp.values, NUSA.series.nominalGdp.unit) +
      '<p class="note">' + NUSA.series.nominalGdp.note + '</p></section></div>' +
      '<section class="panel"><h2>GDP by sector, 2024</h2>' +
      NUSA_CHARTS.barChart(NUSA.sectors, 'share', '%') +
      '<p class="source">Source: BPS, national accounts 2024. Shares sum to 100%.</p></section>' +
      '<section class="panel"><h2>Inflation, 2015\u20132024</h2>' +
      NUSA_CHARTS.lineChart(NUSA.series.inflation.values, NUSA.series.inflation.unit) +
      '<p class="note">' + NUSA.series.inflation.note + '</p></section>' +
      '<section class="panel"><h2>Trade, 2024</h2>' +
      '<p class="lede">Exports <strong>US$ ' + trade.exportsUsdBn.toFixed(1) + 'bn</strong> \u00b7 imports <strong>US$ ' + trade.importsUsdBn.toFixed(1) + 'bn</strong> \u00b7 surplus <strong>US$ ' + trade.surplusUsdBn.toFixed(1) + 'bn</strong>.</p>' +
      '<div class="two-col"><div><h3>Where exports go</h3><table class="mini"><thead><tr><th>Destination</th><th class="num">Share</th></tr></thead><tbody>' + destRows + '</tbody></table></div>' +
      '<div><h3>What Indonesia sells</h3><table class="mini"><thead><tr><th>Product</th><th class="num">Value</th></tr></thead><tbody>' + goodsRows + '</tbody></table></div></div>' +
      '<p class="source">Source: BPS foreign trade statistics 2024.</p></section>';
  }

  function renderLabour() {
    var lab = NUSA.labour;
    return '<section class="hero"><h1>Labour</h1>' +
      '<p class="lede">152.1 million Indonesians are in the labour force. Unemployment is at a ten-year low, but six in ten workers are still informal \u2014 without a contract or social protection.</p></section>' +
      '<div class="kpi-grid">' +
      '<article class="kpi"><p class="kpi-label">Labour force</p><p class="kpi-value">' + lab.workforceM.toFixed(1) + 'm</p><p class="kpi-sub">August 2024</p></article>' +
      '<article class="kpi"><p class="kpi-label">Employed</p><p class="kpi-value">' + lab.employedM.toFixed(1) + 'm</p><p class="kpi-sub">95.1% of the labour force</p></article>' +
      '<article class="kpi"><p class="kpi-label">Informal workers</p><p class="kpi-value">' + lab.informalShare.toFixed(1) + '%</p><p class="kpi-sub">Of all workers, 2024</p></article>' +
      '<article class="kpi"><p class="kpi-label">Average wage</p><p class="kpi-value">Rp ' + lab.avgWageRpM.toFixed(2) + 'm</p><p class="kpi-sub">Per month, August 2024</p></article>' +
      '<article class="kpi"><p class="kpi-label">Youth unemployment</p><p class="kpi-value">' + lab.youthUnemployment.toFixed(1) + '%</p><p class="kpi-sub">Ages 15\u201324, three times the headline rate</p></article>' +
      '<article class="kpi"><p class="kpi-label">Poverty</p><p class="kpi-value">9.03%</p><p class="kpi-sub">September 2024</p></article></div>' +
      '<div class="two-col">' +
      '<section class="panel"><h2>Unemployment, 2015\u20132024</h2>' +
      NUSA_CHARTS.lineChart(NUSA.series.unemployment.values, NUSA.series.unemployment.unit) +
      '<p class="note">' + NUSA.series.unemployment.note + '</p></section>' +
      '<section class="panel"><h2>Poverty, 2015\u20132024</h2>' +
      NUSA_CHARTS.lineChart(NUSA.series.poverty.values, NUSA.series.poverty.unit) +
      '<p class="note">' + NUSA.series.poverty.note + '</p></section></div>' +
      '<section class="panel"><h2>Where people work</h2><p class="panel-sub">Share of employment by sector, August 2024</p>' +
      NUSA_CHARTS.barChart(lab.sectors, 'share', '%') +
      '<p class="source">Source: BPS, National Labour Force Survey (Sakernas), August 2024.</p></section>';
  }

  // --- Provinces (regions) -----------------------------------------------
  var provSortKey = 'popM';
  var provSortDir = -1;
  var provQuery = '';

  function densityOf(p) {
    return (p.popM * 1000000) / p.areaKm2;
  }

  function filteredProvinces() {
    var q = provQuery.trim().toLowerCase();
    var list = NUSA.provinces.filter(function (p) {
      return !q || p.name.toLowerCase().indexOf(q) !== -1 || p.capital.toLowerCase().indexOf(q) !== -1;
    });
    list.sort(function (a, b) {
      var av = provSortKey === 'density' ? densityOf(a) : a[provSortKey];
      var bv = provSortKey === 'density' ? densityOf(b) : b[provSortKey];
      if (typeof av === 'string') return provSortDir * av.localeCompare(bv);
      return provSortDir * (av - bv);
    });
    return list;
  }

  function provRowsHtml() {
    return filteredProvinces().map(function (p) {
      return '<tr data-name="' + p.name + '" tabindex="0"><td>' + p.name + '</td><td>' + p.capital + '</td>' +
        '<td class="num">' + p.popM.toFixed(1) + '</td><td class="num">' + F(p.areaKm2, 0) + '</td>' +
        '<td class="num">' + F(Math.round(densityOf(p)), 0) + '</td><td class="num">Rp ' + p.gdpCapRpM + 'm</td></tr>';
    }).join('');
  }

  function provDetailHtml(p) {
    var share = (p.popM / 281.6 * 100).toFixed(1);
    return '<h3>' + p.name + '</h3><dl class="detail-grid">' +
      '<dt>Capital</dt><dd>' + p.capital + '</dd>' +
      '<dt>Population</dt><dd>' + p.popM.toFixed(1) + ' million (' + share + '% of Indonesia)</dd>' +
      '<dt>Area</dt><dd>' + F(p.areaKm2, 0) + ' km\u00b2</dd>' +
      '<dt>Density</dt><dd>' + F(Math.round(densityOf(p)), 0) + ' people per km\u00b2</dd>' +
      '<dt>GRDP per capita</dt><dd>about Rp ' + p.gdpCapRpM + ' million (2024)</dd></dl>' +
      '<p class="note">Click any other row in the table to compare provinces.</p>';
  }

  function renderRegions() {
    return '<section class="hero"><h1>Provinces</h1>' +
      '<p class="lede">The 16 largest provinces hold about 230 million people \u2014 roughly four in five Indonesians. Java alone holds more than half the country on less than 7% of its land.</p></section>' +
      '<section class="panel"><h2>The sixteen largest provinces</h2>' +
      '<div class="controls"><label for="prov-search">Search provinces</label>' +
      '<input id="prov-search" type="search" placeholder="Type a province or capital\u2026" value="' + provQuery + '"></div>' +
      '<p class="hint">Click a column heading to sort. Click a row for the full detail.</p>' +
      '<div class="table-wrap"><table class="provinces"><thead><tr>' +
      '<th data-sort="name">Province</th><th data-sort="capital">Capital</th>' +
      '<th data-sort="popM" class="num">Population (m)</th><th data-sort="areaKm2" class="num">Area (km\u00b2)</th>' +
      '<th data-sort="density" class="num">Density /km\u00b2</th><th data-sort="gdpCapRpM" class="num">GRDP / capita</th>' +
      '</tr></thead><tbody id="prov-body">' + provRowsHtml() + '</tbody></table></div>' +
      '<p class="source">Source: BPS, population and regional accounts 2024. Density is population divided by area.</p></section>' +
      '<section class="panel" id="prov-detail" aria-live="polite"><h2>Province detail</h2>' +
      '<p class="note">Pick a province from the table above \u2014 for example DKI Jakarta, the densest place in the country.</p></section>';
  }

  function renderAbout() {
    return '<section class="hero"><h1>About NusaStat</h1>' +
      '<p class="lede">NusaStat is an independent reader\u2019s guide to Indonesia\u2019s official statistics. It is not a government site and it is not affiliated with any statistics office.</p></section>' +
      '<section class="panel"><h2>Sources</h2><ul class="sources">' +
      '<li><strong>BPS \u2014 Statistics Indonesia</strong> (bps.go.id): population, GDP, inflation, unemployment, poverty, trade and provincial figures. BPS is the primary source for nearly every number on this site.</li>' +
      '<li><strong>Bank Indonesia</strong> (bi.go.id): monetary context, the inflation target band and balance-of-payments figures behind the trade section.</li>' +
      '<li><strong>World Bank</strong> (worldbank.org): GDP per capita in US dollars and the international comparisons quoted in the overview.</li></ul></section>' +
      '<section class="panel"><h2>How to read the numbers</h2>' +
      '<p>Headline figures are for 2024 unless the chart or card says otherwise. Unemployment and wages come from the August labour force survey; poverty from the September round. Population figures are the BPS mid-year estimates. A figure marked \u201cabout\u201d is rounded to the precision the source supports.</p>' +
      '<p>Money is shown as published: rupiah for domestic output, US dollars for trade and for per-capita comparisons. Where a rupiah figure is converted, the conversion uses the year\u2019s average rate and is labelled as such.</p></section>' +
      '<section class="panel"><h2>Rounding and estimates</h2>' +
      '<p>Provincial populations are rounded to one decimal place, so a table column may not add up to the national total exactly. Densities are computed from the unrounded population and area, then rounded. Small differences of 0.1 are rounding, not error.</p>' +
      '<p>Figures are estimates, not counts: surveys and administrative records feed them, and BPS revises earlier years when better data arrives. This site was last updated with the 2024 releases, in November 2026.</p></section>';
  }

  global.NUSA_VIEWS = {
    renderOverview: renderOverview,
    renderPopulation: renderPopulation,
    renderEconomy: renderEconomy,
    renderLabour: renderLabour,
    renderRegions: renderRegions,
    renderAbout: renderAbout,
    provDetailHtml: provDetailHtml,
    provRowsHtml: provRowsHtml,
    setProvQuery: function (q) { provQuery = q; },
    setProvSort: function (key) {
      if (provSortKey === key) { provSortDir = -provSortDir; }
      else { provSortKey = key; provSortDir = key === 'name' || key === 'capital' ? 1 : -1; }
    },
    provSortKey: function () { return provSortKey; }
  };
})(window);
