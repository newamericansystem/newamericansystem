// The races shown on /campaigns. Edit this list to add, update, or remove races.
//
// Fields:
//   id          unique short id
//   chamber     e.g. 'Texas House of Representatives'
//   district    e.g. 'House District 89'
//   area        where the district is
//   lastResult  the most recent general election:
//     year, summary (one sentence),
//     dem / rep: { name, pct }  (pct as a number; approx: true if it's rounded)
//   holder      who holds the seat now, and since when
//   next        next general election date, 'YYYY-MM-DD'

const CAMPAIGNS = [
  {
    id: 'tx-hd-89',
    chamber: 'Texas House of Representatives',
    district: 'House District 89',
    area: 'Southeast Collin County, including parts of Allen and Plano',
    lastResult: {
      year: 2026,
      summary: 'Democrat Angie Carraway unseated Rep. Candy Noble by about 1,400 votes.',
      dem: { name: 'Carraway', pct: 51, approx: true },
      rep: { name: 'Noble', pct: 49, approx: true },
    },
    holder: 'Angie Carraway (D), from January 2027',
    next: '2028-11-07',
  },
  {
    id: 'tx-hd-112',
    chamber: 'Texas House of Representatives',
    district: 'House District 112',
    area: 'Northeast Dallas County: parts of Richardson, Garland, Rowlett, Sachse, and Dallas',
    lastResult: {
      year: 2026,
      summary: 'Democrat Zach Herbert unseated Rep. Angie Chen Button, an 18-year incumbent, by 5,752 votes.',
      dem: { name: 'Herbert', pct: 53.6 },
      rep: { name: 'Button', pct: 46.4 },
    },
    holder: 'Zach Herbert (D), from January 2027',
    next: '2028-11-07',
  },
];

export default CAMPAIGNS;
