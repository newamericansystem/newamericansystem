// The bills shown on /bills. Edit this list to add, update, or remove bills.
//
// Fields (only name, fullName and stage are required):
//   id        unique short id (any text, no spaces)
//   name      short name, e.g. 'Jamie White Act'
//   fullName  official title
//   number    bill number once filed, e.g. 'HB 1234'
//   where     where it is, e.g. 'Arizona House' or 'U.S. Senate'
//   area      policy area, e.g. 'Criminal Justice'
//   summary   one or two sentences in plain language
//   details   longer background, as a list of paragraphs (shown behind a Details toggle)
//   stage     index into STAGES below
//   lastAction  { date: 'YYYY-MM-DD', text: 'what happened' }
//   url       link to the official bill text

export const STAGES = [
  'Drafted',
  'Conferring with Legislators',
  'Introduced',
  'In Committee',
  'Passed One Chamber',
  'Passed Both Chambers',
  'Signed Into Law',
];

const BILLS = [
  {
    id: 'jamie-white',
    name: 'Jamie White Act',
    fullName: 'Jamie White Criminal Justice Reform Act',
    where: 'Texas House of Representatives',
    area: 'Crime',
    stage: 1,
    details: [
      'Jamie White was an InfoWars reporter who was tragically murdered by superpredators in Austin in March 2025, after he confronted a group breaking into his car outside his apartment.',
      'His killer was given a lesser charge because of a loophole that exempts vehicle burglary from Texas\u2019s capital murder law. A killing during the burglary of a home or building can be charged as capital murder, but burglary of a vehicle is a separate offense, usually a misdemeanor, and is not on the list. One of the teens first charged with capital murder pleaded guilty to aggravated robbery in December 2026 and received seven years of deferred adjudication probation.',
      'The Jamie White Act closes that loophole.',
    ],
  },
];

export default BILLS;
