// The policy areas shown on /policies. Edit this list to change what the page says.
//
// Fields:
//   id      short id, used in the page address (e.g. /policies#trade)
//   name    tab label
//   stance  one sentence: what we want in this area
//   planks  the specific policies, each { title, text }
//   bill    optional: { label, to } link to related legislation
//   draft   true while the wording hasn't been approved; while any area
//           is a draft, the page shows a notice. Remove it once approved.

const POLICIES = [
  {
    id: 'immigration',
    name: 'Immigration',
    stance: 'Secure the border, enforce the law, and protect American workers and wages.',
    planks: [
      { title: 'Mandatory E-Verify', text: 'Require employers, starting with state contractors, to verify that new hires can legally work.' },
      { title: 'Border enforcement', text: 'Fund state border security and cooperation with federal immigration enforcement.' },
      { title: 'No benefits for illegal entry', text: 'End taxpayer-funded benefits and in-state tuition for people in the country illegally.' },
    ],
    draft: true,
  },
  {
    id: 'crime',
    name: 'Crime',
    stance: 'Keep violent offenders off the streets and close the loopholes that let them walk.',
    planks: [
      { title: 'Close sentencing loopholes', text: 'Make sure killings during vehicle burglaries and thefts carry the full weight of the law.' },
      { title: 'Repeat violent offenders', text: 'Tougher sentences and limits on pretrial release for people with prior violent convictions.' },
      { title: 'Prosecutor accountability', text: 'Hold district attorneys accountable when they refuse to prosecute whole categories of crime.' },
    ],
    bill: { label: 'See the Jamie White Act', to: '/bills' },
    draft: true,
  },
  {
    id: 'trade',
    name: 'Trade',
    stance: 'Trade that is fair to American workers, not just cheap for importers.',
    planks: [
      { title: 'Reciprocal tariffs', text: 'Match the tariffs and barriers other countries put on American goods.' },
      { title: 'Stop dumping', text: 'Faster enforcement against countries that dump subsidized goods into U.S. markets.' },
      { title: 'Protect critical supply chains', text: 'Limit dependence on foreign rivals for medicine, chips, and defense materials.' },
    ],
    draft: true,
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    stance: 'Bring production, and the jobs that come with it, back to America.',
    planks: [
      { title: 'Buy American', text: 'Government agencies buy American-made goods whenever a domestic supplier can fill the order.' },
      { title: 'Reshoring incentives', text: 'Tax credits for companies that move production of critical goods back to the U.S.' },
      { title: 'Permitting reform', text: 'Cut the time it takes to approve a new factory from years to months.' },
    ],
    draft: true,
  },
  {
    id: 'housing',
    name: 'Housing',
    stance: 'A first home should be within reach for working families again.',
    planks: [
      { title: 'Starter home zoning', text: 'Allow smaller homes on smaller lots by right, so builders can make homes people can afford.' },
      { title: 'Families before Wall Street', text: 'Limit large institutional investors from buying up single-family homes.' },
      { title: 'Property tax relief', text: 'Lower property taxes so families aren\u2019t taxed out of homes they already own.' },
    ],
    draft: true,
  },
];

export default POLICIES;
