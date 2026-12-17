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
    area: 'Criminal Justice',
    stage: 1,
  },
];

export default BILLS;
