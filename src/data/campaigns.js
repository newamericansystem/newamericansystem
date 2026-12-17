// The races shown on /campaigns. Edit this list to add, update, or remove races.
//
// Fields:
//   id        unique short id; the district outline is read from
//             src/data/districts/<id>.json (a GeoJSON file) if one exists
//   chamber   e.g. 'Texas House of Representatives'
//   district  e.g. 'House District 89'
//   area      where the district is, in a few words
//   winner    { name, party }  who won the last general election
//   loser     { name, party }
//   margin    winner's margin in points, e.g. 1.7  (shown as D+1.7)
//   year      year of that election

const CAMPAIGNS = [
  {
    id: 'tx-hd-89',
    chamber: 'Texas House of Representatives',
    district: 'House District 89',
    area: 'Collin County',
    winner: { name: 'Angie Carraway', party: 'D' },
    loser: { name: 'Candy Noble', party: 'R' },
    margin: 1.7,
    year: 2026,
  },
  {
    id: 'tx-hd-112',
    chamber: 'Texas House of Representatives',
    district: 'House District 112',
    area: 'Dallas County',
    winner: { name: 'Zach Herbert', party: 'D' },
    loser: { name: 'Angie Chen Button', party: 'R' },
    margin: 7.2,
    year: 2026,
  },
];

export default CAMPAIGNS;
