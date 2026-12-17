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
      { title: 'Immigration moratorium', text: 'Pause immigration completely until illegal entry is stopped, denaturalization for fraud is enforced, and visa reform is in place, so American workers come first. End the H-1B, OPT, L-1, EB-5 investor, and Diversity Lottery visa programs.' },
      { title: 'Border enforcement', text: 'Codify Trump-era border security policies into law, so no future president can waive border enforcement on their own.' },
      { title: 'End benefits for illegal entry', text: 'End all taxpayer-funded benefits for people in the country illegally.' },
    ],
  },
  {
    id: 'crime',
    name: 'Crime',
    stance: 'Keep violent offenders off the streets and close the loopholes that let them walk.',
    planks: [
      { title: 'Keep career criminals behind bars', text: 'Higher mandatory minimum sentences for repeat offenders, so the same few people can\u2019t keep cycling back onto the streets.' },
      { title: 'Three strikes', text: 'A third violent felony means life in prison, and tougher penalties for every violent crime.' },
      { title: 'Mens rea and insanity reform', text: 'For violent crimes, prosecutors shouldn\u2019t have to prove exactly what an offender was thinking when the act itself shows intent. And \u201cnot guilty by reason of insanity\u201d should become \u201cguilty but mentally ill\u201d: convicted, sentenced, and treated behind bars.' },
    ],
    bill: { label: 'See the Jamie White Act', to: '/bills' },
  },
  {
    id: 'trade',
    name: 'Trade',
    stance: 'Trade that is fair to American workers, not just cheap for importers.',
    planks: [
      { title: 'National investment to protect critical supply chains', text: 'Limit dependence on foreign rivals for medicine, chips, and defense materials by investing in American companies and innovation.' },
      { title: 'Tariff reform', text: 'Congress must reform flat tariffs and introduce a new tariff regime that accounts for trade imbalances while preserving cost reductions, prioritizing the protection of key national security industries.' },
      { title: 'Stop dumping', text: 'Faster enforcement against countries that dump subsidized goods into U.S. markets.' },
    ],
  },
  {
    id: 'industry',
    name: 'Industry',
    stance: 'Rebuild American industry and energy, and bring the jobs back home.',
    planks: [
      { title: 'Nuclear energy reform', text: 'Reform nuclear permitting and invest in government commissioning of dozens of new reactors.' },
      { title: 'Reshoring incentives', text: 'Incentives for manufacturers that bring production back to the United States.' },
      { title: 'Partnership program', text: 'Partner with the top universities and programs across the nation to use AI to accelerate American industrial and energy dominance.' },
    ],
  },
  {
    id: 'housing',
    name: 'Housing',
    stance: 'A first home should be within reach for working families again.',
    planks: [
      { title: 'Starter home zoning', text: 'Allow smaller homes on smaller lots by right, so builders can make homes people can afford.' },
      { title: 'Families before Wall Street', text: 'Limit large institutional investors from buying up single-family homes.' },
      { title: 'Single-stair reform', text: 'Most U.S. building codes require two stairways in any apartment building over three stories. Allowing one stairway in buildings up to six stories, with sprinklers and other modern fire protections, lets builders put apartments on small lots and cuts construction costs, as Canada and much of Europe already do.' },
    ],
    draft: true,
  },
];

export default POLICIES;
