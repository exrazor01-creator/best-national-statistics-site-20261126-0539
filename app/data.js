// NusaStat data: figures for Indonesia, compiled from published releases of
// BPS (Statistics Indonesia) and the World Bank (WDI), 2024 unless noted.
// Values are rounded; see the About page for sources and notes.

export const META = {
  country: 'Indonesia',
  tagline: 'Statistik Indonesia, dijelaskan dengan jelas.',
  updated: 'November 2026',
  sourceNote: 'Figures compiled from BPS releases and World Bank data, 2024 unless noted. Rounded; see About for details.',
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Headline indicators, latest year available.
export const KPIS = [
  { id: 'population', label: 'Population', value: '281.6M', change: '+1.0% / yr', year: 2024, blurb: 'Fourth most populous country in the world.' },
  { id: 'gdp', label: 'GDP (nominal)', value: 'Rp 22,139T', change: '+5.03% real', year: 2024, blurb: 'About US$1.40 trillion at market prices.' },
  { id: 'gdp_pc', label: 'GDP per capita', value: 'US$ 4,960', change: '+0.8% on 2023', year: 2024, blurb: 'Roughly Rp 79 million per person.' },
  { id: 'inflation', label: 'Inflation (Dec, yoy)', value: '1.57%', change: '−1.04 pp on 2023', year: 2024, blurb: 'Inside Bank Indonesia’s 1.5–3.5% target band.' },
  { id: 'unemployment', label: 'Unemployment', value: '4.91%', change: '−0.41 pp on 2023', year: 'Aug 2024', blurb: 'Lowest August rate in a decade.' },
  { id: 'poverty', label: 'Poverty rate', value: '9.03%', change: '−0.33 pp on 2023', year: 'Mar 2024', blurb: '25.2 million people below the poverty line.' },
];

export const SERIES = {
  population: { label: 'Population (millions)', unit: 'M', values: [255.6, 258.7, 261.9, 265.0, 268.1, 270.2, 272.7, 275.8, 278.7, 281.6], note: '2020 is the census count; other years are BPS projections.' },
  gdpGrowth: { label: 'Real GDP growth (% per year)', unit: '%', values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03], note: '2020 is the pandemic contraction; growth has held near 5% since.' },
  gdpNominal: { label: 'Nominal GDP (Rp trillion)', unit: 'Rp T', values: [11526, 12402, 13588, 14839, 15833, 15434, 16970, 19588, 20892, 22139], note: 'Current prices.' },
  gdpPerCapita: { label: 'GDP per capita (US$)', unit: 'US$', values: [3332, 3603, 3877, 3932, 4135, 3870, 4349, 4784, 4919, 4960], note: 'Market exchange rates.' },
  inflation: { label: 'Inflation, December yoy (%)', unit: '%', values: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57], note: 'Consumer price index, December year on year.' },
  unemployment: { label: 'Unemployment rate (%)', unit: '%', values: [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.32, 4.91], note: 'August Sakernas (labour force survey), open unemployment.' },
  poverty: { label: 'Poverty rate (%)', unit: '%', values: [11.22, 10.86, 10.64, 9.82, 9.41, 9.78, 10.14, 9.54, 9.36, 9.03], note: 'March, national poverty line.' },
};

// Age structure 2024: share of population per 5-year band, and male share of the band.
export const AGE_BANDS = [
  { band: '0–4', share: 7.9, male: 0.512 }, { band: '5–9', share: 8.3, male: 0.511 },
  { band: '10–14', share: 8.4, male: 0.510 }, { band: '15–19', share: 8.3, male: 0.509 },
  { band: '20–24', share: 8.4, male: 0.508 }, { band: '25–29', share: 8.2, male: 0.506 },
  { band: '30–34', share: 7.9, male: 0.503 }, { band: '35–39', share: 7.5, male: 0.501 },
  { band: '40–44', share: 7.0, male: 0.498 }, { band: '45–49', share: 6.4, male: 0.495 },
  { band: '50–54', share: 5.7, male: 0.490 }, { band: '55–59', share: 4.9, male: 0.485 },
  { band: '60–64', share: 4.0, male: 0.475 }, { band: '65+', share: 7.1, male: 0.440 },
];

export const DEMO_FACTS = [
  { label: 'Median age', value: '30.1 years' },
  { label: 'Urban population', value: '58.6%' },
  { label: 'Life expectancy', value: '74.1 years' },
  { label: 'Human Development Index', value: '75.0 (high)' },
  { label: 'Youth (15–24)', value: '16.7% of population' },
  { label: 'Literacy (age 15+)', value: '96.1%' },
];

// GDP by sector, 2024 share of GDP (%).
export const SECTORS = [
  { name: 'Manufacturing', share: 18.86 }, { name: 'Wholesale & retail trade', share: 12.99 },
  { name: 'Agriculture, forestry & fishing', share: 12.53 }, { name: 'Construction', share: 9.93 },
  { name: 'Mining & quarrying', share: 9.04 }, { name: 'Transportation & storage', share: 5.44 },
  { name: 'Information & communication', share: 4.07 }, { name: 'Financial & insurance', share: 4.25 },
  { name: 'Real estate', share: 2.61 }, { name: 'Public administration', share: 2.60 },
  { name: 'Education', share: 2.98 }, { name: 'Accommodation & food service', share: 2.58 },
  { name: 'Health & social work', share: 1.24 }, { name: 'Other services', share: 10.88 },
];

export const TRADE = {
  exports: 264.7, imports: 233.7, surplus: 31.0, year: 2024, unit: 'US$ billion',
  partners: [
    { name: 'China', share: 25.6 }, { name: 'United States', share: 10.1 },
    { name: 'Japan', share: 8.0 }, { name: 'India', share: 7.7 },
    { name: 'Singapore', share: 4.9 }, { name: 'Malaysia', share: 4.2 },
    { name: 'South Korea', share: 3.9 }, { name: 'Others', share: 35.6 },
  ],
  goods: [
    { name: 'Coal & solid fuels', share: 13.9 }, { name: 'Palm oil & derivatives', share: 9.8 },
    { name: 'Iron, steel & nickel products', share: 9.5 }, { name: 'Electrical machinery', share: 6.1 },
    { name: 'Rubber & rubber goods', share: 3.4 }, { name: 'Vehicles & parts', share: 3.0 },
    { name: 'Other goods', share: 54.3 },
  ],
};

// Labour: share of employed persons by sector, 2024 (%).
export const EMPLOYMENT = [
  { name: 'Agriculture', share: 28.5 }, { name: 'Trade & retail', share: 19.3 },
  { name: 'Manufacturing', share: 14.0 }, { name: 'Construction', share: 7.6 },
  { name: 'Community & personal services', share: 15.1 }, { name: 'Transport & communication', share: 6.4 },
  { name: 'Finance, real estate & business', share: 3.6 }, { name: 'Other', share: 5.5 },
];

export const LABOUR_FACTS = [
  { label: 'Labour force', value: '152.1M people' },
  { label: 'Employed', value: '144.6M people' },
  { label: 'Informal workers', value: '57.9% of employed' },
  { label: 'Youth unemployment (15–24)', value: '16.2%' },
  { label: 'Female labour participation', value: '54.9%' },
  { label: 'Average monthly wage (formal)', value: 'Rp 3.04M' },
];

// Provinces: 2024 estimates. Population in millions, area km², GRDP per capita Rp million.
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50.0, area: 35378, grdpPc: 52, capital: 'Bandung' },
  { name: 'Jawa Timur', pop: 41.9, area: 47803, grdpPc: 68, capital: 'Surabaya' },
  { name: 'Jawa Tengah', pop: 38.0, area: 32801, grdpPc: 49, capital: 'Semarang' },
  { name: 'Sumatera Utara', pop: 15.9, area: 72981, grdpPc: 63, capital: 'Medan' },
  { name: 'Banten', pop: 12.6, area: 9663, grdpPc: 76, capital: 'Serang' },
  { name: 'DKI Jakarta', pop: 10.7, area: 664, grdpPc: 322, capital: 'Jakarta' },
  { name: 'Sulawesi Selatan', pop: 9.5, area: 46717, grdpPc: 66, capital: 'Makassar' },
  { name: 'Lampung', pop: 9.4, area: 34624, grdpPc: 52, capital: 'Bandar Lampung' },
  { name: 'Sumatera Selatan', pop: 9.1, area: 91592, grdpPc: 69, capital: 'Palembang' },
  { name: 'Riau', pop: 6.9, area: 87024, grdpPc: 154, capital: 'Pekanbaru' },
  { name: 'Sumatera Barat', pop: 6.0, area: 42013, grdpPc: 56, capital: 'Padang' },
  { name: 'Bali', pop: 4.4, area: 5780, grdpPc: 66, capital: 'Denpasar' },
  { name: 'Kalimantan Timur', pop: 3.9, area: 127347, grdpPc: 239, capital: 'Samarinda' },
  { name: 'DI Yogyakarta', pop: 3.8, area: 3133, grdpPc: 48, capital: 'Yogyakarta' },
  { name: 'Kalimantan Barat', pop: 5.7, area: 147307, grdpPc: 52, capital: 'Pontianak' },
  { name: 'Nusa Tenggara Timur', pop: 5.7, area: 48718, grdpPc: 25, capital: 'Kupang' },
  { name: 'Papua', pop: 1.1, area: 82406, grdpPc: 58, capital: 'Jayapura' },
  { name: 'Maluku', pop: 2.0, area: 46914, grdpPc: 34, capital: 'Ambon' },
];

export const NAV = [
  { hash: '#/', label: 'Overview', title: 'Overview' },
  { hash: '#/population', label: 'Population', title: 'Population & Demographics' },
  { hash: '#/economy', label: 'Economy', title: 'Economy & Trade' },
  { hash: '#/labour', label: 'Labour', title: 'Labour & Employment' },
  { hash: '#/regions', label: 'Provinces', title: 'Provinces' },
  { hash: '#/about', label: 'About the data', title: 'About the Data' },
];

export function fmt(n, digits = 1) {
  return n.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
