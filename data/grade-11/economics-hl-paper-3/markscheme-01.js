// One entry per question in set-01.js, matched by questionId.
// Diagram lines are written as P = intercept + slope * Q.
var MARKSCHEME = {
  syllabus: '1.2 (positive/normative), 2.1–2.3 (demand, supply, equilibrium, linear functions), 2.6 (PES), 2.7 (price ceilings), 2.10 (asymmetric information), plus policy evaluation',
  answers: [
    {
      questionId: 1,
      points: [
        { marks: 1, text: 'A maximum price set by the government.' },
        { marks: 1, text: 'Set <strong>below</strong> the market equilibrium price (so that it is binding).' }
      ],
      modelAnswer: '<p>A price ceiling is a maximum price set by the government below the equilibrium price, so that sellers may not legally charge more than this price.</p>'
    },
    {
      questionId: 2,
      points: [
        { marks: 1, text: 'Positive statement, with an example from the text (e.g. “Investors sold around 65,000 homes in 2025”, or “the number of one-person households is expected to rise to 4.08 million”). It can be tested or checked against evidence.' },
        { marks: 1, text: 'Normative statement, with an example (e.g. “the government should never have regulated the middle segment”). It is a value judgement that cannot be tested.' }
      ],
      notes: ['Don’t award a mark for a definition without an example from the text.'],
      modelAnswer: '<p>A positive statement can be tested against evidence, for example “Investors sold around 65,000 homes in 2025”. A normative statement is a value judgement that cannot be tested, for example “the government should never have regulated the middle segment”.</p>'
    },
    {
      questionId: 3,
      points: [
        { marks: 1, text: 'P = €1,500' },
        { marks: 1, text: 'Q = 1,500 homes' }
      ],
      notes: ['Award one mark for each correct value. Working must be shown.'],
      modelAnswer: '<p>6000 − 3P = −1500 + 2P<br>7500 = 5P<br><strong>P = €1,500</strong></p><p>Q = 6000 − 3(1500) = <strong>1,500 homes</strong></p>'
    },
    {
      questionId: 4,
      points: [
        { marks: 1, text: 'Qd = 2,400 and Qs = 900 (1 mark for both).' },
        { marks: 1, text: 'Shortage = 1,500 homes.' }
      ],
      notes: ['Own figure rule (OFR): if (a)(iii) is wrong but the method here is correct, award the marks.'],
      modelAnswer: '<p>Qd = 6000 − 3(1200) = <strong>2,400</strong><br>Qs = −1500 + 2(1200) = <strong>900</strong></p><p>Shortage = 2,400 − 900 = <strong>1,500 homes</strong></p>'
    },
    {
      questionId: 5,
      points: [
        { marks: 1, text: 'Correctly labelled axes (y: “Rent (€ per month)” or “Price”; x: “Quantity of homes”) <strong>and</strong> correctly labelled D and S curves with equilibrium <strong>€1,500 / 1,500</strong>.' },
        { marks: 1, text: 'Horizontal line labelled <strong>Pmax</strong> (or “maximum rent”) at <strong>€1,200</strong>, drawn <strong>below</strong> equilibrium.' },
        { marks: 1, text: '<strong>Qs = 900</strong> and <strong>Qd = 2,400</strong> marked on the x-axis, with the gap labelled <strong>shortage (excess demand) = 1,500</strong>.' }
      ],
      diagram: {
        alt: 'Demand and supply cross at a rent of €1,500 and 1,500 homes. A maximum rent of €1,200 lies below the equilibrium. At that rent 900 homes are supplied and 2,400 are demanded, a shortage of 1,500.',
        xAxis: { label: 'Quantity of homes', max: 3000, step: 500 },
        yAxis: { label: 'Rent (€ per month)', max: 2000, step: 250 },
        lines: [
          { label: 'D', slope: -1 / 3, intercept: 2000, xFrom: 0, xTo: 3000 },
          { label: 'S', slope: 1 / 2, intercept: 750, xFrom: 0, xTo: 2500 }
        ],
        hlines: [{ label: 'Pmax = €1,200', y: 1200 }],
        points: [
          { label: 'E', x: 1500, y: 1500, guides: 'xy', xLabel: '1,500', yLabel: '€1,500', labelOffset: [0, -14] },
          { label: '', x: 900, y: 1200, guides: 'x', xLabel: 'Qs = 900', yLabel: '€1,200' },
          { label: '', x: 2400, y: 1200, guides: 'x', xLabel: 'Qd = 2,400' }
        ],
        arrows: [{ label: 'Shortage = 1,500', from: [900, 110], to: [2400, 110], labelOffset: [0, -9] }]
      }
    },
    {
      questionId: 6,
      points: [
        { marks: 1, text: 'Revenue before (€2,250,000) and after (€1,080,000).' },
        { marks: 1, text: 'Change = −€1,170,000 per month (a fall of €1,170,000).' }
      ],
      notes: ['Award the second mark only if the answer is shown as a fall (negative sign or the word “fall/decrease”).', 'OFR applies.'],
      modelAnswer: '<p>Before: €1,500 × 1,500 = €2,250,000<br>After: €1,200 × 900 = €1,080,000</p><p>Change = €1,080,000 − €2,250,000 = <strong class="nowrap">−€1,170,000 per month</strong> (a fall of €1,170,000)</p>'
    },
    {
      questionId: 7,
      points: [
        { marks: 1, text: '%ΔQs = −40% and %ΔP = −20%.' },
        { marks: 1, text: 'PES = 2 (elastic).' }
      ],
      notes: ['Accept 2 or 2.00. Don’t penalise a missing “elastic” comment (it wasn’t asked for).'],
      modelAnswer: '<p>%ΔQs = (900 − 1500) / 1500 × 100 = −40%<br>%ΔP = (1200 − 1500) / 1500 × 100 = −20%</p><p>PES = −40 / −20 = <strong>2</strong> (elastic)</p>'
    },
    {
      questionId: 8,
      points: [
        { marks: 1, text: 'Correct working: (65,000 − 53,275) / 53,275 × 100.' },
        { marks: 1, text: '22.01% increase (accept 22.0% or 22%).' }
      ],
      modelAnswer: '<p>(65,000 − 53,275) / 53,275 × 100 = <strong>22.01% increase</strong></p>'
    },
    {
      questionId: 9,
      points: [
        { marks: 1, text: 'Identifies the asymmetry. The landlord knows the home’s points total and the legal maximum; the tenant often doesn’t, or doesn’t know how to check it.' },
        { marks: 1, text: 'Explains the consequence. The tenant may pay more than the legal maximum, so the ceiling doesn’t actually lower rents for that tenant. Or tenants in a shortage fear losing the home and don’t complain.' },
        { marks: 1, text: 'Links to the text. The policy depends on tenants going to the Huurcommissie / on enforcement by local governments; if tenants lack information, the legal maximum isn’t enforced.' }
      ],
      modelAnswer: '<p>Landlords have more information than tenants about how many points a home has and what the legal maximum rent is. A tenant who doesn’t know this may agree to pay more than the maximum of €1,228.07. Because the law relies on tenants taking cases to the Huurcommissie, tenants who lack information (or who are afraid to lose the home because of the shortage) won’t complain, so the maximum rent isn’t enforced and rents stay higher than the policy intends.</p>'
    },
    {
      questionId: 10,
      suitable: 'Any one of these, developed: a government subsidy to builders/landlords for new mid-rent homes; direct government provision (more social housing built by housing corporations / municipalities); releasing government land for building and easing planning rules; loosening the ceiling (e.g. raising the points value or allowing a higher maximum for new-build homes); information provision (a compulsory points statement in every contract) plus stronger enforcement. <strong>Removing the ceiling entirely</strong> is acceptable if argued properly.',
      modelAnswer: `
        <p><strong>Recommended policy: a per-home subsidy to builders for newly built mid-rent homes, with the maximum rent kept in place.</strong></p>
        <p>The maximum rent set under the Wet betaalbare huur is a price ceiling below the equilibrium. In my calculations for the hypothetical city, equilibrium is €1,500 and 1,500 homes, but at €1,200 landlords supply only 900 homes while 2,400 are demanded, a shortage of 1,500. Because supply is price elastic (PES = 2), the fall in rent causes a large fall in quantity supplied, and landlords’ revenue falls by €1,170,000 a month. This explains paragraph [3]: investors sold around 65,000 homes in 2025, 22% more than in 2024, and the private rental stock fell by about 21,400.</p>
        <p>A subsidy per new mid-rent home lowers builders’ costs and shifts the supply curve to the right. At the same maximum rent, more homes are supplied, so the shortage shrinks without raising rents for tenants. Tenants keep the protection of the ceiling, which matters because the average free-sector rent is €1,914 and needs an income of €5,742 a month.</p>
        <p><strong>Stakeholders.</strong> Tenants gain: more homes at regulated rents. Builders/investors gain: a better return, so they stay in the market. The government pays: there is an opportunity cost, since the money can’t be spent on other priorities, and the subsidy must be funded by taxes or borrowing.</p>
        <p><strong>Limitations.</strong> Building takes years, so supply is inelastic in the short run: the subsidy won’t help tenants searching now. Land and construction workers are scarce, so part of the subsidy may be absorbed by higher building costs rather than more homes. The government may not know the exact subsidy needed (it lacks information about builders’ costs), so it could overpay. Demand is still rising as one-person households grow from 3.42 to 4.08 million, so the shortage may remain.</p>
        <p><strong>Alternative considered:</strong> simply removing the ceiling would increase supply (because PES is high) but would raise rents towards €1,500 or higher, hurting the middle-income tenants the law was meant to protect.</p>
        <p><strong>Conclusion:</strong> I recommend a targeted subsidy for newly built mid-rent homes, combined with compulsory points statements in rental contracts so that tenants know the legal maximum (reducing asymmetric information). In the short run the shortage will only fall slowly, but in the long run, as supply becomes more elastic, this increases the number of affordable homes while keeping protection for tenants.</p>`,
      checklist: [
        'One clearly named policy, explained step by step (what shifts, why)',
        'Uses own results from part (a): the shortage 1,500, PES = 2, the revenue fall',
        'Uses data from the text: 65,000 sales, €1,914, 3.42 → 4.08 million',
        'Names stakeholders and effects on each',
        'Short run vs long run',
        'Limitations/opportunity cost',
        'A conclusion that clearly follows from the above'
      ]
    }
  ]
};
