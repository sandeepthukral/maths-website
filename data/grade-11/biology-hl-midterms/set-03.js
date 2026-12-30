var PAPER = {
  title: "Mock midterm 3 — 33 multiple choice, open response and data analysis (63 marks)",
  minutes: 90
};

var QUESTIONS = [
  {
    id: 1,
    type: "mcq",
    part: "1A",
    category: "Statistics",
    marks: 1,
    question: "The mean height of a group of seedlings is 26 mm and the standard deviation is 3 mm. A graph shows the mean with error bars of ±1 standard deviation. Which heights do the error bars cover?",
    options: [
      "17 mm to 23 mm",
      "20 mm to 32 mm",
      "23 mm to 29 mm",
      "26 mm to 29 mm"
    ],
    correct: 2,
    answer: "The bar goes one standard deviation below the mean and one above it: 26 − 3 = 23 and 26 + 3 = 29. If the heights are normally distributed, about 68% of the seedlings lie in this range. The range 20–32 mm is ±2 standard deviations (about 95%). A range such as 17–23 mm cannot be right, because the <strong>mean must be in the middle</strong> of the bar. Error bars can also show the standard error, so always check what the graph says."
  },
  {
    id: 2,
    type: "mcq",
    part: "1A",
    category: "Statistics",
    marks: 1,
    question: "A student uses a <em>t</em>-test to compare the mean leaf area (μ) of plants grown in the sun and in the shade. Which row shows the null hypothesis (H₀) and the alternative hypothesis (H₁)?",
    options: [
      "H₀: μ sun < μ shade | H₁: μ sun > μ shade",
      "H₀: μ sun > μ shade | H₁: μ sun = μ shade",
      "H₀: μ sun ≠ μ shade | H₁: μ sun = μ shade",
      "H₀: μ sun = μ shade | H₁: μ sun ≠ μ shade"
    ],
    correct: 3,
    answer: "The null hypothesis always states that there is <strong>no</strong> difference between the population means (μ), so H₀ has the equals sign. The alternative hypothesis states that the means are different. If <em>p</em> is less than 0.05, H₀ is rejected."
  },
  {
    id: 3,
    type: "mcq",
    part: "1A",
    category: "Statistics",
    marks: 1,
    question: "The numbers of eggs in nine nests were 3, 4, 4, 5, 5, 5, 6, 6 and 24. Which pair of measures best describes a typical nest and the spread of these data?",
    options: [
      "Median and interquartile range",
      "Mode and range",
      "Mean and range",
      "Mean and standard deviation"
    ],
    correct: 0,
    answer: "The value 24 is an <strong>outlier</strong>. It pulls the mean up to 62 ÷ 9 = 6.9, which is more than in eight of the nine nests. It also makes the range (21) and the standard deviation large. The median (5) and the interquartile range depend on the middle of the data, so an extreme value hardly affects them. The mode is also 5, but the range beside it is distorted."
  },
  {
    id: 4,
    type: "mcq",
    part: "1A",
    category: "A3.1 Diversity of organisms",
    marks: 1,
    question: "A horse has 64 chromosomes in each body cell and a donkey has 62. They can produce a mule. Which row is correct for the mule?",
    options: [
      "126 chromosomes, usually infertile",
      "63 chromosomes, usually fertile",
      "64 chromosomes, usually fertile",
      "63 chromosomes, usually infertile"
    ],
    correct: 3,
    answer: "Gametes have half the number of chromosomes: 32 from the horse and 31 from the donkey, so the mule has 32 + 31 = <strong>63</strong>. An odd number cannot form complete pairs in meiosis, so the mule is nearly always infertile. This is why horses and donkeys are regarded as separate species. Adding 64 + 62 = 126 forgets that gametes are haploid."
  },
  {
    id: 5,
    type: "mcq",
    part: "1A",
    category: "A3.1 Diversity of organisms",
    marks: 1,
    question: "Use the key to identify an animal that has six legs and two pairs of transparent wings.<table><tr><td>1. Wings present</td><td>go to 2</td></tr><tr><td>&nbsp;&nbsp;&nbsp;&nbsp;Wings absent</td><td>go to 3</td></tr><tr><td>2. One pair of wings</td><td>species P</td></tr><tr><td>&nbsp;&nbsp;&nbsp;&nbsp;Two pairs of wings</td><td>go to 4</td></tr><tr><td>3. Six legs</td><td>species Q</td></tr><tr><td>&nbsp;&nbsp;&nbsp;&nbsp;Eight legs</td><td>species R</td></tr><tr><td>4. Wings covered in coloured scales</td><td>species S</td></tr><tr><td>&nbsp;&nbsp;&nbsp;&nbsp;Wings transparent</td><td>species T</td></tr></table>",
    options: [
      "Species P",
      "Species Q",
      "Species S",
      "Species T"
    ],
    correct: 3,
    answer: "This is a <strong>dichotomous key</strong>: each step gives two choices. Wings are present, so go to 2. There are two pairs, so go to 4. The wings are transparent, so it is <strong>species T</strong>. Species Q also has six legs, but step 3 is reached only by animals without wings. Always start at step 1 and follow the numbers."
  },
  {
    id: 6,
    type: "mcq",
    part: "1A",
    category: "A3.1 Diversity of organisms",
    marks: 1,
    question: "Two populations of a bird have been separated on different islands for thousands of years. Why can it be difficult to decide whether they are now two species?",
    options: [
      "Their chromosome numbers must be equal, because they had a common ancestor",
      "Species that live on islands cannot be given binomial names",
      "Speciation is gradual, so there is no exact moment when one species becomes two",
      "Populations on different islands cannot mutate independently"
    ],
    correct: 2,
    answer: "Populations that do not interbreed slowly become more different by natural selection and random change. Any line drawn between “one species” and “two species” is partly <strong>arbitrary</strong>. Being on separate islands also makes it hard to test whether they would interbreed in nature. Chromosome numbers can change over time, and separated populations do mutate independently, which is part of the reason that they diverge."
  },
  {
    id: 7,
    type: "mcq",
    part: "1A",
    category: "A3.2 Classification and cladistics",
    marks: 1,
    question: "The number of amino acid differences in one protein was: E and F, 2; E and G, 9; F and G, 9; E and H, 15; F and H, 15; G and H, 15. Which grouping shows the relationships? (The innermost brackets show the closest relatives.)",
    options: [
      "((E, F), (G, H))",
      "(((G, H), F), E)",
      "(((E, F), G), H)",
      "(((E, G), F), H)"
    ],
    correct: 2,
    answer: "The fewer the differences, the more recent the common ancestor. E and F (2 differences) are the closest pair. G is next, with 9 differences from both. H is the most distant, with 15 differences from all the others. In ((E, F), (G, H)), G and H would be closest relatives, but they differ by 15, which is more than G differs from E or F."
  },
  {
    id: 8,
    type: "mcq",
    part: "1A",
    category: "A3.2 Classification and cladistics",
    marks: 1,
    question: "The cladogram shows six species. Which of these groups, together with their most recent common ancestor, forms a clade?",
    diagram: "data/grade-11/biology-hl-midterms/img/set-03-clad3.svg",
    diagramAlt: "Cladogram of species 1 to 6. 1 and 2 join first, then 3 joins them. 4 and 5 join each other, and then meet the branch of 1, 2 and 3. Species 6 branches off at the root.",
    options: [
      "2 and 3",
      "1, 2 and 3",
      "1, 2, 3 and 4",
      "3 and 4"
    ],
    correct: 1,
    answer: "A clade must contain a common ancestor and <strong>all</strong> of its descendants. Species 1, 2 and 3 are all the descendants of one node. The common ancestor of 2 and 3 is also an ancestor of 1, so leaving out 1 is wrong. The common ancestor of 3 and 4 is also the ancestor of 1, 2 and 5. The group 1, 2, 3 and 4 leaves out 5. <strong>Tip:</strong> imagine cutting one branch. Everything that falls off is a clade."
  },
  {
    id: 9,
    type: "mcq",
    part: "1A",
    category: "A3.2 Classification and cladistics",
    marks: 1,
    question: "What is a problem with the traditional hierarchy of taxa (kingdom, phylum, class, order, family, genus, species)?",
    options: [
      "It can be used only for organisms that reproduce asexually",
      "The boundaries between the ranks are arbitrary",
      "Each species can belong to several genera at the same time",
      "It cannot include organisms that are extinct"
    ],
    correct: 1,
    answer: "Evolution produces a continuous pattern of branching, but the hierarchy has a fixed number of ranks. Deciding whether a group is, for example, a family or an order is a matter of opinion. Unranked <strong>clades</strong> avoid this problem. In the hierarchy each species belongs to exactly one genus, and extinct organisms can be included."
  },
  {
    id: 10,
    type: "mcq",
    part: "1A",
    category: "A1.1 Water",
    marks: 1,
    question: "Which of these substances dissolve easily in water?<br>I. Glucose<br>II. Oestradiol (a steroid)<br>III. Sodium ions",
    options: [
      "I only",
      "I and III only",
      "II and III only",
      "I, II and III"
    ],
    correct: 1,
    answer: "Water is a polar solvent, so it dissolves <strong>polar</strong> molecules and <strong>ions</strong>. Glucose has many polar –OH groups, and water molecules surround charged sodium ions. Steroids are mostly hydrocarbon and hydrophobic, so they are only sparingly soluble in water. They can pass through the phospholipid bilayer instead."
  },
  {
    id: 11,
    type: "mcq",
    part: "1A",
    category: "A1.1 Water",
    marks: 1,
    question: "The temperature of a large lake changes less between day and night than the temperature of the air above it. Which property of water explains this?",
    options: [
      "High thermal conductivity",
      "High specific heat capacity",
      "High surface tension",
      "High viscosity and density"
    ],
    correct: 1,
    answer: "Specific heat capacity is the energy needed to raise the temperature of 1 kg of a substance by 1 °C. It is high in water because many <strong>hydrogen bonds</strong> must be broken for the molecules to move faster. Thermal conductivity is about how fast heat passes through water, not how much its temperature changes. Water therefore warms and cools slowly, which gives aquatic organisms a stable habitat."
  },
  {
    id: 12,
    type: "mcq",
    part: "1A",
    category: "A1.1 Water",
    marks: 1,
    question: "The black-throated loon is a diving bird. Its bones are more solid than those of most birds. What is the advantage of this?",
    options: [
      "It increases the thermal conductivity of the bird’s feathers",
      "It reduces the viscosity of the water around the bird",
      "It increases buoyancy, so the bird can float more easily",
      "It reduces buoyancy, so the bird can dive more easily"
    ],
    correct: 3,
    answer: "Buoyancy is the upward force of water on the body. Most birds have light, air-filled bones, which help flight but make it hard to stay under water. Heavier, solid bones make the loon <strong>denser</strong> and reduce this effect. An animal’s bones cannot change the viscosity of water. Higher thermal conductivity would increase heat loss, which is a disadvantage."
  },
  {
    id: 13,
    type: "mcq",
    part: "1A",
    category: "B1.1 Carbohydrates and lipids",
    marks: 1,
    question: "One glycerol molecule reacts with fatty acids to form one triglyceride. What is formed at the same time?",
    options: [
      "Three ester bonds and three water molecules",
      "Two ester bonds and two water molecules",
      "Three ester bonds and one water molecule",
      "Three glycosidic bonds and three water molecules"
    ],
    correct: 0,
    answer: "Glycerol has three –OH groups. Each reacts with the –COOH group of a fatty acid in a condensation reaction. That gives one <strong>ester bond</strong> and one water molecule each time: three of each in total. Glycosidic bonds join sugars. Two ester bonds to fatty acids are found in a phospholipid, where phosphate takes the third position."
  },
  {
    id: 14,
    type: "mcq",
    part: "1A",
    category: "B1.1 Carbohydrates and lipids",
    marks: 1,
    question: "Red blood cells have ABO antigens on their surface. What type of molecule are these antigens part of, and what is their role?",
    options: [
      "Steroids, used to transport oxygen",
      "Phospholipids, used in cell–cell recognition",
      "Glycoproteins, used in cell–cell recognition",
      "Glycoproteins, used to store energy"
    ],
    correct: 2,
    answer: "A <strong>glycoprotein</strong> is a protein with a short carbohydrate chain attached. The chain sticks out from the cell surface, and other cells can recognise it. The A, B and O antigens differ in this carbohydrate. If blood of the wrong type is given, the immune system recognises the antigens as foreign. Oxygen is carried by haemoglobin inside the cell."
  },
  {
    id: 15,
    type: "mcq",
    part: "1A",
    category: "B1.1 Carbohydrates and lipids",
    marks: 1,
    question: "Which statement about <em>trans</em> fatty acids is correct?",
    options: [
      "They are unsaturated and have bent chains, so they lower the risk of heart disease",
      "They are saturated and have bent chains, so they are liquid at room temperature",
      "They are unsaturated but have straight chains, and eating a lot raises the risk of heart disease",
      "They are saturated and have straight chains, and they are essential in the diet"
    ],
    correct: 2,
    answer: "<em>Trans</em> fatty acids <strong>do</strong> have a double bond, so they are unsaturated. The hydrogen atoms are on opposite sides of the double bond, so the chain stays nearly straight and packs closely, like a saturated fatty acid. That is why <em>trans</em> fats are usually solid at room temperature. High intake is linked to more LDL cholesterol in the blood and to coronary heart disease. Bent chains are found in <em>cis</em> fatty acids."
  },
  {
    id: 16,
    type: "mcq",
    part: "1A",
    category: "B1.2 Proteins",
    marks: 1,
    question: "How many different tripeptides (three amino acids long) can be made using the 20 amino acids of the genetic code?",
    options: [
      "60",
      "400",
      "6840",
      "8000"
    ],
    correct: 3,
    answer: "There are 20 choices for each of the three positions: 20 × 20 × 20 = 20³ = <strong>8000</strong>. The value 60 comes from adding instead of multiplying, 400 is the number of dipeptides, and 6840 (20 × 19 × 18) would be right only if no amino acid could be used twice. This shows why the variety of proteins is almost unlimited."
  },
  {
    id: 17,
    type: "mcq",
    part: "1A",
    category: "B1.2 Proteins",
    marks: 1,
    question: "The diagram shows a dipeptide. Which label points to the peptide bond?",
    diagram: "data/grade-11/biology-hl-midterms/img/set-03-dipeptide.svg",
    diagramAlt: "Structural diagram of a dipeptide with four bonds labelled W, X, Y and Z",
    options: [
      "W",
      "X",
      "Y",
      "Z"
    ],
    correct: 1,
    answer: "The peptide bond is the C–N bond between the C=O group of the first amino acid and the N–H group of the second. That is label <strong>X</strong>. W is the bond between the amine group and the alpha carbon <strong>inside</strong> the first amino acid. Y is the bond from an alpha carbon to its R-group. Z is the bond from an alpha carbon to the carboxyl group at the end."
  },
  {
    id: 18,
    type: "mcq",
    part: "1A",
    category: "B1.2 Proteins",
    marks: 1,
    question: "A soluble globular enzyme contains several amino acids with hydrocarbon R-groups. Where are most of these amino acids found?",
    options: [
      "Attached to the enzyme by hydrogen bonds",
      "On the outer surface, in contact with water",
      "Only at the two ends of the polypeptide",
      "In the centre of the molecule, away from water"
    ],
    correct: 3,
    answer: "Hydrocarbon R-groups are non-polar and <strong>hydrophobic</strong>. When the protein folds in water they cluster in the centre, and the hydrophilic R-groups face outwards, which keeps the enzyme soluble. In a membrane protein it can be the opposite: hydrophobic R-groups are on the surface that touches the fatty acid tails. All amino acids in the chain are joined by peptide bonds."
  },
  {
    id: 19,
    type: "mcq",
    part: "1A",
    category: "A1.2 Nucleic acids",
    marks: 1,
    question: "The diagram shows a DNA nucleotide at the growing end of a strand. At which position is the next nucleotide added?",
    diagram: "data/grade-11/biology-hl-midterms/img/set-03-nucleotide.svg",
    diagramAlt: "Diagram of a nucleotide. A pentagon-shaped sugar has a base attached at W, an H at X, an OH at Y, and a carbon Z that is attached to a phosphate group.",
    options: [
      "W",
      "X",
      "Y",
      "Z"
    ],
    correct: 2,
    answer: "Y is carbon <strong>3′</strong>, which has the free –OH group. The phosphate of the next nucleotide bonds here, so strands grow in the 5′ to 3′ direction. W is carbon 1′, which holds the base. X is carbon 2′, which has –H in deoxyribose and –OH in ribose. Z is carbon 5′, which already holds this nucleotide’s own phosphate."
  },
  {
    id: 20,
    type: "mcq",
    part: "1A",
    category: "A1.2 Nucleic acids",
    marks: 1,
    question: "The genetic code is the same, with only small exceptions, in all known organisms. What is this evidence for?",
    options: [
      "All life shares a common ancestor",
      "The genetic code is degenerate",
      "All organisms have the same number of genes",
      "Mutations do not occur in ribosomes"
    ],
    correct: 0,
    answer: "There is no obvious chemical reason why a certain codon must mean a certain amino acid. The best explanation for a shared, <strong>universal</strong> code is that it was inherited from one common ancestor. Degeneracy (several codons for one amino acid) is a different feature of the code. The number of genes differs widely between organisms."
  },
  {
    id: 21,
    type: "mcq",
    part: "1A",
    category: "A1.2 Nucleic acids",
    marks: 1,
    question: "An early hypothesis said that DNA is a repeating sequence of the same four bases. Chargaff found that human DNA has about 31% adenine, 31% thymine, 19% guanine and 19% cytosine. Why did data like these falsify the hypothesis?",
    options: [
      "The four bases are not present in equal amounts",
      "The amount of adenine is equal to the amount of thymine",
      "The four percentages add up to 100%",
      "The bases in DNA are not the same as those in RNA"
    ],
    correct: 0,
    answer: "This was the <strong>tetranucleotide hypothesis</strong>. If the same four bases were repeated again and again, each would make up 25%. Values of 31% and 19% show that this is false. A = T and G = C is true, and it later supported base pairing, but it would also be true with 25% of each, so it does not falsify the hypothesis. One clear result can falsify a hypothesis, but no number of results can prove it for certain."
  },
  {
    id: 22,
    type: "mcq",
    part: "1A",
    category: "D1.1 DNA replication",
    marks: 1,
    question: "Why do DNA fragments move through the gel in electrophoresis?",
    options: [
      "They are negatively charged, so they move towards the positive electrode",
      "They are moved by DNA polymerase along the gel",
      "They are pulled down by gravity, and the heaviest move fastest",
      "They are positively charged, so they move towards the negative electrode"
    ],
    correct: 0,
    answer: "The phosphate groups give DNA a <strong>negative</strong> charge. In an electric field the fragments move to the positive electrode. The gel acts as a sieve, so <strong>smaller</strong> fragments move further in the same time. This separates the fragments by length."
  },
  {
    id: 23,
    type: "mcq",
    part: "1A",
    category: "D1.1 DNA replication",
    marks: 1,
    question: "A drug blocks DNA ligase in dividing bacteria. What would build up in the cells?",
    options: [
      "Leading strands with no DNA nucleotides",
      "RNA primers with no DNA attached",
      "Short lengths of new DNA that are not joined together",
      "Double helices that have not been separated by helicase"
    ],
    correct: 2,
    answer: "DNA ligase joins the <strong>Okazaki fragments</strong> of the lagging strand by sealing the gaps in the sugar–phosphate backbone. Without it the fragments are made but stay separate. Separating the helix is done by helicase, adding primers by primase, and adding nucleotides by DNA polymerase III. None of these is blocked."
  },
  {
    id: 24,
    type: "mcq",
    part: "1A",
    category: "D1.1 DNA replication",
    marks: 1,
    question: "Part of a template strand of DNA is 3′–ATGCC–5′. Which new strand is made during replication?",
    options: [
      "5′–TACGG–3′",
      "3′–TACGG–5′",
      "5′–GGCAT–3′ made in the 3′ to 5′ direction",
      "5′–UACGG–3′"
    ],
    correct: 0,
    answer: "The new strand is complementary (A–T, G–C) and <strong>antiparallel</strong>: opposite the 3′ end of the template is the 5′ end of the new strand. DNA polymerase III builds it in the 5′ to 3′ direction, giving 5′–TACGG–3′. The strand labelled 3′–TACGG–5′ would be parallel to the template. Uracil is found in RNA, not DNA. DNA is never made in the 3′ to 5′ direction."
  },
  {
    id: 25,
    type: "mcq",
    part: "1A",
    category: "D1.2 Protein synthesis",
    marks: 1,
    question: "The diagram shows a ribosome during elongation. Which row describes what happens at sites 1 and 3?",
    diagram: "data/grade-11/biology-hl-midterms/img/set-03-ribosome.svg",
    diagramAlt: "Ribosome on an mRNA drawn from 5 prime at the left to 3 prime at the right. The large subunit has three sites numbered 1, 2 and 3 from left to right. The growing polypeptide is attached at site 2.",
    options: [
      "Site 1: tRNA without an amino acid leaves | Site 3: tRNA with an amino acid arrives",
      "Site 1: the start codon is recognised | Site 3: the polypeptide is released",
      "Site 1: the mRNA is transcribed | Site 3: the peptide bond is broken",
      "Site 1: tRNA with an amino acid arrives | Site 3: tRNA without an amino acid leaves"
    ],
    correct: 0,
    answer: "The ribosome moves along the mRNA towards the <strong>3′</strong> end, so new tRNAs arrive on that side. Site 3 is the <strong>A</strong> site, where a tRNA brings the next amino acid. Site 2 is the <strong>P</strong> site, which holds the growing polypeptide. Site 1 is the <strong>E</strong> (exit) site, where the empty tRNA leaves. Each tRNA passes through A, then P, then E."
  },
  {
    id: 26,
    type: "mcq",
    part: "1A",
    category: "D1.2 Protein synthesis",
    marks: 1,
    question: "Which of these are non-coding regions of DNA, meaning that they do not code for polypeptides?<br>I. Telomeres<br>II. Introns<br>III. Genes for tRNA",
    options: [
      "II only",
      "I and II only",
      "I and III only",
      "I, II and III"
    ],
    correct: 3,
    answer: "All three are non-coding in this sense. <strong>Telomeres</strong> protect the ends of chromosomes. <strong>Introns</strong> are transcribed but removed before translation. <strong>Genes for tRNA</strong> (and rRNA) are transcribed, but the RNA itself is the final product and is never translated. Promoters are another example."
  },
  {
    id: 27,
    type: "mcq",
    part: "1A",
    category: "D1.2 Protein synthesis",
    marks: 1,
    question: "What is the role of proteasomes in cells?",
    options: [
      "They break down proteins that are damaged or not needed",
      "They join amino acids together to form new proteins",
      "They carry proteins from the ribosome to the cell membrane",
      "They remove introns from pre-mRNA"
    ],
    correct: 0,
    answer: "Proteins do not last for ever. Proteasomes break down proteins that are damaged or no longer needed, and the <strong>amino acids are recycled</strong> to make new proteins. This helps to keep the proteome working properly. Ribosomes join amino acids, and spliceosomes remove introns."
  },
  {
    id: 28,
    type: "mcq",
    part: "1A",
    category: "D1.3 Mutation and gene editing",
    marks: 1,
    question: "The normal mRNA sequence is 5′–AUG CCU GAG AAG–3′. After a mutation it is 5′–AUG CCG AGA AG–3′. What type of mutation has occurred?",
    options: [
      "Insertion of one base",
      "Deletion of one codon",
      "Substitution of one base",
      "Deletion of one base"
    ],
    correct: 3,
    answer: "Write the sequences without gaps: AUGCCUGAGAAG has 12 bases and AUGCCGAGAAG has 11. The <strong>U</strong> after AUGCC is missing. All the codons after that point are read differently, so this is a frameshift. A substitution would keep 12 bases, an insertion would give 13, and losing a codon would leave 9."
  },
  {
    id: 29,
    type: "mcq",
    part: "1A",
    category: "D1.3 Mutation and gene editing",
    marks: 1,
    question: "Some DNA sequences are almost identical in a very wide range of species. What is one hypothesis for these highly conserved sequences?",
    options: [
      "They are copied without DNA polymerase, so errors cannot occur",
      "They have essential functions, so most changes are removed by natural selection",
      "They are found only in species that evolved recently",
      "They mutate faster than other sequences, so changes are cancelled out"
    ],
    correct: 1,
    answer: "If a sequence is essential, for example for making ribosomes, most mutations in it are harmful and are eliminated by <strong>natural selection</strong>. A second hypothesis is that these sequences have a <strong>slower</strong> mutation rate. All DNA is replicated by DNA polymerase. Being shared by very different species suggests that the sequences are very old, not recent."
  },
  {
    id: 30,
    type: "mcq",
    part: "1A",
    category: "D1.3 Mutation and gene editing",
    marks: 1,
    question: "Three bases are inserted between two codons in the middle of a coding sequence. They do not form a stop codon. What is the effect on the polypeptide?",
    options: [
      "One amino acid is added, and the rest are unchanged",
      "There is no effect, because the genetic code is degenerate",
      "Every amino acid after the insertion is changed",
      "The polypeptide ends at the insertion"
    ],
    correct: 0,
    answer: "Codons are read in groups of three. Inserting exactly three bases between two codons adds <strong>one new codon</strong>, and the reading frame after it stays the same. Inserting one or two bases would cause a frameshift, changing every amino acid after that point. The polypeptide may still work badly if the extra amino acid affects its shape."
  },
  {
    id: 31,
    type: "mcq",
    part: "1A",
    category: "D2.2 Gene expression",
    marks: 1,
    question: "The mRNA of gene P lasts for 20 hours in a cell and the mRNA of gene Q lasts for 20 minutes. Both genes are transcribed at the same rate. What is the most likely result?",
    options: [
      "No protein is made from gene Q, because its mRNA has no start codon",
      "More protein is made from gene P, because its mRNA is translated for longer",
      "The same amount of each protein is made, because transcription is equal",
      "More protein is made from gene Q, because its mRNA is used faster"
    ],
    correct: 1,
    answer: "Gene expression can be controlled <strong>after</strong> transcription by the breakdown of mRNA. Each mRNA can be translated many times until nucleases break it down. An mRNA that lasts longer gives more protein. Equal transcription does not mean equal amounts of protein. Nothing in the question suggests that the start codon is missing."
  },
  {
    id: 32,
    type: "mcq",
    part: "1A",
    category: "D2.2 Gene expression",
    marks: 1,
    question: "Patterns of DNA methylation are very similar in 3-year-old identical (monozygotic) twins, but differ more in 50-year-old identical twins. What does this suggest?",
    options: [
      "Epigenetic tags are fixed at birth",
      "Environment and lifestyle affect epigenetic tags over a lifetime",
      "Methylation changes the base sequence of the twins’ genes",
      "The twins did not develop from the same zygote"
    ],
    correct: 1,
    answer: "Monozygotic twins come from one zygote, so they start with the same genome. Differences that build up with age are therefore mostly due to different <strong>environments</strong>, such as diet, smoking or pollution, together with random changes. This is why these twins are useful in research. Methylation does not change the base sequence. If tags were fixed at birth, the older twins would still match."
  },
  {
    id: 33,
    type: "mcq",
    part: "1A",
    category: "D2.2 Gene expression",
    marks: 1,
    question: "A researcher wants to find out which genes are being expressed in leaf cells at one moment. What should be analysed?",
    options: [
      "The length of the telomeres in the cells",
      "The complete DNA sequence of the cells",
      "The mRNA molecules in the cells",
      "The number of chromosomes in the cells"
    ],
    correct: 2,
    answer: "A gene that is being expressed is transcribed, so its mRNA is present. All of the RNA in a cell is its <strong>transcriptome</strong>, and it changes with the type of cell and the conditions. The complete DNA sequence is the genome. It shows which genes the plant <strong>has</strong>, and it is the same in leaf and root cells. Chromosome number and telomere length do not show which genes are active."
  },
  {
    id: 34,
    type: "structured",
    part: "1B",
    category: "D1.3 Mutation and gene editing",
    marks: 3,
    parts: [
      {
        label: "a",
        marks: 3,
        text: "Outline how CRISPR–Cas9 can be used to edit a gene.",
        answer: "<p>Any three of:</p><ul><li>a guide RNA is made with a sequence complementary to the target DNA <b>[1]</b></li><li>the guide RNA attaches to the Cas9 enzyme and leads it to the target sequence <b>[1]</b></li><li>Cas9 cuts both strands of the DNA <b>[1]</b></li><li>the cell repairs the cut, and the gene can be knocked out, or a new sequence can be inserted if a DNA template is supplied <b>[1]</b></li></ul>"
      }
    ]
  },
  {
    id: 35,
    type: "structured",
    part: "1B",
    category: "A1.2 Nucleic acids",
    marks: 3,
    parts: [
      {
        label: "a",
        marks: 3,
        text: "Draw a labelled diagram of a short section of DNA with two base pairs. Use circles, pentagons and rectangles for the parts of each nucleotide.",
        answerDiagram: "data/grade-11/biology-hl-midterms/img/set-03-dna.svg",
        answerDiagramAlt: "Diagram of two DNA strands with circles for phosphate, pentagons for deoxyribose and rectangles for the bases. One A–T pair and one G–C pair are joined by dashed lines, and the strands run in opposite directions",
        answer: "<p>Any three of:</p><ul><li>nucleotides drawn with phosphate (circle), deoxyribose (pentagon) and base (rectangle) correctly attached and labelled <b>[1]</b></li><li>backbone: the phosphate of one nucleotide joined to the sugar of the next by a covalent bond, on both strands <b>[1]</b></li><li>complementary base pairs, A with T and G with C, joined by hydrogen bonds <b>[1]</b></li><li>antiparallel strands, shown by the 5′ and 3′ ends or by the sugars being drawn upside down on one strand <b>[1]</b></li></ul><p>You do not need to draw the helix or remember the number of hydrogen bonds in each pair.</p>"
      }
    ]
  },
  {
    id: 36,
    type: "structured",
    part: "1B",
    category: "B1.1 Carbohydrates and lipids",
    marks: 3,
    parts: [
      {
        label: "a",
        marks: 3,
        text: "Explain why phospholipids form a bilayer in water.",
        answer: "<ul><li>phospholipids are amphipathic: part of the molecule is hydrophilic and part is hydrophobic <b>[1]</b></li><li>the hydrophilic phosphate heads are attracted to water, so they face the water on both sides <b>[1]</b></li><li>the hydrophobic fatty acid tails are not attracted to water, so they face each other in the middle <b>[1]</b></li></ul>"
      }
    ]
  },
  {
    id: 37,
    type: "structured",
    part: "1B",
    category: "A3.1 Diversity of organisms",
    marks: 2,
    parts: [
      {
        label: "a",
        marks: 2,
        text: "Outline two limitations of the biological species concept.",
        answer: "<p>Any two of:</p><ul><li>it cannot be applied to organisms that reproduce only asexually, such as many bacteria <b>[1]</b></li><li>it cannot be tested for fossils / extinct species <b>[1]</b></li><li>some different species can interbreed and have fertile hybrids <b>[1]</b></li><li>horizontal gene transfer moves genes between bacterial species <b>[1]</b></li><li>separated populations diverge gradually, so it is hard to decide when they have become different species <b>[1]</b></li></ul>"
      }
    ]
  },
  {
    id: 38,
    type: "structured",
    part: "1B",
    category: "Statistics",
    marks: 2,
    parts: [
      {
        label: "a",
        marks: 2,
        text: "The heights of a group of seedlings have a lower quartile (Q1) of 14 mm and an upper quartile (Q3) of 22 mm. The tallest seedling is 36 mm. Determine whether this seedling is an outlier. Show your working.",
        answer: "<ul><li>IQR = 22 − 14 = 8 mm, so the upper limit is Q3 + 1.5 × IQR = 22 + 12 = 34 mm <b>[1]</b></li><li>36 mm is above 34 mm, so it is an outlier <b>[1]</b></li></ul>"
      }
    ]
  },
  {
    id: 39,
    type: "structured",
    part: "1B",
    category: "D2.2 Gene expression",
    marks: 2,
    parts: [
      {
        label: "a",
        marks: 1,
        text: "State one factor in the environment that can change the methylation of DNA in human cells.",
        answer: "<ul><li>air pollution <b>[1]</b> (accept other correct factors, such as smoking or diet)</li></ul>"
      },
      {
        label: "b",
        marks: 1,
        text: "Outline the effect of methylation in the promoter on the expression of a gene.",
        answer: "<ul><li>transcription is repressed, so less mRNA (and less of the protein) is made <b>[1]</b></li></ul>"
      }
    ]
  },
  {
    id: 40,
    type: "structured",
    part: "2",
    category: "Data analysis",
    marks: 15,
    question: "<p>The membranes of fish contain phospholipids with saturated and unsaturated fatty acids. The scatter graph shows the percentage of the fatty acids that are unsaturated in the muscle membranes of eight species of fish. Each species lives in water with a different mean temperature.</p>",
    diagram: "data/grade-11/biology-hl-midterms/img/set-03-data3.svg",
    diagramAlt: "Scatter graph of percentage of unsaturated fatty acids against mean water temperature in degrees Celsius for eight fish species, with a straight line of best fit that slopes downwards",
    note: "The data in this question were invented for practice.",
    parts: [
      {
        label: "a",
        marks: 1,
        text: "Describe the relationship shown by the graph.",
        answer: "<ul><li>the higher the water temperature, the lower the percentage of unsaturated fatty acids / there is a (strong) negative correlation <b>[1]</b></li></ul>"
      },
      {
        label: "b",
        marks: 1,
        text: "Estimate the percentage of unsaturated fatty acids in a species that lives at a mean temperature of 15 °C.",
        answer: "<ul><li>about 60% <b>[1]</b> (accept 58–61%, read from the line of best fit)</li></ul>"
      },
      {
        label: "c",
        marks: 2,
        text: "Explain whether the graph proves that low temperature causes fish to have more unsaturated fatty acids.",
        answer: "<ul><li>no: the graph shows a correlation, and a correlation does not prove causation <b>[1]</b></li><li>another factor could be responsible, for example the species also differ in diet or in their genes; a controlled experiment is needed <b>[1]</b></li></ul>"
      },
      {
        label: "d",
        marks: 3,
        text: "Explain the advantage of a high percentage of unsaturated fatty acids to fish that live in cold water.",
        answer: "<p>Any three of:</p><ul><li>unsaturated (<em>cis</em>) fatty acids have a kink / bend at the double bond <b>[1]</b></li><li>so the phospholipid tails cannot pack closely together <b>[1]</b></li><li>this lowers the melting point of the membrane <b>[1]</b></li><li>so the membrane stays fluid / flexible and does not become solid at low temperature <b>[1]</b></li><li>and it can still work, for example in transport through the membrane <b>[1]</b></li></ul>"
      },
      {
        label: "e",
        marks: 2,
        text: "<p>In an experiment, one species of fish was moved from water at 25 °C to water at 10 °C. The table shows the amount of mRNA for an enzyme called desaturase, which forms double bonds in fatty acids, and the percentage of unsaturated fatty acids in the membranes.</p><table><tr><th>Time after move / days</th><th>Desaturase mRNA / relative units</th><th>Unsaturated fatty acids / %</th></tr><tr><td>0</td><td>1.0</td><td>48</td></tr><tr><td>2</td><td>5.2</td><td>50</td></tr><tr><td>5</td><td>6.8</td><td>56</td></tr><tr><td>10</td><td>3.1</td><td>62</td></tr><tr><td>20</td><td>1.6</td><td>63</td></tr></table>Calculate the mean rate of increase in the percentage of unsaturated fatty acids between day 2 and day 10. Give the unit.",
        answer: "<ul><li>(62 − 50) ÷ (10 − 2) = 12 ÷ 8 = 1.5 <b>[1]</b></li><li>% per day <b>[1]</b></li></ul>"
      },
      {
        label: "f",
        marks: 3,
        text: "Describe how the amount of desaturase mRNA changes after the move, and suggest why the percentage of unsaturated fatty acids increases later than the mRNA.",
        answer: "<ul><li>the mRNA rises quickly to a peak of 6.8 at day 5, and then falls to 1.6 by day 20 <b>[1]</b></li></ul><p>and any two of:</p><ul><li>the mRNA must first be translated to make the enzyme <b>[1]</b></li><li>the enzyme then needs time to form double bonds in the fatty acids <b>[1]</b></li><li>existing phospholipids in the membranes are replaced only gradually <b>[1]</b></li></ul>"
      },
      {
        label: "g",
        marks: 1,
        text: "Predict what would happen to the percentage of unsaturated fatty acids if the fish were given a drug that blocks transcription just before the move to 10 °C.",
        answer: "<ul><li>it would stay at about 48% / increase much less, because no new desaturase mRNA (and so little new enzyme) would be made <b>[1]</b></li></ul>"
      },
      {
        label: "h",
        marks: 2,
        text: "A student concluded: “This experiment shows that all fish change their membranes when the water becomes colder.” Evaluate this conclusion.",
        answer: "<ul><li><strong>support:</strong> in this species the percentage of unsaturated fatty acids rose from 48% to 63% after the move to colder water <b>[1]</b></li><li><strong>limitation</strong> (any one): only one species was tested, so it cannot be applied to all fish; or there was no control group moved to new water at 25 °C, so the move itself could be the cause; or the number of fish and the variation between them are not given <b>[1]</b></li></ul>"
      }
    ]
  }
];
