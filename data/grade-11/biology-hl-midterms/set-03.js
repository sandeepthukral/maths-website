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
    question: "A student uses a <em>t</em>-test to compare the mean leaf area of plants grown in sun and in shade. What is the null hypothesis?",
    options: [
      "Light causes a change in leaf area",
      "The mean leaf areas are different",
      "The mean leaf area is larger in shade",
      "The mean leaf areas are not different"
    ],
    correct: 3,
    answer: "A null hypothesis states that there is <strong>no</strong> difference (or no association), and the test shows whether it can be rejected. The statement that the means are different is the alternative hypothesis. The other two are predictions about the result or its cause."
  },
  {
    id: 3,
    type: "mcq",
    part: "1A",
    category: "Statistics",
    marks: 1,
    question: "A student measures the mass of a growing seedling every day for 14 days. How should the results be plotted?",
    options: [
      "A line graph with time on the <em>x</em>-axis and mass on the <em>y</em>-axis",
      "A line graph with mass on the <em>x</em>-axis and time on the <em>y</em>-axis",
      "A bar graph with mass on the <em>x</em>-axis and time on the <em>y</em>-axis",
      "A bar graph with time on the <em>x</em>-axis and mass on the <em>y</em>-axis"
    ],
    correct: 0,
    answer: "Time and mass are both <strong>continuous</strong> data: they can take any value in a range. Continuous data are shown on a line graph. The independent variable (time) goes on the <em>x</em>-axis and the dependent variable (mass, which is measured) goes on the <em>y</em>-axis. Bar graphs are for <strong>discontinuous</strong> data in categories, such as blood groups."
  },
  {
    id: 4,
    type: "mcq",
    part: "1A",
    category: "A3.1 Diversity of organisms",
    marks: 1,
    question: "A horse has 64 chromosomes in each body cell and a donkey has 62. They can produce a mule. Which row is correct for the mule?",
    options: [
      "64 chromosomes, usually fertile",
      "63 chromosomes, usually fertile",
      "126 chromosomes, usually infertile",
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
    question: "What accounts for most of the differences between the genomes of two people?",
    options: [
      "Differences in which genes are present",
      "Differences in the number of chromosomes",
      "Differences in single bases at certain positions",
      "Differences in the order of the genes on the chromosomes"
    ],
    correct: 2,
    answer: "Members of a species share most of their genome. The variation is mainly in <strong>single-nucleotide polymorphisms (SNPs)</strong>: positions where one base differs between people. Humans share the same genes, in the same order, on the same number of chromosomes. People usually differ in the <strong>alleles</strong> they have, not in which genes they have."
  },
  {
    id: 6,
    type: "mcq",
    part: "1A",
    category: "A3.1 Diversity of organisms",
    marks: 1,
    question: "Two populations of a bird have been separated on different islands for thousands of years. Why can it be difficult to decide whether they are now two species?",
    options: [
      "Species that live on islands cannot be given binomial names",
      "Their chromosome numbers must be equal, because they had a common ancestor",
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
      "(((G, H), F), E)",
      "(((E, F), G), H)",
      "(((E, G), F), H)",
      "((E, F), (G, H))"
    ],
    correct: 1,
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
      "3 and 4",
      "1, 2 and 3",
      "2 and 3",
      "1, 2, 3 and 4"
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
    question: "Which substance cannot be transported simply dissolved in blood plasma?",
    options: [
      "Sodium ions",
      "Amino acids",
      "Cholesterol",
      "Glucose"
    ],
    correct: 2,
    answer: "Water dissolves polar molecules and ions. Glucose (polar) and sodium ions (charged) dissolve easily, and amino acids have charged amine and carboxyl groups. Cholesterol is a <strong>hydrophobic</strong> steroid, so it is carried inside lipoproteins, which have a hydrophilic outer surface."
  },
  {
    id: 11,
    type: "mcq",
    part: "1A",
    category: "A1.1 Water",
    marks: 1,
    question: "The temperature of a large lake changes less between day and night than the temperature of the air above it. Which property of water explains this?",
    options: [
      "High viscosity and density",
      "High surface tension",
      "High thermal conductivity",
      "High specific heat capacity"
    ],
    correct: 3,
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
      "It reduces buoyancy, so the bird can dive more easily",
      "It reduces the viscosity of the water around the bird",
      "It increases buoyancy, so the bird can float more easily"
    ],
    correct: 1,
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
      "Three glycosidic bonds and three water molecules",
      "Three ester bonds and one water molecule"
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
    question: "Which formula represents a polyunsaturated fatty acid?",
    options: [
      "C<sub>18</sub>H<sub>34</sub>O<sub>2</sub>",
      "C<sub>18</sub>H<sub>32</sub>O<sub>2</sub>",
      "C<sub>16</sub>H<sub>32</sub>O<sub>2</sub>",
      "C<sub>18</sub>H<sub>36</sub>O<sub>2</sub>"
    ],
    correct: 1,
    answer: "A saturated fatty acid has the formula C<sub>n</sub>H<sub>2n</sub>O<sub>2</sub>. With 18 carbons that is C<sub>18</sub>H<sub>36</sub>O<sub>2</sub>. Each C=C double bond removes <strong>two</strong> hydrogen atoms. C<sub>18</sub>H<sub>34</sub>O<sub>2</sub> has one double bond (monounsaturated) and C<sub>18</sub>H<sub>32</sub>O<sub>2</sub> has two (polyunsaturated). C<sub>16</sub>H<sub>32</sub>O<sub>2</sub> fits the saturated formula with 16 carbons."
  },
  {
    id: 15,
    type: "mcq",
    part: "1A",
    category: "B1.1 Carbohydrates and lipids",
    marks: 1,
    question: "Which statement about <em>trans</em> fatty acids is correct?",
    options: [
      "They are unsaturated but have straight chains, and eating a lot raises the risk of heart disease",
      "They are unsaturated and have bent chains, so they lower the risk of heart disease",
      "They are saturated and have bent chains, so they are liquid at room temperature",
      "They are saturated and have straight chains, and they are essential in the diet"
    ],
    correct: 0,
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
      "In the centre of the molecule, away from water",
      "Attached to the enzyme by hydrogen bonds",
      "On the outer surface, in contact with water",
      "Only at the two ends of the polypeptide"
    ],
    correct: 0,
    answer: "Hydrocarbon R-groups are non-polar and <strong>hydrophobic</strong>. When the protein folds in water they cluster in the centre, and the hydrophilic R-groups face outwards, which keeps the enzyme soluble. In a membrane protein it can be the opposite: hydrophobic R-groups are on the surface that touches the fatty acid tails. All amino acids in the chain are joined by peptide bonds."
  },
  {
    id: 19,
    type: "mcq",
    part: "1A",
    category: "A1.2 Nucleic acids",
    marks: 1,
    question: "Which carbon atoms of the sugar are attached to the base and to the phosphate group in a single nucleotide?",
    options: [
      "Base on carbon 3′, phosphate on carbon 5′",
      "Base on carbon 1′, phosphate on carbon 2′",
      "Base on carbon 1′, phosphate on carbon 5′",
      "Base on carbon 5′, phosphate on carbon 1′"
    ],
    correct: 2,
    answer: "In a pentose sugar, the <strong>base</strong> is attached to carbon 1′ and the <strong>phosphate</strong> to carbon 5′. Carbon 3′ has the –OH group to which the next nucleotide is added. Carbon 2′ is where DNA and RNA differ: –H in deoxyribose and –OH in ribose."
  },
  {
    id: 20,
    type: "mcq",
    part: "1A",
    category: "A1.2 Nucleic acids",
    marks: 1,
    question: "The genetic code is the same, with only small exceptions, in all known organisms. What is this evidence for?",
    options: [
      "The genetic code is degenerate",
      "All organisms have the same number of genes",
      "Mutations do not occur in ribosomes",
      "All life shares a common ancestor"
    ],
    correct: 3,
    answer: "There is no obvious chemical reason why a certain codon must mean a certain amino acid. The best explanation for a shared, <strong>universal</strong> code is that it was inherited from one common ancestor. Degeneracy (several codons for one amino acid) is a different feature of the code. The number of genes differs widely between organisms."
  },
  {
    id: 21,
    type: "mcq",
    part: "1A",
    category: "A1.2 Nucleic acids",
    marks: 1,
    question: "Four double-stranded DNA molecules are heated slowly. The sequence of one strand of each is given. Which molecule needs the highest temperature to separate its strands?",
    options: [
      "5′–GCGGCATCGC–3′",
      "5′–AATTGCCATG–3′",
      "5′–TTAGCATATA–3′",
      "5′–ATGCATTACG–3′"
    ],
    correct: 0,
    answer: "A–T pairs have two hydrogen bonds and G–C pairs have three, so DNA with more <strong>G–C pairs</strong> is more stable. The numbers of G or C in the ten bases are: GCGGCATCGC, 8; ATGCATTACG, 4; TTAGCATATA, 2; AATTGCCATG, 4. The first has the most hydrogen bonds: (8 × 3) + (2 × 2) = 28."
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
      "They are positively charged, so they move towards the negative electrode",
      "They are moved by DNA polymerase along the gel",
      "They are pulled down by gravity, and the heaviest move fastest"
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
      "Double helices that have not been separated by helicase",
      "Short lengths of new DNA that are not joined together",
      "Leading strands with no DNA nucleotides",
      "RNA primers with no DNA attached"
    ],
    correct: 1,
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
      "5′–UACGG–3′",
      "3′–TACGG–5′",
      "5′–GGCAT–3′ made in the 3′ to 5′ direction",
      "5′–TACGG–3′"
    ],
    correct: 3,
    answer: "The new strand is complementary (A–T, G–C) and <strong>antiparallel</strong>: opposite the 3′ end of the template is the 5′ end of the new strand. DNA polymerase III builds it in the 5′ to 3′ direction, giving 5′–TACGG–3′. The strand labelled 3′–TACGG–5′ would be parallel to the template. Uracil is found in RNA, not DNA. DNA is never made in the 3′ to 5′ direction."
  },
  {
    id: 25,
    type: "mcq",
    part: "1A",
    category: "D1.2 Protein synthesis",
    marks: 1,
    question: "In which order does a tRNA pass through the sites of the ribosome during elongation?",
    options: [
      "A site → E site → P site",
      "P site → A site → E site",
      "A site → P site → E site",
      "E site → P site → A site"
    ],
    correct: 2,
    answer: "A tRNA with its amino acid enters at the <strong>A</strong> site. A peptide bond forms between its amino acid and the growing chain. The ribosome then moves along the mRNA by one codon, so the tRNA is now in the <strong>P</strong> site, holding the polypeptide. After the next step it is in the <strong>E</strong> (exit) site and leaves. The first tRNA (the initiator) is the exception: it starts in the P site."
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
      "They remove introns from pre-mRNA",
      "They join amino acids together to form new proteins",
      "They carry proteins from the ribosome to the cell membrane"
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
      "Deletion of one base",
      "Substitution of one base",
      "Insertion of one base",
      "Deletion of one codon"
    ],
    correct: 0,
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
      "They are found only in species that evolved recently",
      "They mutate faster than other sequences, so changes are cancelled out",
      "They are copied without DNA polymerase, so errors cannot occur",
      "They have essential functions, so most changes are removed by natural selection"
    ],
    correct: 3,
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
      "Every amino acid after the insertion is changed",
      "There is no effect, because the genetic code is degenerate",
      "One amino acid is added, and the rest are unchanged",
      "The polypeptide ends at the insertion"
    ],
    correct: 2,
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
      "More protein is made from gene Q, because its mRNA is used faster",
      "The same amount of each protein is made, because transcription is equal",
      "More protein is made from gene P, because its mRNA is translated for longer",
      "No protein is made from gene Q, because its mRNA has no start codon"
    ],
    correct: 2,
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
      "Methylation changes the base sequence of the twins’ genes",
      "Environment and lifestyle affect epigenetic tags over a lifetime",
      "The twins did not develop from the same zygote",
      "Epigenetic tags are fixed at birth"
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
      "The mRNA molecules in the cells",
      "The length of the telomeres in the cells",
      "The number of chromosomes in the cells",
      "The complete DNA sequence of the cells"
    ],
    correct: 0,
    answer: "A gene that is being expressed is transcribed, so its mRNA is present. All of the RNA in a cell is its <strong>transcriptome</strong>, and it changes with the type of cell and the conditions. The complete DNA sequence is the genome. It shows which genes the plant <strong>has</strong>, and it is the same in leaf and root cells. Chromosome number and telomere length do not show which genes are active."
  },
  {
    id: 34,
    type: "structured",
    part: "1B",
    category: "D1.3 Mutation and gene editing",
    marks: 5,
    parts: [
      {
        label: "a",
        marks: 3,
        text: "Outline how CRISPR–Cas9 can be used to edit a gene.",
        answer: "<p>Any three of:</p><ul><li>a guide RNA is made with a sequence complementary to the target DNA <b>[1]</b></li><li>the guide RNA attaches to the Cas9 enzyme and leads it to the target sequence <b>[1]</b></li><li>Cas9 cuts both strands of the DNA <b>[1]</b></li><li>the cell repairs the cut, and the gene can be knocked out, or a new sequence can be inserted if a DNA template is supplied <b>[1]</b></li></ul>"
      },
      {
        label: "b",
        marks: 2,
        text: "Distinguish between the effects of a mutation in a germ cell and a mutation in a somatic cell.",
        answer: "<ul><li>a mutation in a germ cell can be passed to offspring through gametes (and is then in every cell of the offspring), whereas a mutation in a somatic cell is not inherited <b>[1]</b></li><li>a somatic mutation affects only the cell and the cells formed from it by mitosis, and it may cause cancer, whereas germ cell mutations add to the variation in the population / can cause genetic disease in the offspring <b>[1]</b></li></ul><p><strong>Exam tip:</strong> for “distinguish”, use words such as “whereas” so that each sentence covers both cases.</p>"
      }
    ]
  },
  {
    id: 35,
    type: "structured",
    part: "1B",
    category: "A1.2 Nucleic acids",
    marks: 6,
    parts: [
      {
        label: "a",
        marks: 4,
        text: "Draw a labelled diagram of a short section of DNA with two base pairs. Simple shapes may be used for the parts of each nucleotide.",
        answerDiagram: "data/grade-11/biology-hl-midterms/img/set-03-dna.svg",
        answerDiagramAlt: "Diagram of two DNA strands with circles for phosphate, pentagons for deoxyribose and rectangles for the bases. One A–T pair and one G–C pair are joined by dashed lines, and the strands run in opposite directions",
        answer: "<ul><li>nucleotides drawn with phosphate, deoxyribose and base correctly attached and labelled <b>[1]</b></li><li>sugar–phosphate backbone: the phosphate of one nucleotide joined to the sugar of the next by a covalent bond, on both strands <b>[1]</b></li><li>complementary base pairs, A with T and G with C, joined by (two and three) hydrogen bonds <b>[1]</b></li><li>antiparallel strands, shown by the 5′ and 3′ ends or by the sugars being drawn upside down on one strand <b>[1]</b></li></ul>"
      },
      {
        label: "b",
        marks: 2,
        text: "Explain how the results of the Hershey–Chase experiment showed that DNA is the genetic material.",
        answer: "<p>Any two of:</p><ul><li>viruses were grown so that either the DNA (<sup>32</sup>P) or the protein (<sup>35</sup>S) was radioactive <b>[1]</b></li><li>after infection, the <sup>32</sup>P was found (mostly) inside the bacteria, while the <sup>35</sup>S stayed outside <b>[1]</b></li><li>the material that entered the bacteria caused new viruses to be made, so DNA carries the genetic information <b>[1]</b></li></ul>"
      }
    ]
  },
  {
    id: 36,
    type: "structured",
    part: "1B",
    category: "A3.1 Diversity of organisms",
    marks: 4,
    parts: [
      {
        label: "a",
        marks: 4,
        text: "Discuss the limitations of the biological species concept.",
        answer: "<p>Any four of:</p><ul><li>the concept defines a species as a group of organisms that can interbreed and produce fertile offspring <b>[1]</b></li><li>it cannot be applied to organisms that reproduce only asexually, for example many bacteria <b>[1]</b></li><li>it cannot be tested for fossils / extinct species <b>[1]</b></li><li>some different species can interbreed and have fertile hybrids <b>[1]</b></li><li>horizontal gene transfer moves genes between bacterial species, so the boundaries are not clear <b>[1]</b></li><li>separated populations diverge gradually, so it is hard to decide when they have become different species / they never meet, so interbreeding cannot be observed <b>[1]</b></li></ul><p><strong>Exam tip:</strong> start with the definition, then give each limitation with an example.</p>"
      }
    ]
  },
  {
    id: 37,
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
