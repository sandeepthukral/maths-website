// Question paper only. The answers are in markscheme-02.js, which the page loads on request.
var PAPER = {
  title: 'Mock 2: The Dutch sugar tax',
  minutes: 90,
  stimulus: [
    {
      type: 'text',
      title: 'Text C: From a flat drinks tax to a sugar tax',
      paragraphs: [
        'The Netherlands already taxes non-alcoholic drinks through a consumption tax (<em>verbruiksbelasting</em>). In 2026 the rate is <strong>€26.13 per 100 litres</strong>, and it is the same whatever the sugar content. Mineral water and plain dairy and soy drinks are exempt.',
        'In December 2026 the Dutch government published a draft law. From <strong>1 January 2030</strong>, the drinks tax would depend on sugar content (see Table 2). A new tax would also apply to packaged foods containing more than <strong>13% sugar</strong>, charged per kilogram, from €0.98/kg (13–30% sugar) up to €2.94/kg (more than 50% sugar). The public can respond to the draft until <strong>4 February 2027</strong>.',
        'The government says the Dutch consume on average <strong>49 grams of free sugar per day</strong>, and teenagers <strong>57 grams</strong>. Sweets and confectionery make up <strong>28%</strong> of sugar consumption, and non-alcoholic drinks <strong>23%</strong>. High sugar intake is linked to obesity, tooth decay and type 2 diabetes, which raise health-care costs paid by everyone.',
        'A government minister said the tax is meant to push people towards healthier choices and encourage producers to use less sugar. Because the food tax is charged by weight, cheaper products rise most in price: supermarket own-brand <em>hagelslag</em> (chocolate sprinkles) is expected to become about <strong>71%</strong> more expensive.',
        'The Dutch soft-drinks industry association welcomed a “smart” sugar tax but argued that raising money for the government is an important motive. Germany has approved a sugar tax on drinks from 2028.'
      ],
      source: 'Sources (adapted): Dutch government draft law as reported by PwC Netherlands (18 Dec 2026), DutchReview (11 Dec 2026), NL Times, FoodBev (21 Dec 2026), Just Drinks.'
    },
    {
      type: 'table',
      title: 'Table 2: Planned Dutch drinks tax from 2030',
      headers: ['Sugar content (grams per 100 ml)', 'Tax per 100 litres'],
      rows: [
        ['0–1 g', '€14.45'],
        ['1–4 g', '€20.45'],
        ['4–7.5 g', '€30.20'],
        ['7.5–10 g', '€39.20'],
        ['more than 10 g', '€50.45'],
        ['<em>Current flat rate (all taxed drinks, 2026)</em>', '<em>€26.13</em>']
      ],
      source: 'Source: Dutch government draft law (December 2026), as reported by DutchReview.'
    },
    {
      type: 'model',
      title: 'Text D: A hypothetical market (for calculations)',
      intro: 'The market for <strong>high-sugar soft drinks (more than 10 g per 100 ml)</strong> in a hypothetical country is described by:',
      equations: ['Qd = 90 − 20P', 'Qs = −30 + 60P'],
      outro: 'where P is the price in € per litre and Q is the quantity in millions of litres per month. Assume there are no existing taxes in this market.'
    }
  ]
};

var QUESTIONS = [
  { id: 1, part: 'a', label: '(a) (i)', marks: 2, answerBox: 'lines',
    prompt: 'Define the term <em>specific (per-unit) tax</em>.' },
  { id: 2, part: 'a', label: '(a) (ii)', marks: 2, answerBox: 'lines',
    prompt: 'Using the concept of opportunity cost, explain the choice the government faces when deciding how to spend the revenue from the sugar tax.' },
  { id: 3, part: 'a', label: '(a) (iii)', marks: 2, answerBox: 'lines',
    prompt: 'Using Text D, calculate the equilibrium price and quantity before the tax.' },
  { id: 4, part: 'a', label: '(a) (iv)', marks: 1, answerBox: 'lines',
    prompt: 'Using Table 2, calculate the planned tax per <strong>litre</strong> on drinks with more than 10 g of sugar per 100 ml, correct to two decimal places.',
    hint: '100 litres → 1 litre.' },
  { id: 5, part: 'a', label: '(a) (v)', marks: 2, answerBox: 'lines',
    prompt: 'A specific tax of <strong>€0.50 per litre</strong> is now placed on producers. The new supply function is <span class="nowrap">Qs = −60 + 60P</span>. Calculate the new equilibrium price and quantity.' },
  { id: 6, part: 'a', label: '(a) (vi)', marks: 3, answerBox: 'diagram',
    prompt: 'Draw a fully labelled diagram to show the effect of the tax on this market, showing the tax incidence.' },
  { id: 7, part: 'a', label: '(a) (vii)', marks: 2, answerBox: 'lines',
    prompt: 'Calculate the share of the tax per litre paid by consumers and by producers.',
    hint: 'Compare the new price consumers pay, and the price producers keep, with the old price.' },
  { id: 8, part: 'a', label: '(a) (viii)', marks: 2, answerBox: 'lines',
    prompt: 'Calculate the government’s tax revenue per month.' },
  { id: 9, part: 'a', label: '(a) (ix)', marks: 2, answerBox: 'lines',
    prompt: 'Calculate the price elasticity of demand (PED) between the pre-tax and post-tax prices, and state what it means for the tax’s effect on consumption.' },
  { id: 10, part: 'a', label: '(a) (x)', marks: 2, answerBox: 'lines',
    prompt: 'Explain why, without government intervention, sugary drinks may be overconsumed (paragraph [3]).' },
  { id: 11, part: 'b', label: '(b)', marks: 10, answerBox: 'lines',
    prompt: 'Using information from the text/data and your knowledge of economics, recommend a policy the Dutch government could introduce to reduce sugar consumption by teenagers.' }
];
