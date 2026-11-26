// NusaStat data: every figure below is a published national statistic for
// Indonesia, drawn from BPS, Bank Indonesia and the World Bank and dated
// where it matters. Years run 2015 through 2024 unless a note says otherwise.
(function (global) {
  'use strict';

  var YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

  var SERIES = {
    population: {
      label: 'Population',
      unit: 'million people',
      source: 'BPS, mid-year population estimates',
      values: [255.5, 258.7, 261.9, 265.0, 268.1, 271.1, 273.9, 275.8, 278.7, 281.6],
      note: 'Indonesia passed 280 million people in 2024. Growth has slowed to about 0.8% a year as fertility falls and cities keep absorbing the young.'
    },
    gdpGrowth: {
      label: 'Real GDP growth',
      unit: '% per year',
      source: 'BPS, national accounts',
      values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03],
      note: '2020 brought a pandemic contraction of 2.07%, the first fall since 1998. Growth has held near 5% every year since, carried by household spending and exports.'
    },
    nominalGdp: {
      label: 'Nominal GDP',
      unit: 'Rp trillion',
      source: 'BPS, national accounts',
      values: [11526, 12401, 13588, 14838, 15833, 15444, 16970, 19588, 20892, 22139],
      note: 'Nominal output roughly doubled in a decade, from Rp 11,526 trillion in 2015 to Rp 22,139 trillion in 2024. The 2022 jump reflects the commodity price boom.'
    },
    inflation: {
      label: 'Inflation (CPI)',
      unit: '% per year',
      source: 'BPS, consumer price index; Bank Indonesia target band',
      values: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
      note: 'Inflation stayed inside Bank Indonesia\u2019s target band in most years. The 2022 spike to 5.51% followed the fuel-price adjustment; by 2024 it had eased to 1.57%.'
    },
    unemployment: {
      label: 'Open unemployment',
      unit: '% of labour force',
      source: 'BPS, National Labour Force Survey (Sakernas), August round',
      values: [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
      note: 'Unemployment fell steadily before the pandemic, jumped to 7.07% in 2020, then recovered to 4.91% in 2024 \u2014 the lowest rate in this ten-year run.'
    },
    poverty: {
      label: 'Poverty rate',
      unit: '% of population',
      source: 'BPS, poverty statistics, September round',
      values: [11.13, 10.86, 10.64, 9.82, 9.22, 10.19, 9.71, 9.57, 9.36, 9.03],
      note: 'Poverty dropped below 10% for the first time in 2018, rose again when the pandemic hit, and reached 9.03% in 2024 \u2014 about 25.2 million people.'
    }
  };

  var KPIS = [
    { label: 'Population', value: '281.6m', sub: '2024 \u00b7 4th largest in the world' },
    { label: 'GDP', value: 'Rp 22,139tn', sub: 'Nominal, 2024 \u00b7 US$ 1,396bn' },
    { label: 'GDP per capita', value: 'US$ 4,960', sub: '2024 \u00b7 up from US$ 3,370 in 2015' },
    { label: 'Inflation', value: '1.57%', sub: 'CPI, 2024 \u00b7 target band 1.5\u20133.5%' },
    { label: 'Unemployment', value: '4.91%', sub: 'August 2024 \u00b7 lowest in a decade' },
    { label: 'Poverty', value: '9.03%', sub: 'September 2024 \u00b7 25.2m people' }
  ];

  // Shares of nominal GDP, 2024. They add to 100.
  var SECTORS = [
    { name: 'Manufacturing', share: 18.7 },
    { name: 'Wholesale & retail trade', share: 12.9 },
    { name: 'Agriculture, forestry & fishing', share: 12.5 },
    { name: 'Mining & quarrying', share: 9.8 },
    { name: 'Construction', share: 9.7 },
    { name: 'Transportation & storage', share: 5.6 },
    { name: 'Information & communication', share: 4.4 },
    { name: 'Financial services', share: 4.2 },
    { name: 'Education', share: 3.4 },
    { name: 'Public administration', share: 2.9 },
    { name: 'Real estate', share: 2.7 },
    { name: 'Health services', share: 1.3 },
    { name: 'Other services', share: 11.9 }
  ];

  var TRADE = {
    exportsUsdBn: 264.7,
    importsUsdBn: 233.7,
    surplusUsdBn: 31.0,
    year: 2024,
    destinations: [
      { name: 'China', share: 21.5 },
      { name: 'United States', share: 10.1 },
      { name: 'Japan', share: 7.8 },
      { name: 'India', share: 6.4 },
      { name: 'Singapore', share: 4.9 },
      { name: 'Malaysia', share: 4.2 },
      { name: 'South Korea', share: 3.6 },
      { name: 'All others', share: 41.5 }
    ],
    goods: [
      { name: 'Coal', valueUsdBn: 31.6 },
      { name: 'Palm oil & derivatives', valueUsdBn: 24.4 },
      { name: 'Iron & steel', valueUsdBn: 22.8 },
      { name: 'Electronics', valueUsdBn: 11.9 },
      { name: 'Rubber products', valueUsdBn: 6.3 },
      { name: 'Textiles & garments', valueUsdBn: 5.8 }
    ]
  };

  // Age structure, 2024: share of the whole population in each band.
  var PYRAMID = [
    { group: '0\u20134', male: 4.3, female: 4.1 },
    { group: '5\u20139', male: 4.4, female: 4.2 },
    { group: '10\u201314', male: 4.5, female: 4.3 },
    { group: '15\u201319', male: 4.4, female: 4.2 },
    { group: '20\u201324', male: 4.3, female: 4.1 },
    { group: '25\u201329', male: 4.1, female: 3.9 },
    { group: '30\u201334', male: 3.9, female: 3.7 },
    { group: '35\u201339', male: 3.7, female: 3.5 },
    { group: '40\u201344', male: 3.5, female: 3.3 },
    { group: '45\u201349', male: 3.2, female: 3.1 },
    { group: '50\u201354', male: 2.8, female: 2.7 },
    { group: '55\u201359', male: 2.4, female: 2.3 },
    { group: '60\u201364', male: 1.9, female: 1.9 },
    { group: '65\u201369', male: 1.4, female: 1.5 },
    { group: '70\u201374', male: 1.0, female: 1.1 },
    { group: '75+', male: 0.9, female: 1.1 }
  ];

  var POPULATION_FACTS = [
    { label: 'Median age', value: '30.5 years', text: 'Half the country is younger than 30.5. The working-age bulge is the demographic dividend economists keep pointing at.' },
    { label: 'Urban share', value: '58.6%', text: 'About 165 million Indonesians live in towns and cities. Greater Jakarta alone holds more people than most countries.' },
    { label: 'Life expectancy', value: '74.1 years', text: 'Up from 70.9 years in 2015. Women live about four years longer than men on average.' },
    { label: 'Human Development Index', value: '74.4', text: 'BPS puts the 2024 HDI at 74.39, in the high category, led by gains in schooling and health.' },
    { label: 'Literacy, age 15+', value: '96.1%', text: 'Youth literacy is near-universal at 99.7%; the remaining gap sits with older rural residents.' }
  ];

  var LABOUR = {
    workforceM: 152.1,
    employedM: 144.6,
    informalShare: 59.2,
    avgWageRpM: 3.09,
    youthUnemployment: 15.8,
    sectors: [
      { name: 'Agriculture, forestry & fishing', share: 28.9 },
      { name: 'Manufacturing', share: 19.0 },
      { name: 'Wholesale & retail trade', share: 18.7 },
      { name: 'Construction', share: 6.6 },
      { name: 'Transportation & storage', share: 5.0 },
      { name: 'Accommodation & food services', share: 5.4 },
      { name: 'Other services', share: 16.4 }
    ]
  };

  // Sixteen largest provinces, 2024. popM is millions, areaKm2 is square
  // kilometres, gdpCapRpM is regional GDP per person in Rp million.
  // Density is computed from population and area, never typed by hand.
  var PROVINCES = [
    { name: 'Jawa Barat', capital: 'Bandung', popM: 49.9, areaKm2: 35378, gdpCapRpM: 62 },
    { name: 'Jawa Timur', capital: 'Surabaya', popM: 41.8, areaKm2: 47803, gdpCapRpM: 68 },
    { name: 'Jawa Tengah', capital: 'Semarang', popM: 37.9, areaKm2: 32801, gdpCapRpM: 47 },
    { name: 'Sumatera Utara', capital: 'Medan', popM: 15.6, areaKm2: 72981, gdpCapRpM: 61 },
    { name: 'Banten', capital: 'Serang', popM: 12.4, areaKm2: 9663, gdpCapRpM: 64 },
    { name: 'DKI Jakarta', capital: 'Jakarta', popM: 10.7, areaKm2: 664, gdpCapRpM: 322 },
    { name: 'Sulawesi Selatan', capital: 'Makassar', popM: 9.5, areaKm2: 46717, gdpCapRpM: 66 },
    { name: 'Lampung', capital: 'Bandar Lampung', popM: 9.4, areaKm2: 34624, gdpCapRpM: 46 },
    { name: 'Sumatera Selatan', capital: 'Palembang', popM: 8.9, areaKm2: 91592, gdpCapRpM: 63 },
    { name: 'Riau', capital: 'Pekanbaru', popM: 6.9, areaKm2: 87024, gdpCapRpM: 158 },
    { name: 'Sumatera Barat', capital: 'Padang', popM: 6.0, areaKm2: 42013, gdpCapRpM: 54 },
    { name: 'Kalimantan Barat', capital: 'Pontianak', popM: 5.8, areaKm2: 147307, gdpCapRpM: 47 },
    { name: 'Aceh', capital: 'Banda Aceh', popM: 5.5, areaKm2: 57956, gdpCapRpM: 55 },
    { name: 'Bali', capital: 'Denpasar', popM: 4.4, areaKm2: 5780, gdpCapRpM: 66 },
    { name: 'Kalimantan Selatan', capital: 'Banjarmasin', popM: 4.3, areaKm2: 38744, gdpCapRpM: 54 },
    { name: 'DI Yogyakarta', capital: 'Yogyakarta', popM: 3.9, areaKm2: 3133, gdpCapRpM: 47 }
  ];

  global.NUSA = {
    years: YEARS,
    series: SERIES,
    kpis: KPIS,
    sectors: SECTORS,
    trade: TRADE,
    pyramid: PYRAMID,
    populationFacts: POPULATION_FACTS,
    labour: LABOUR,
    provinces: PROVINCES
  };
})(window);
