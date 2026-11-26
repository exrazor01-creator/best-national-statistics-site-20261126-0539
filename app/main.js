// NusaStat router: hash routes, view wiring, and the ready flag the
// screenshot tool waits for. No network, no storage, no cookies.
(function () {
  'use strict';

  var ROUTES = {
    '': 'renderOverview',
    '/': 'renderOverview',
    '/population': 'renderPopulation',
    '/economy': 'renderEconomy',
    '/labour': 'renderLabour',
    '/regions': 'renderRegions',
    '/about': 'renderAbout'
  };

  var NAV = [
    ['#/', 'Overview'],
    ['#/population', 'Population'],
    ['#/economy', 'Economy'],
    ['#/labour', 'Labour'],
    ['#/regions', 'Provinces'],
    ['#/about', 'About']
  ];

  function currentRoute() {
    var hash = window.location.hash || '#/';
    var path = hash.slice(1) || '/';
    return ROUTES[path] ? path : '/';
  }

  function markNav(path) {
    var links = document.querySelectorAll('.site-nav a');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href');
      if (href === '#' + path) links[i].setAttribute('aria-current', 'page');
      else links[i].removeAttribute('aria-current');
    }
  }

  function wireOverview() {
    var select = document.getElementById('series-select');
    if (!select) return;
    select.addEventListener('change', function () {
      var key = select.value;
      var series = NUSA.series[key];
      if (!series) return;
      var chart = document.getElementById('series-chart');
      if (chart) chart.innerHTML = NUSA_CHARTS.lineChart(series.values, series.unit);
      var note = document.getElementById('series-note');
      if (note) note.textContent = series.note;
      var source = document.getElementById('series-source');
      if (source) source.textContent = 'Source: ' + series.source + '.';
    });
  }

  function wireRegions() {
    var search = document.getElementById('prov-search');
    var body = document.getElementById('prov-body');
    var detail = document.getElementById('prov-detail');
    if (!search || !body || !detail) return;

    search.addEventListener('input', function () {
      NUSA_VIEWS.setProvQuery(search.value);
      body.innerHTML = NUSA_VIEWS.provRowsHtml();
    });

    var heads = document.querySelectorAll('.provinces th[data-sort]');
    for (var h = 0; h < heads.length; h++) {
      heads[h].addEventListener('click', function () {
        NUSA_VIEWS.setProvSort(this.getAttribute('data-sort'));
        body.innerHTML = NUSA_VIEWS.provRowsHtml();
      });
    }

    body.addEventListener('click', function (ev) {
      var row = ev.target.closest('tr[data-name]');
      if (!row) return;
      showProvince(row.getAttribute('data-name'));
    });
    body.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter') return;
      var row = ev.target.closest('tr[data-name]');
      if (!row) return;
      showProvince(row.getAttribute('data-name'));
    });

    function showProvince(name) {
      var found = null;
      for (var i = 0; i < NUSA.provinces.length; i++) {
        if (NUSA.provinces[i].name === name) { found = NUSA.provinces[i]; break; }
      }
      if (!found) return;
      detail.innerHTML = '<h2>Province detail</h2>' + NUSA_VIEWS.provDetailHtml(found);
      detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  var TITLES = {
    '/': 'NusaStat — Indonesia in Numbers',
    '/population': 'Population — NusaStat',
    '/economy': 'Economy — NusaStat',
    '/labour': 'Labour — NusaStat',
    '/regions': 'Provinces — NusaStat',
    '/about': 'About — NusaStat'
  };

  function render() {
    var path = currentRoute();
    var viewName = ROUTES[path];
    var app = document.getElementById('app');
    app.innerHTML = NUSA_VIEWS[viewName]();
    document.title = TITLES[path] || TITLES['/'];
    if (path === '/' || path === '') wireOverview();
    if (path === '/regions') wireRegions();
    markNav(path);
    window.scrollTo(0, 0);
    window.__shotReady = true;
  }

  window.addEventListener('hashchange', render);
  render();
})();
