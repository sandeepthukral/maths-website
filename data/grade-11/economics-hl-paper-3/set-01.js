// Question paper only. The answers are in markscheme-01.js, which the page loads on request.
var PAPER = {
  title: 'Mock 1: Rent controls in the Netherlands',
  minutes: 90,
  stimulus: [
    {
      type: 'text',
      title: 'Text A: A maximum rent for the middle segment',
      paragraphs: [
        'Since <strong>1 July 2024</strong>, the Netherlands has applied a legal maximum rent to a larger group of rental homes under the <em>Wet betaalbare huur</em> (Affordable Rent Act). Each home gets points for its size, quality and energy rating. Homes with <strong>144 to 186 points</strong> form the regulated “middle-rent” segment. From 1 January 2026 the rent for a home with 186 points may not exceed <strong>€1,228.07 per month</strong>. Above that, rents are unregulated (the “free sector”).',
        'The government expected rents on more than <strong>300,000 homes</strong> to fall, by about <strong>€190 per month</strong> on average. Tenants who think their rent is too high can go to the <em>Huurcommissie</em> (rent tribunal) at any time, and local governments can enforce the maximum.',
        'Many private landlords reacted by selling rather than re-letting. Investors sold around <strong>65,000</strong> homes in 2025, compared with <strong>53,275</strong> in 2024. The government states that the stock of private rental homes fell by about <strong>21,400</strong> after the law came in. Much of what was sold was bought by first-time buyers.',
        'The free sector is now very tight. In the third quarter of 2026, <strong>13,517</strong> free-sector homes came onto the rental market, 13% fewer than a year earlier, while <strong>15,102</strong> homes were let. The average free-sector rent reached <strong>€1,914 per month</strong>. Landlords usually ask for a gross income of three times the rent, so a tenant needs about <strong>€5,742 per month</strong>.',
        'Demand keeps growing. The number of one-person households is expected to rise from <strong>3.42 million in 2025 to 4.08 million in 2050</strong>. A housing expert said that “the policy has worked for first-time buyers, but renters now have less choice.” Critics argue the government should never have regulated the middle segment.'
      ],
      source: 'Sources (adapted): Rijksoverheid / Volkshuisvesting Nederland (rent limits 2026, aims of the Wbh); Tweede Kamer answers to parliamentary questions 2026; JLL Research using CBS and Kadaster data (2026); Pararius &amp; Huurwoningen.nl Rent Monitor Q3 2026; NOS (2026).'
    },
    {
      type: 'table',
      title: 'Table 1: Dutch rental market data',
      headers: ['Indicator', 'Value'],
      rows: [
        ['Maximum rent, middle segment (186 points), 2026', '€1,228.07 per month'],
        ['Upper limit, social rent (143 points), 2026', '€932.93 per month'],
        ['Maximum rent increase, middle segment, 2026', '6.1%'],
        ['Homes sold by investors, 2024', '53,275'],
        ['Homes sold by investors, 2025', 'about 65,000'],
        ['Free-sector homes newly available, Q3 2026', '13,517'],
        ['Free-sector homes let, Q3 2026', '15,102'],
        ['Average free-sector rent, Q3 2026', '€1,914 per month']
      ],
      source: 'Sources: Rijksoverheid (2025/2026); JLL Research using Kadaster data (2026); Pararius Rent Monitor Q3 2026.'
    },
    {
      type: 'model',
      title: 'Text B: A hypothetical city (for calculations)',
      intro: 'The mid-rent housing market in a <strong>hypothetical</strong> Dutch city is described by:',
      equations: ['Qd = 6000 − 3P', 'Qs = −1500 + 2P'],
      outro: 'where P is the monthly rent (€) and Q is the number of homes rented. To keep the numbers simple, assume the city sets a <strong>maximum rent of €1,200 per month</strong>.'
    }
  ]
};

var QUESTIONS = [
  { id: 1, part: 'a', label: '(a) (i)', marks: 2, answerBox: 'lines',
    prompt: 'Define the term <em>price ceiling</em> (maximum price) (paragraph [1]).' },
  { id: 2, part: 'a', label: '(a) (ii)', marks: 2, answerBox: 'lines',
    prompt: 'Using an example from Text A, distinguish between a positive statement and a normative statement.',
    hint: 'One can be tested with data; the other is an opinion about what should happen.' },
  { id: 3, part: 'a', label: '(a) (iii)', marks: 2, answerBox: 'lines',
    prompt: 'Using Text B, calculate the equilibrium monthly rent and the equilibrium quantity of homes.',
    hint: 'Set Qd = Qs.' },
  { id: 4, part: 'a', label: '(a) (iv)', marks: 2, answerBox: 'lines',
    prompt: 'Calculate the quantity demanded, the quantity supplied and the size of the shortage at the maximum rent of €1,200.' },
  { id: 5, part: 'a', label: '(a) (v)', marks: 3, answerBox: 'diagram',
    prompt: 'Using your answers to (a)(iii) and (a)(iv), draw a fully labelled diagram to show the effect of the maximum rent on this market.' },
  { id: 6, part: 'a', label: '(a) (vi)', marks: 2, answerBox: 'lines',
    prompt: 'Calculate the change in landlords’ total monthly rental revenue after the maximum rent is introduced.',
    hint: 'Revenue = rent × number of homes actually rented.' },
  { id: 7, part: 'a', label: '(a) (vii)', marks: 2, answerBox: 'lines',
    prompt: 'Using your answers to (a)(iii) and (a)(iv), calculate the price elasticity of supply (PES) between the equilibrium rent and the maximum rent.' },
  { id: 8, part: 'a', label: '(a) (viii)', marks: 2, answerBox: 'lines',
    prompt: 'Using Table 1, calculate the percentage change in the number of homes sold by investors between 2024 and 2025.' },
  { id: 9, part: 'a', label: '(a) (ix)', marks: 3, answerBox: 'lines',
    prompt: 'Explain how asymmetric information between landlords and tenants could reduce the effectiveness of the maximum rent (paragraphs [1] and [2]).' },
  { id: 10, part: 'b', label: '(b)', marks: 10, answerBox: 'lines',
    prompt: 'Using information from the text/data and your knowledge of economics, recommend a policy the Dutch government could introduce to increase the supply of affordable rental homes.' }
];
