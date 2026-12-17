// The bills shown on /bills. Edit this list to add, update, or remove bills.
//
// Fields:
//   id        unique short id (any text, no spaces)
//   number    official bill number, e.g. 'H.R. 1234' or 'SB 1101'
//   title     short title
//   summary   one or two sentences in plain language
//   level     'federal' or 'state'
//   state     state name, for state bills only (e.g. 'Arizona')
//   chamber   chamber where the bill was introduced: 'House', 'Senate', or 'Assembly'
//   area      'Immigration', 'Crime', 'Trade', 'Manufacturing', or 'Housing'
//   stage     0 Drafted, 1 Introduced, 2 In Committee, 3 Passed one chamber,
//             4 Passed both chambers, 5 Signed into law
//   lastAction  { date: 'YYYY-MM-DD', text: 'what happened' }
//   url       link to the official bill text (optional)
//   sample    true marks placeholder entries; delete those before going live.
//             While any sample entry is in the list, the page shows a notice.

export const STAGES = [
  'Drafted',
  'Introduced',
  'In Committee',
  'Passed One Chamber',
  'Passed Both Chambers',
  'Signed Into Law',
];

export const AREAS = ['Immigration', 'Crime', 'Trade', 'Manufacturing', 'Housing'];

const BILLS = [
  {
    id: 'sample-1',
    number: 'H.R. 0000',
    title: 'Domestic Manufacturing Procurement Act',
    summary: 'Requires federal agencies to buy American-made goods when a domestic supplier can meet the order, and closes waivers that let contracts go overseas.',
    level: 'federal',
    chamber: 'House',
    area: 'Manufacturing',
    stage: 2,
    lastAction: { date: '2026-11-18', text: 'Referred to the Committee on Oversight and Accountability' },
    sample: true,
  },
  {
    id: 'sample-2',
    number: 'S. 0000',
    title: 'Fair Trade Enforcement Act',
    summary: 'Gives Commerce faster tools to respond to dumping and currency manipulation, with a fixed deadline for decisions.',
    level: 'federal',
    chamber: 'Senate',
    area: 'Trade',
    stage: 1,
    lastAction: { date: '2026-12-02', text: 'Introduced and read twice' },
    sample: true,
  },
  {
    id: 'sample-3',
    number: 'SB 0000',
    title: 'E-Verify for State Contractors',
    summary: 'Requires companies holding state contracts to verify the work eligibility of new hires.',
    level: 'state',
    state: 'Arizona',
    chamber: 'Senate',
    area: 'Immigration',
    stage: 3,
    lastAction: { date: '2026-10-29', text: 'Passed the Senate; sent to the House' },
    sample: true,
  },
  {
    id: 'sample-4',
    number: 'HB 0000',
    title: 'Starter Home Zoning Reform',
    summary: 'Lets owners build smaller single-family homes on smaller lots by right, to bring down the price of a first home.',
    level: 'state',
    state: 'Texas',
    chamber: 'House',
    area: 'Housing',
    stage: 0,
    lastAction: { date: '2026-12-08', text: 'Final draft sent to sponsor for filing' },
    sample: true,
  },
  {
    id: 'sample-5',
    number: 'HB 0000',
    title: 'Repeat Offender Accountability Act',
    summary: 'Sets minimum sentences for repeat violent offenders and limits pretrial release for defendants with prior violent convictions.',
    level: 'state',
    state: 'Ohio',
    chamber: 'House',
    area: 'Crime',
    stage: 5,
    lastAction: { date: '2026-09-14', text: 'Signed by the Governor' },
    sample: true,
  },
  {
    id: 'sample-6',
    number: 'SB 0000',
    title: 'Critical Supply Chain Reshoring Credit',
    summary: 'Creates a state tax credit for manufacturers that move production of medicines and semiconductors back to the state.',
    level: 'state',
    state: 'Pennsylvania',
    chamber: 'Senate',
    area: 'Manufacturing',
    stage: 4,
    lastAction: { date: '2026-11-30', text: 'Passed the House; sent to the Governor' },
    sample: true,
  },
];

export default BILLS;
