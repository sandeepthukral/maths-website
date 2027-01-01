// One entry per question in set-02.js, matched by questionId.
// Diagram lines are written as P = intercept + slope * Q.
var MARKSCHEME = {
  syllabus: '1.1 (scarcity, opportunity cost), 2.1–2.3 (linear functions, equilibrium), 2.4 (behavioural economics: nudges, in part b), 2.5 (PED), 2.7 (indirect taxes, incidence, government revenue), 2.8 (negative consumption externalities / demerit goods), 2.10 (asymmetric information, in part b), plus policy evaluation',
  answers: [
    {
      questionId: 1,
      points: [
        { marks: 1, text: 'A tax on spending on a good/service (an indirect tax), paid to the government by producers.' },
        { marks: 1, text: 'A fixed amount per unit (e.g. per litre), regardless of the price.' }
      ],
      modelAnswer: '<p>A specific tax is an indirect tax of a fixed amount per unit of a good, such as €0.50 per litre, which shifts the supply curve up by the amount of the tax.</p>'
    },
    {
      questionId: 2,
      points: [
        { marks: 1, text: 'Because resources (and government revenue) are scarce, spending the revenue on one use means giving up another.' },
        { marks: 1, text: 'Opportunity cost defined/applied as the next best alternative foregone, with an example (e.g. spending the revenue on school health education means it can’t be used to cut other taxes or fund hospitals).' }
      ],
      modelAnswer: '<p>Government revenue is scarce, so spending the sugar tax revenue on one use means giving up another. Opportunity cost is the next best alternative foregone: if the revenue is spent on school health education, it can’t be used to fund hospitals.</p>'
    },
    {
      questionId: 3,
      points: [
        { marks: 1, text: 'P = €1.50' },
        { marks: 1, text: 'Q = 60 million litres' }
      ],
      modelAnswer: '<p>90 − 20P = −30 + 60P<br>120 = 80P<br><strong>P = €1.50</strong></p><p>Q = 90 − 20(1.50) = <strong>60 million litres</strong></p>'
    },
    {
      questionId: 4,
      points: [{ marks: 1, text: '€0.50 per litre (€0.5045, rounded to €0.50).' }],
      modelAnswer: '<p>€50.45 ÷ 100 = €0.5045 = <strong>€0.50 per litre</strong></p>'
    },
    {
      questionId: 5,
      points: [
        { marks: 1, text: 'P = €1.875 (accept €1.88).' },
        { marks: 1, text: 'Q = 52.5 million litres.' }
      ],
      notes: ['OFR (own figure rule) applies.'],
      modelAnswer: '<p>90 − 20P = −60 + 60P<br>150 = 80P<br><strong>P = €1.875</strong></p><p>Q = 90 − 20(1.875) = <strong>52.5 million litres</strong></p>'
    },
    {
      questionId: 6,
      points: [
        { marks: 1, text: 'Correctly labelled axes (y: “Price (€ per litre)”; x: “Quantity (millions of litres per month)”) and D, S labelled, with original equilibrium <strong>€1.50 / 60</strong>.' },
        { marks: 1, text: 'New supply curve <strong>S + tax</strong> (or S₁) drawn <strong>parallel</strong> above S by the tax, with new equilibrium <strong>€1.875 / 52.5</strong>.' },
        { marks: 1, text: 'The price producers receive, <strong>€1.375</strong>, marked, and the tax incidence shown: consumer share (between €1.50 and €1.875) and producer share (between €1.375 and €1.50) labelled or shaded.' }
      ],
      notes: [
        'Accept a diagram without exact values if the values are given in (v)/(vii) and the shapes and labels are correct.',
        'The welfare loss triangle isn’t needed for marks.'
      ],
      diagram: {
        alt: 'Supply shifts up by the €0.50 tax. Equilibrium moves from €1.50 and 60 million litres to €1.875 and 52.5 million litres. Producers receive €1.375. Shaded rectangles show the consumer share between €1.50 and €1.875 and the producer share between €1.375 and €1.50.',
        xAxis: { label: 'Quantity (millions of litres per month)', max: 100, step: 10 },
        yAxis: { label: 'Price (€ per litre)', max: 4.5, step: 0.5 },
        areas: [
          { label: 'Consumer share of tax revenue', pattern: 'A', polygon: [[0, 1.5], [52.5, 1.5], [52.5, 1.875], [0, 1.875]] },
          { label: 'Producer share of tax revenue', pattern: 'B', polygon: [[0, 1.375], [52.5, 1.375], [52.5, 1.5], [0, 1.5]] },
          { label: 'Welfare loss (not needed for marks)', pattern: 'C', polygon: [[52.5, 1.375], [52.5, 1.875], [60, 1.5]] }
        ],
        lines: [
          { label: 'D', slope: -0.05, intercept: 4.5, xFrom: 0, xTo: 90, labelAt: 20 },
          { label: 'S', slope: 1 / 60, intercept: 0.5, xFrom: 0, xTo: 100 },
          { label: 'S + tax', slope: 1 / 60, intercept: 1.0, xFrom: 0, xTo: 100, dash: true }
        ],
        points: [
          { label: 'E₀', x: 60, y: 1.5, guides: 'xy', xLabel: '60', yLabel: '€1.50', labelOffset: [16, -12] },
          { label: 'E₁', x: 52.5, y: 1.875, guides: 'xy', xLabel: '52.5', yLabel: '€1.875', labelOffset: [4, -14] },
          { label: '', x: 52.5, y: 1.375, guides: 'y', yLabel: '€1.375\n(price received\nby producers)' }
        ],
        arrows: [{ label: 'tax = €0.50', from: [52.5, 1.375], to: [52.5, 1.875], labelOffset: [-82, -48], leader: true }]
      }
    },
    {
      questionId: 7,
      points: [
        { marks: 1, text: 'Consumers pay €0.375 per litre.' },
        { marks: 1, text: 'Producers pay €0.125 per litre.' }
      ],
      modelAnswer: '<p>Consumers: €1.875 − €1.50 = <strong>€0.375 per litre</strong><br>Producers: €1.50 − €1.375 = <strong>€0.125 per litre</strong></p><p>Consumers pay 75% of the tax and producers 25% (not needed for marks).</p>'
    },
    {
      questionId: 8,
      points: [
        { marks: 1, text: 'Revenue = tax × new quantity = €0.50 × 52.5 million.' },
        { marks: 1, text: '€26.25 million per month.' }
      ],
      modelAnswer: '<p>Revenue = tax × new quantity = €0.50 × 52.5 million = <strong>€26.25 million per month</strong></p>'
    },
    {
      questionId: 9,
      points: [
        { marks: 1, text: 'PED = −0.5 (accept 0.5).' },
        { marks: 1, text: 'Demand is price <strong>inelastic</strong>, so the tax reduces consumption only a little (−12.5%) while raising a lot of revenue.' }
      ],
      modelAnswer: '<p>%ΔQ = (52.5 − 60) / 60 × 100 = −12.5%<br>%ΔP = (1.875 − 1.50) / 1.50 × 100 = +25%</p><p><strong>PED = −0.5</strong></p><p>Demand is price inelastic, so the tax reduces consumption only a little (−12.5%) while raising a lot of revenue.</p><p>Extra, no marks needed: consumer spending actually rises from €90m to €98.44m per month, because demand is inelastic.</p>'
    },
    {
      questionId: 10,
      points: [
        { marks: 1, text: 'Consumers consider only their private benefits and costs (or lack full information about the health effects: accept a demerit good / asymmetric information argument).' },
        { marks: 1, text: 'The consumption creates external costs for third parties, e.g. higher health-care costs paid by taxpayers, so the marginal social benefit (MSB) is below the marginal private benefit (MPB), and the market quantity is above the socially optimal quantity.' }
      ],
      modelAnswer: '<p>When buying a sugary drink, a consumer considers only their own benefit. But high sugar intake leads to obesity and diabetes, which raise health-care costs paid by everyone. Because of this negative consumption externality, MSB &lt; MPB, so the free market produces more than the socially optimal quantity, and the drinks are overconsumed.</p>'
    },
    {
      questionId: 11,
      suitable: 'Any one of these, developed: the tiered sugar tax itself (perhaps brought forward from 2030); a higher tax on the highest-sugar band; a ban on selling sugary drinks in or near schools (regulation); front-of-pack labelling / warning labels (information provision, which addresses asymmetric information); nudges such as placing water at eye level in school canteens and cafeterias (behavioural economics); health education campaigns aimed at teenagers; a subsidy for free water fountains / healthy school food.',
      modelAnswer: `
        <p><strong>Recommended policy: banning the sale of high-sugar drinks in and around secondary schools, delivered with canteen nudges.</strong></p>
        <p>Sugary drinks create a negative consumption externality: health-care costs fall on third parties, so MSB &lt; MPB and the market overconsumes. Teenagers consume 57 g of free sugar a day, 16% more than the average of 49 g, and drinks make up 23% of sugar consumption, so targeting drinks where teenagers buy them addresses the problem directly.</p>
        <p><strong>Why not rely on the tax alone?</strong> My calculations show demand for high-sugar drinks is price inelastic (PED = −0.5): a €0.50 per litre tax cuts consumption by only 12.5% while consumers spend more in total (€90m → €98.44m). The tax mostly raises revenue (€26.25m a month), which supports the industry’s claim that revenue is an “important motive”. Also, the planned tax only starts in 2030.</p>
        <p><strong>How the ban works.</strong> Removing high-sugar drinks from school canteens and vending machines reduces easy access during the school day. Placing water and zero-sugar drinks at eye level is a nudge: it changes the choice architecture without forbidding choice outside school. Teenagers often have present bias and weak self-control, so changing the default option is more effective for them than a price signal.</p>
        <p><strong>Stakeholders.</strong> Teenagers: better long-run health, though less choice. Schools and canteen operators: lower revenue from drink sales. Producers: lower sales of high-sugar products; they may reformulate (use less sugar), which is the government’s aim. Government: low cost to enforce compared with subsidies; health-care savings in the long run.</p>
        <p><strong>Limitations.</strong> Teenagers can still buy drinks in supermarkets outside school, so consumption may just move. Enforcement “around” schools is harder. Some regard a ban as too paternalistic. It doesn’t raise revenue for health education.</p>
        <p><strong>Conclusion:</strong> I recommend a ban on high-sugar drinks in and around secondary schools, because it targets the group with the highest intake and doesn’t depend on price-elastic behaviour, which my PED result shows is weak. In the long run it should be combined with the 2030 tiered tax, which gives producers an incentive to reformulate.</p>`,
      examinerNote: 'The ban is one policy; the nudges are how it is delivered in canteens. If a student develops two separate policies equally, cap the answer at 5–6 marks.',
      checklist: [
        'One clearly chosen policy, with the mechanism explained',
        'Uses part (a) results: PED = −0.5, −12.5% quantity, €26.25m revenue, consumer share €0.375',
        'Uses text data: 57 g vs 49 g, 23% from drinks, the 2030 start date, the industry quote',
        'Theory: externality (MSB &lt; MPB), demerit good, nudges / behavioural economics, asymmetric information',
        'Stakeholders, short vs long run, limitations',
        'A justified conclusion'
      ]
    }
  ]
};
