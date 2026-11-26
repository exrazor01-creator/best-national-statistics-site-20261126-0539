// NusaStat charts: small SVG builders, no libraries, no network. Every chart
// is drawn from the numbers in data.js and returned as an SVG string.
(function (global) {
  'use strict';

  var INK = '#0f3a4d';
  var TEAL = '#0e7a6d';
  var AMBER = '#d98a1f';
  var GRID = '#dbe4e8';
  var MUTED = '#5d707a';

  function num(n, digits) {
    return n.toLocaleString('en-US', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    });
  }

  function niceCeil(v) {
    var p = Math.pow(10, Math.floor(Math.log10(Math.abs(v) || 1)));
    return Math.ceil(v / p) * p;
  }

  // Line chart for one ten-year series. values line up with NUSA.years.
  function lineChart(values, unit) {
    var w = 760;
    var h = 300;
    var padL = 58;
    var padR = 16;
    var padT = 18;
    var padB = 34;
    var min = Math.min.apply(null, values);
    var max = Math.max.apply(null, values);
    if (min > 0 && min / max > 0.5) min = 0;
    if (min < 0) min = Math.min(min, 0);
    var span = max - min || 1;
    var top = niceCeil(max);
    var bottom = min < 0 ? -niceCeil(Math.abs(min)) : 0;
    var range = top - bottom || 1;
    var innerW = w - padL - padR;
    var innerH = h - padT - padB;
    var x = function (i) { return padL + (innerW * i) / (values.length - 1); };
    var y = function (v) { return padT + innerH * (1 - (v - bottom) / range); };

    var grid = '';
    var steps = 4;
    for (var g = 0; g <= steps; g++) {
      var gv = bottom + (range * g) / steps;
      var gy = y(gv);
      grid += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + gy.toFixed(1) +
        '" stroke="' + GRID + '" stroke-width="1"/>' +
        '<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="' + MUTED + '">' +
        num(gv, 0) + '</text>';
    }

    var pts = values.map(function (v, i) { return x(i).toFixed(1) + ',' + y(v).toFixed(1); }).join(' ');
    var baseline = '';
    if (min < 0) {
      baseline = '<line x1="' + padL + '" y1="' + y(0).toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y(0).toFixed(1) +
        '" stroke="' + INK + '" stroke-width="1.2"/>';
    }
    var dots = values.map(function (v, i) {
      return '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(v).toFixed(1) + '" r="3.5" fill="' + TEAL + '">' +
        '<title>' + NUSA.years[i] + ': ' + num(v, 2) + ' ' + unit + '</title></circle>';
    }).join('');
    var labels = NUSA.years.map(function (yr, i) {
      return '<text x="' + x(i).toFixed(1) + '" y="' + (h - 10) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' + yr + '</text>';
    }).join('');
    var last = values[values.length - 1];
    var lastTag = '<text x="' + (w - padR) + '" y="' + (y(last) - 10).toFixed(1) + '" text-anchor="end" font-size="13" font-weight="700" fill="' + INK + '">' +
      num(last, 2) + ' ' + unit + '</text>';

    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Ten year line chart" xmlns="http://www.w3.org/2000/svg">' +
      grid + baseline +
      '<polyline points="' + pts + '" fill="none" stroke="' + TEAL + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>' +
      dots + labels + lastTag + '</svg>';
  }

  // Horizontal bars for shares (sectors, destinations, jobs). Sorted big first.
  function barChart(items, valueKey, unit) {
    var sorted = items.slice().sort(function (a, b) { return b[valueKey] - a[valueKey]; });
    var max = Math.max.apply(null, sorted.map(function (d) { return d[valueKey]; }));
    var rows = sorted.map(function (d, i) {
      var pct = (d[valueKey] / max) * 100;
      var fill = i % 2 === 0 ? TEAL : '#2a9d8f';
      return '<div class="bar-row"><span class="bar-name">' + d.name + '</span>' +
        '<span class="bar-track"><span class="bar-fill" style="width:' + pct.toFixed(1) + '%;background:' + fill + '"></span></span>' +
        '<span class="bar-val">' + num(d[valueKey], 1) + unit + '</span></div>';
    }).join('');
    return '<div class="bars">' + rows + '</div>';
  }

  // Population pyramid: men to the left, women to the right, one row per band.
  function pyramidChart(groups) {
    var w = 760;
    var rowH = 24;
    var headH = 30;
    var h = headH + groups.length * rowH + 8;
    var mid = w / 2;
    var scale = (w / 2 - 70) / 5;
    var head = '<text x="' + (mid - 70) + '" y="20" text-anchor="end" font-size="12" font-weight="700" fill="' + INK + '">Men</text>' +
      '<text x="' + (mid + 70) + '" y="20" font-size="12" font-weight="700" fill="' + INK + '">Women</text>';
    var rows = groups.map(function (g, i) {
      var y = headH + i * rowH;
      var mw = g.male * scale;
      var fw = g.female * scale;
      return '<rect x="' + (mid - 60 - mw).toFixed(1) + '" y="' + y + '" width="' + mw.toFixed(1) + '" height="18" fill="' + TEAL + '">' +
        '<title>' + g.group + ' men: ' + g.male + '%</title></rect>' +
        '<rect x="' + (mid + 60) + '" y="' + y + '" width="' + fw.toFixed(1) + '" height="18" fill="' + AMBER + '">' +
        '<title>' + g.group + ' women: ' + g.female + '%</title></rect>' +
        '<text x="' + mid + '" y="' + (y + 13) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' + g.group + '</text>' +
        '<text x="' + (mid - 66 - mw).toFixed(1) + '" y="' + (y + 13) + '" text-anchor="end" font-size="11" fill="' + INK + '">' + g.male.toFixed(1) + '</text>' +
        '<text x="' + (mid + 66 + fw).toFixed(1) + '" y="' + (y + 13) + '" font-size="11" fill="' + INK + '">' + g.female.toFixed(1) + '</text>';
    }).join('');
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Population pyramid 2024" xmlns="http://www.w3.org/2000/svg">' +
      head + rows + '</svg>';
  }

  global.NUSA_CHARTS = {
    lineChart: lineChart,
    barChart: barChart,
    pyramidChart: pyramidChart,
    fmt: num
  };
})(window);
