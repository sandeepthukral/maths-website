var PAPER = {
  title: "Mock midterm 2 — 33 multiple choice, open response and data analysis (63 marks)",
  minutes: 90
};

var QUESTIONS = [
  {
    id: 1,
    type: "mcq",
    part: "1A",
    category: "Statistics",
    marks: 1,
    question: "In a survey of 20 ponds, the ponds with warmer water had fewer snails. What can be concluded?",
    options: [
      "Warmer water causes snails to die",
      "Temperature and snail number are positively correlated, but the cause is not known",
      "Temperature and snail number are negatively correlated, but the cause is not known",
      "Snails lower the temperature of the water"
    ],
    correct: 2,
    answer: "<strong>Correlation</strong> means that two variables are related. Here one goes up as the other goes down, so the correlation is negative. <strong>Causation</strong> means that a change in one variable produces the change in the other. A survey cannot show this, because another factor, such as the oxygen level, could affect the snails. A controlled experiment would be needed."
  },
  {
    id: 2,
    type: "mcq",
    part: "1A",
    category: "Statistics",
    marks: 1,
    question: "The masses of 16 mice have a standard deviation of 8 g. What is the standard error of the mean? (Standard error = standard deviation ÷ √<em>n</em>)",
    options: [
      "0.5 g",
      "2 g",
      "4 g",
      "32 g"
    ],
    correct: 1,
    answer: "√16 = 4, so the standard error is 8 ÷ 4 = <strong>2 g</strong>. It shows how reliable the sample mean is as an estimate of the population mean, and it gets smaller as the sample gets larger. 0.5 g comes from 8 ÷ 16 (no square root), 4 is √16 itself, and 32 comes from multiplying instead of dividing."
  },
  {
    id: 3,
    type: "mcq",
    part: "1A",
    category: "Statistics",
    marks: 1,
    question: "The heights of a group of plants have a lower quartile (Q1) of 12 cm and an upper quartile (Q3) of 20 cm. Which height is an outlier?",
    options: [
      "1 cm",
      "28 cm",
      "31 cm",
      "35 cm"
    ],
    correct: 3,
    answer: "IQR = 20 − 12 = 8 cm, and 1.5 × IQR = 12 cm. A value is an outlier if it is below Q1 − 12 = 0 cm or above Q3 + 12 = 32 cm. Only <strong>35 cm</strong> is outside these limits. The other values look extreme, but they are inside the limits."
  },
  {
    id: 4,
    type: "mcq",
    part: "1A",
    category: "A3.1 Diversity of organisms",
    marks: 1,
    question: "Which features are used to arrange and identify chromosomes in a karyogram?",
    options: [
      "Colour, number of genes and position of the centromere",
      "Banding pattern, base sequence and number of nucleosomes",
      "Length, banding pattern and position of the centromere",
      "Length, base sequence and number of genes"
    ],
    correct: 2,
    answer: "Chromosomes are stained and photographed, usually in metaphase of mitosis. They are paired and ordered by features that can be <strong>seen</strong>: length, banding pattern and centromere position. Base sequences and gene numbers cannot be seen with a light microscope."
  },
  {
    id: 5,
    type: "mcq",
    part: "1A",
    category: "A3.1 Diversity of organisms",
    marks: 1,
    question: "Scientists want to know which fish live in a lake without catching any. They collect samples of the water and extract DNA. What should they do next?",
    options: [
      "Compare short, standard DNA sequences with a database of known species",
      "Count the chromosomes in each sample and look for matching numbers",
      "Inject the DNA into bacteria and see which proteins are made",
      "Measure the total mass of DNA in each litre of water"
    ],
    correct: 0,
    answer: "This is <strong>DNA barcoding</strong> of environmental DNA (eDNA). Fish leave DNA in the water from skin, mucus and waste. A short gene region that differs between species is sequenced and matched with a database. Chromosome number would not work: the sample holds loose DNA, not whole cells in division, and different species can have the same number. The mass of DNA does not show which species it came from."
  },
  {
    id: 6,
    type: "mcq",
    part: "1A",
    category: "A3.1 Diversity of organisms",
    marks: 1,
    question: "Approximate genome sizes, in millions of base pairs, are: fruit fly 140, human 3 100, onion 16 000. What can be concluded from these values?",
    options: [
      "Onions have more genes than humans in proportion to their genome size",
      "Genome size is not a reliable guide to the complexity of an organism",
      "Larger organisms always have larger genomes",
      "Onions evolved more recently than humans"
    ],
    correct: 1,
    answer: "The onion has a genome about five times as large as the human genome, but it is not generally seen as a more complex organism. Much of a large genome can be <strong>non-coding</strong>, repeated DNA, so genome size does not tell you the number of genes. It also does not show when a species evolved, and a human is much larger than an onion but has a smaller genome."
  },
  {
    id: 7,
    type: "mcq",
    part: "1A",
    category: "A3.2 Classification and cladistics",
    marks: 1,
    question: "What does the point labelled X represent in the cladogram?",
    diagram: "data/grade-11/biology-hl-midterms/img/set-02-clad2.svg",
    diagramAlt: "Cladogram of species K, L, M, N and O. A point X marks the node where the branch leading to K and L separates from M. N and O join each other and meet the others at the root.",
    options: [
      "The most recent common ancestor of species K, L and M",
      "The extinction of the ancestors of K, L and M",
      "The living species from which K, L and M evolved",
      "The most recent common ancestor of all five species"
    ],
    correct: 0,
    answer: "X is a <strong>node</strong>. A node represents a hypothetical common ancestor at the point where a lineage split. The branches above X lead to K, L and M only. The common ancestor of all five species is at the <strong>root</strong>. Living species are shown at the ends of the terminal branches, never at a node."
  },
  {
    id: 8,
    type: "mcq",
    part: "1A",
    category: "A3.2 Classification and cladistics",
    marks: 1,
    question: "Several different cladograms can be drawn from the same set of base sequences. Which one is normally chosen, according to the principle of parsimony?",
    options: [
      "The one with the largest number of nodes",
      "The one that needs the largest number of sequence changes",
      "The one that needs the smallest number of sequence changes",
      "The one that agrees with the oldest classification"
    ],
    correct: 2,
    answer: "Parsimony means choosing the simplest explanation. Mutations are rare events, so the cladogram that explains the sequences with the <strong>fewest</strong> changes is the most probable. It is still a hypothesis and can be replaced when new evidence is found."
  },
  {
    id: 9,
    type: "mcq",
    part: "1A",
    category: "A3.2 Classification and cladistics",
    marks: 1,
    question: "The brackets W, X, Y and Z show four groups of species. Which group, together with its most recent common ancestor, is a clade?",
    diagram: "data/grade-11/biology-hl-midterms/img/set-02-groups.svg",
    diagramAlt: "Cladogram of species 1 to 7. 1 and 2 join, then 3 joins them. 4 and 5 join, 6 and 7 join, and these two pairs join each other. The two halves meet at the root. Brackets: W covers 2 and 3, X covers 5 and 6, Y covers 1 to 4, Z covers 4 to 7.",
    options: [
      "W",
      "X",
      "Y",
      "Z"
    ],
    correct: 3,
    answer: "A clade contains a common ancestor and <strong>all</strong> of its descendants. Species 4, 5, 6 and 7 (group Z) are all the descendants of one node. W (2 and 3) leaves out species 1. X (5 and 6) leaves out 4 and 7. Y (1 to 4) leaves out 5, 6 and 7. When DNA shows that a traditional family is not a clade, it is reclassified, as happened to the figwort family."
  },
  {
    id: 10,
    type: "mcq",
    part: "1A",
    category: "A1.1 Water",
    marks: 1,
    question: "The diagram shows two water molecules. Which row identifies bonds X and Y?",
    diagram: "data/grade-11/biology-hl-midterms/img/set-02-water.svg",
    diagramAlt: "Two water molecules. A dashed line labelled X joins a hydrogen atom of one molecule to the oxygen atom of the other. A solid line labelled Y joins oxygen and hydrogen within one molecule.",
    options: [
      "X: ionic bond | Y: polar covalent bond",
      "X: hydrogen bond | Y: ionic bond",
      "X: polar covalent bond | Y: hydrogen bond",
      "X: hydrogen bond | Y: polar covalent bond"
    ],
    correct: 3,
    answer: "X joins two <strong>different</strong> molecules: a slightly positive H (δ+) is attracted to the slightly negative O (δ−) of the other molecule. That is a hydrogen bond. Y is <strong>inside</strong> one molecule, where O and H share electrons. The sharing is unequal because oxygen attracts the electrons more strongly, so the covalent bond is polar. There are no full charges (ions) in the diagram, so there is no ionic bond."
  },
  {
    id: 11,
    type: "mcq",
    part: "1A",
    category: "A1.1 Water",
    marks: 1,
    question: "Water moves up a tall tree in the xylem while it is being pulled from above. Why does the column of water not break?",
    options: [
      "Adhesion between water molecules holds the column together",
      "The low specific heat capacity of water keeps it liquid",
      "Water molecules form covalent bonds with each other in the xylem",
      "Cohesion between water molecules holds the column together"
    ],
    correct: 3,
    answer: "Water molecules attract each other through hydrogen bonds. This is <strong>cohesion</strong>, and it lets the column withstand tension (pulling). <strong>Adhesion</strong> is attraction between water and a <strong>different</strong> material, such as the cellulose in the xylem walls. It helps too, but it is not between water molecules. The specific heat capacity of water is high, not low."
  },
  {
    id: 12,
    type: "mcq",
    part: "1A",
    category: "A1.1 Water",
    marks: 1,
    question: "What is the most widely supported hypothesis for the origin of water on Earth?",
    options: [
      "It was captured from the atmosphere of the Moon",
      "It was made by the first aerobically respiring cells",
      "It was delivered by asteroids that hit Earth",
      "It was made by the first photosynthetic organisms"
    ],
    correct: 2,
    answer: "The hypothesis is that Earth’s water is <strong>extraplanetary</strong>: many collisions with water-rich asteroids brought it. Isotope ratios in some meteorites are similar to those in Earth’s water. Earth’s gravity and a temperature low enough for water to condense allowed it to be kept. Living cells came later and needed water in order to exist. The Moon has almost no atmosphere."
  },
  {
    id: 13,
    type: "mcq",
    part: "1A",
    category: "B1.1 Carbohydrates and lipids",
    marks: 1,
    question: "Which statements are true of <strong>both</strong> glycogen and cellulose?<br>I. They are polymers of glucose<br>II. They contain 1→4 glycosidic bonds<br>III. Their chains are branched",
    options: [
      "I only",
      "I and II only",
      "II and III only",
      "I, II and III"
    ],
    correct: 1,
    answer: "Both are polysaccharides made only of glucose (I), and in both the chains are built with 1→4 bonds (II). Only glycogen is <strong>branched</strong>, by 1→6 bonds, which makes it compact and gives many ends where glucose can be added or removed. Cellulose has straight, unbranched chains of beta-glucose that lie side by side, while glycogen is made of alpha-glucose."
  },
  {
    id: 14,
    type: "mcq",
    part: "1A",
    category: "B1.1 Carbohydrates and lipids",
    marks: 1,
    question: "The diagram shows a phospholipid molecule. Which statement is correct?",
    diagram: "data/grade-11/biology-hl-midterms/img/set-02-phospholipid.svg",
    diagramAlt: "Phospholipid drawn as a round part labelled Y with two long tails labelled Z",
    options: [
      "Y is hydrophobic and Z is hydrophilic, so the molecule is amphipathic",
      "Y contains three fatty acids and Z contains phosphate",
      "Y is hydrophilic and Z is hydrophobic, so the molecule is amphipathic",
      "Y and Z are both hydrophobic, so the molecule is insoluble in lipids"
    ],
    correct: 2,
    answer: "Y is the <strong>head</strong>, which contains the charged phosphate group and glycerol. It is attracted to water. Z is the pair of hydrocarbon <strong>tails</strong> of the fatty acids. They are non-polar and are not attracted to water. A molecule with both kinds of region is called amphipathic. That is why phospholipids form bilayers in water. A phospholipid has two fatty acids, and a triglyceride has three."
  },
  {
    id: 15,
    type: "mcq",
    part: "1A",
    category: "B1.1 Carbohydrates and lipids",
    marks: 1,
    question: "Which feature would identify a molecule as a steroid in a molecular diagram?",
    options: [
      "Four carbon rings joined together",
      "Three long hydrocarbon chains attached to glycerol",
      "A carbon atom attached to an amine group and a carboxyl group",
      "A single ring with five carbon atoms and one oxygen atom"
    ],
    correct: 0,
    answer: "Steroids, such as cholesterol, oestradiol and testosterone, have <strong>four fused carbon rings</strong>: three with six carbons and one with five. They are mostly hydrocarbon, so they are hydrophobic and can pass through cell membranes. A single ring that contains oxygen is typical of a sugar. Three chains on glycerol is a triglyceride. A carbon with an amine and a carboxyl group is an amino acid."
  },
  {
    id: 16,
    type: "mcq",
    part: "1A",
    category: "B1.2 Proteins",
    marks: 1,
    question: "What is an essential amino acid?",
    options: [
      "One that the body cannot make, so it must come from food",
      "One that the body makes from other amino acids",
      "One that must be present in the active site of an enzyme",
      "One that is found in every protein"
    ],
    correct: 0,
    answer: "Of the 20 amino acids in the genetic code, some <strong>cannot be synthesised</strong> by the human body and must be obtained from food. Non-essential amino acids can be made from other amino acids. “Essential” is about diet. It does not mean more important in a protein: all 20 are needed. People with a vegan diet should eat a variety of plant foods to get them all."
  },
  {
    id: 17,
    type: "mcq",
    part: "1A",
    category: "B1.2 Proteins",
    marks: 1,
    question: "Which bonds hold an alpha helix in shape?",
    options: [
      "Disulfide bonds between cysteine R-groups",
      "Hydrogen bonds between the R-groups of the amino acids",
      "Hydrogen bonds between groups in the backbone",
      "Ionic bonds between amine and carboxyl R-groups"
    ],
    correct: 2,
    answer: "Secondary structure (the alpha helix and the beta-pleated sheet) is held by hydrogen bonds at regular positions between groups in the <strong>backbone</strong>. The R-groups are not involved. Hydrogen bonds, ionic bonds and disulfide bonds between <strong>R-groups</strong> hold the tertiary structure."
  },
  {
    id: 18,
    type: "mcq",
    part: "1A",
    category: "B1.2 Proteins",
    marks: 1,
    question: "Which statement about collagen is <strong>not</strong> correct?",
    options: [
      "It has high tensile strength",
      "It is a conjugated protein",
      "It contains three polypeptides",
      "It is a fibrous protein"
    ],
    correct: 1,
    answer: "Collagen is made only of polypeptides, so it is <strong>non-conjugated</strong>. A conjugated protein, such as haemoglobin, also has a non-polypeptide part. The other statements are true: three polypeptides wind into a rope-like triple helix, which resists being pulled apart. This suits its function in tendons and skin. <strong>Tip:</strong> underline “not” in the question before you read the options."
  },
  {
    id: 19,
    type: "mcq",
    part: "1A",
    category: "A1.2 Nucleic acids",
    marks: 1,
    question: "The bases in a nucleic acid are 31% adenine, 19% uracil, 28% guanine and 22% cytosine. What is it?",
    options: [
      "Double-stranded RNA",
      "Single-stranded RNA",
      "Double-stranded DNA",
      "Single-stranded DNA"
    ],
    correct: 1,
    answer: "It contains <strong>uracil</strong>, so it is RNA: DNA has thymine instead. In a double-stranded molecule the paired bases would be present in equal amounts, so A would equal U and G would equal C. Here 31 ≠ 19 and 28 ≠ 22, so it is single-stranded."
  },
  {
    id: 20,
    type: "mcq",
    part: "1A",
    category: "A1.2 Nucleic acids",
    marks: 1,
    question: "Why does the DNA double helix have the same width along its whole length?",
    options: [
      "The bases are on the outside of the two strands",
      "The sugar in every nucleotide is ribose",
      "The two strands run in the same direction",
      "Each base pair consists of one purine and one pyrimidine"
    ],
    correct: 3,
    answer: "Purines (A and G) have two rings and pyrimidines (C and T) have one. Pairing one of each makes every pair <strong>the same length</strong>, so the backbones stay the same distance apart. The bases are on the inside of the helix and the backbones are on the outside. The strands are antiparallel, and the sugar in DNA is deoxyribose."
  },
  {
    id: 21,
    type: "mcq",
    part: "1A",
    category: "A1.2 Nucleic acids",
    marks: 1,
    question: "How are neighbouring nucleotides joined in one strand of DNA?",
    options: [
      "The base on the 1′ carbon of one sugar is linked to the base of the next sugar",
      "The phosphate on the 5′ carbon of one sugar is linked to the 3′ carbon of the next sugar",
      "The phosphate on the 5′ carbon of one sugar is linked to the 1′ carbon of the next sugar",
      "The 3′ carbon of one sugar is linked directly to the 3′ carbon of the next sugar"
    ],
    correct: 1,
    answer: "The sugar–phosphate backbone has 5′–3′ linkages made of covalent bonds. This gives each strand a direction: one end has a free 5′ phosphate and the other a free 3′ –OH group. The 1′ carbon carries the <strong>base</strong>. Bases form hydrogen bonds with the opposite strand, and they are not part of the backbone."
  },
  {
    id: 22,
    type: "mcq",
    part: "1A",
    category: "D1.1 DNA replication",
    marks: 1,
    question: "A PCR starts with 20 double-stranded DNA molecules. How many are there after 6 complete cycles, if every cycle works perfectly?",
    options: [
      "120",
      "320",
      "640",
      "1280"
    ],
    correct: 3,
    answer: "The number doubles in each cycle, so after 6 cycles it is multiplied by 2⁶ = 64. 20 × 64 = <strong>1280</strong>. The value 120 comes from multiplying 20 × 6, and 640 is the number after 5 cycles."
  },
  {
    id: 23,
    type: "mcq",
    part: "1A",
    category: "D1.1 DNA replication",
    marks: 1,
    question: "In a PCR cycle the mixture is cooled from about 95 °C to about 55 °C. What does this allow?",
    options: [
      "The two strands of the DNA to separate from each other",
      "Primers to bind to the single-stranded DNA",
      "DNA fragments to separate by size",
      "<em>Taq</em> polymerase to be denatured"
    ],
    correct: 1,
    answer: "At 95 °C the hydrogen bonds between the strands break. Cooling lets short <strong>primers</strong> form hydrogen bonds with their complementary sequences (annealing). The mixture is then warmed to about 72 °C, where <em>Taq</em> polymerase works fastest. <em>Taq</em> comes from a hot-spring bacterium and is not denatured by the heating. Separation by size is gel electrophoresis, which is a different technique."
  },
  {
    id: 24,
    type: "mcq",
    part: "1A",
    category: "D1.1 DNA replication",
    marks: 1,
    question: "DNA polymerase III sometimes adds a nucleotide with the wrong base. What does it do next?",
    options: [
      "It removes the mismatched nucleotide from the 3′ end and replaces it",
      "It changes the base in the template strand to match",
      "It removes the mismatched nucleotide from the 5′ end and replaces it",
      "It cuts out the whole Okazaki fragment"
    ],
    correct: 0,
    answer: "This is <strong>proofreading</strong>. The newest nucleotide is always at the 3′ end of the growing strand, so that is where the mismatch is removed. The correct nucleotide is then added. Changing the template would make the mistake permanent. Proofreading keeps the mutation rate very low."
  },
  {
    id: 25,
    type: "mcq",
    part: "1A",
    category: "D1.2 Protein synthesis",
    marks: 1,
    question: "A codon in mRNA is 5′–GCA–3′. What is the anticodon of the tRNA that binds to it?",
    options: [
      "3′–GCA–5′",
      "3′–CGT–5′",
      "5′–CGU–3′",
      "3′–CGU–5′"
    ],
    correct: 3,
    answer: "The anticodon pairs with the codon by complementary base pairing, and the strands are <strong>antiparallel</strong>. G pairs with C, C with G and A with U, so the anticodon is 3′–CGU–5′. 5′–CGU–3′ has the right letters but the wrong direction. 3′–GCA–5′ copies the codon. CGT contains thymine, which is not used here because tRNA is RNA."
  },
  {
    id: 26,
    type: "mcq",
    part: "1A",
    category: "D1.2 Protein synthesis",
    marks: 1,
    question: "What is the role of the promoter in transcription?",
    options: [
      "It is the first part of the gene to be translated",
      "It is the RNA sequence where the ribosome binds",
      "It is the DNA sequence where RNA polymerase binds",
      "It is the enzyme that separates the two strands of DNA"
    ],
    correct: 2,
    answer: "The promoter is a <strong>non-coding DNA</strong> sequence next to the gene. Transcription factors bind there and help RNA polymerase to bind and start transcription. This makes the promoter an important point for controlling gene expression. It is not an enzyme, and it is not translated."
  },
  {
    id: 27,
    type: "mcq",
    part: "1A",
    category: "D1.2 Protein synthesis",
    marks: 1,
    question: "How is pre-proinsulin converted into insulin?",
    options: [
      "The signal peptide is removed, disulfide bonds form, and a middle section is cut out",
      "The introns are removed, and the exons are joined by disulfide bonds",
      "Four polypeptides are joined, and a haem group is added to each",
      "A cap is added to the 5′ end, and a poly-A tail is added to the 3′ end"
    ],
    correct: 0,
    answer: "This is <strong>modification of a polypeptide</strong> after translation. Pre-proinsulin loses its signal peptide to become proinsulin. The chain folds and disulfide bonds form. Then the middle section (the C-peptide) is removed, leaving two chains held together by disulfide bonds. Introns, caps and poly-A tails belong to the processing of mRNA. Haem groups are in haemoglobin."
  },
  {
    id: 28,
    type: "mcq",
    part: "1A",
    category: "D1.3 Mutation and gene editing",
    marks: 1,
    question: "A mutation changes the codon CUU to CUC. Both codons code for leucine. What is the effect on the polypeptide?",
    options: [
      "No change, because the genetic code is degenerate",
      "No change, because the genetic code is universal",
      "The polypeptide becomes shorter",
      "All the amino acids after the mutation change"
    ],
    correct: 0,
    answer: "<strong>Degenerate</strong> means that several codons can code for the same amino acid. This base substitution therefore has no effect on the amino acid sequence (it is called a silent or same-sense mutation). <strong>Universal</strong> means that almost all organisms use the same code, which is a different idea. A change in all later amino acids needs a frameshift, and a shorter polypeptide needs a new stop codon."
  },
  {
    id: 29,
    type: "mcq",
    part: "1A",
    category: "D1.3 Mutation and gene editing",
    marks: 1,
    question: "Which statement about the location of gene mutations is correct?",
    options: [
      "They occur only in the non-coding parts of the genome",
      "They occur only in genes that are being transcribed",
      "They occur mainly in genes that would help the organism to survive",
      "They can occur at any position in the genome"
    ],
    correct: 3,
    answer: "Mutations are random. Some bases have a higher probability of mutating than others, but any part of the genome can change, coding or non-coding. No natural mechanism is known that makes a <strong>particular</strong> mutation happen because it would be useful. Natural selection acts afterwards, on the variation that mutation has produced."
  },
  {
    id: 30,
    type: "mcq",
    part: "1A",
    category: "D1.3 Mutation and gene editing",
    marks: 1,
    question: "How do scientists use gene knockout to investigate the function of a gene?",
    options: [
      "They add extra copies of the gene and count the chromosomes",
      "They make the gene inoperative and observe the effects",
      "They sequence the gene in many different species",
      "They transfer the gene to a plasmid and measure its length"
    ],
    correct: 1,
    answer: "In a knockout, the gene is made <strong>inoperative</strong>. If the organism, often a mouse, then lacks a feature or process, the gene is probably needed for it. Libraries of knockout organisms are available for research. Comparing sequences between species can show how conserved a gene is, but it does not use a knockout."
  },
  {
    id: 31,
    type: "mcq",
    part: "1A",
    category: "D2.2 Gene expression",
    marks: 1,
    question: "Which of these are epigenetic changes?<br>I. Substitution of a base in a gene<br>II. Methylation of cytosine in a promoter<br>III. Methylation of histones",
    options: [
      "II only",
      "I and II only",
      "II and III only",
      "I, II and III"
    ],
    correct: 2,
    answer: "Epigenetic changes affect how genes are <strong>expressed</strong> without changing the base sequence. Methyl groups on the DNA of a promoter (II) and on histone proteins (III) are both epigenetic tags. A base substitution (I) changes the base sequence itself, so it is a gene mutation."
  },
  {
    id: 32,
    type: "mcq",
    part: "1A",
    category: "D2.2 Gene expression",
    marks: 1,
    question: "Most epigenetic tags are removed when gametes and early embryos are formed. What is the result of the few tags that remain?",
    options: [
      "Some patterns of gene expression can be passed from parent to offspring",
      "The offspring have fewer genes than their parents",
      "The base sequence of the offspring’s DNA is altered",
      "All of the cells in the embryo make the same proteins for life"
    ],
    correct: 0,
    answer: "Removing the tags lets the embryo’s cells develop into any cell type. The few tags that stay in place can affect gene expression in the offspring. For example, lion–tiger hybrids look different depending on which species was the father. Tags do not change the number of genes or their base sequence. Cells add new tags as they specialise, so they do not all make the same proteins."
  },
  {
    id: 33,
    type: "mcq",
    part: "1A",
    category: "D2.2 Gene expression",
    marks: 1,
    question: "Certain bacteria make the enzyme that digests lactose only when lactose is present. What does this show?",
    options: [
      "A factor in the environment can change the expression of a gene",
      "The bacteria gain a new gene when lactose is present",
      "A factor in the environment can cause a gene to mutate",
      "The genetic code of the bacteria depends on their food"
    ],
    correct: 0,
    answer: "The gene is present all the time, but it is <strong>expressed</strong> only when lactose is available. Lactose stops a protein from blocking transcription, so mRNA and then the enzyme are made. This saves energy and amino acids when there is no lactose to digest. The base sequence does not change, no gene is gained, and the genetic code is the same in nearly all organisms."
  },
  {
    id: 34,
    type: "structured",
    part: "1B",
    category: "B1.1 Carbohydrates and lipids",
    marks: 3,
    parts: [
      {
        label: "a",
        marks: 3,
        text: "Distinguish between the structures of starch and cellulose.",
        answer: "<p>Any three of:</p><ul><li>starch is made of alpha-glucose, whereas cellulose is made of beta-glucose <b>[1]</b></li><li>starch chains are coiled, whereas cellulose chains are straight <b>[1]</b></li><li>starch can be branched (amylopectin, with 1→6 bonds), whereas cellulose is unbranched <b>[1]</b></li><li>all the glucose units in starch face the same way, whereas every second one in cellulose is turned over <b>[1]</b></li><li>cellulose chains are cross-linked in bundles by hydrogen bonds, whereas starch molecules are not <b>[1]</b></li></ul><p><strong>Exam tip:</strong> a table is a good way to answer “distinguish”. Each row must cover both molecules.</p>"
      }
    ]
  },
  {
    id: 35,
    type: "structured",
    part: "1B",
    category: "D1.2 Protein synthesis",
    marks: 3,
    parts: [
      {
        label: "a",
        marks: 1,
        text: "Part of the template strand of a gene is 3′–TACGGA–5′. Deduce the base sequence of the mRNA, and label its ends.",
        answer: "<ul><li>5′–AUGCCU–3′ <b>[1]</b> (the sequence and the ends must both be correct)</li></ul>"
      },
      {
        label: "b",
        marks: 2,
        text: "Outline two ways in which mRNA is modified after transcription in eukaryotes.",
        answer: "<p>Any two of:</p><ul><li>introns are removed and exons are spliced together <b>[1]</b></li><li>a cap is added to the 5′ end, which makes the mRNA more stable <b>[1]</b></li><li>a poly-A tail is added to the 3′ end, which makes the mRNA more stable <b>[1]</b></li></ul>"
      }
    ]
  },
  {
    id: 36,
    type: "structured",
    part: "1B",
    category: "A1.1 Water",
    marks: 3,
    parts: [
      {
        label: "a",
        marks: 3,
        text: "Explain how the physical properties of water affect an animal, such as a ringed seal, that swims in cold water.",
        answer: "<p>Any three of:</p><ul><li>water gives more buoyancy than air, so the body is supported / the animal floats with little effort <b>[1]</b></li><li>water is more viscous than air, so there is more resistance to movement; a streamlined body reduces this <b>[1]</b></li><li>water has a higher thermal conductivity than air, so heat is lost faster; blubber insulates the body <b>[1]</b></li><li>water has a high specific heat capacity, so its temperature is more stable than that of air <b>[1]</b></li></ul><p><strong>Exam tip:</strong> three marks need three separate points. Name each property and then give its consequence for the animal.</p>"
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
        text: "Two closely related plant species have 14 and 16 chromosomes in their body cells. Explain why a hybrid between them is likely to be infertile.",
        answer: "<ul><li>the gametes have 7 and 8 chromosomes, so the hybrid has 15 / an odd number of chromosomes <b>[1]</b></li><li>the chromosomes cannot all form homologous pairs in meiosis, so functional gametes are not produced <b>[1]</b></li></ul>"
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
        text: "The table shows the shell length of snails from two ponds.<table><tr><th>Pond</th><th>Number of snails</th><th>Mean length ± standard deviation / mm</th></tr><tr><td>P</td><td>20</td><td>24 ± 2</td></tr><tr><td>Q</td><td>20</td><td>25 ± 7</td></tr></table>Comment on the difference between the two groups of snails.",
        answer: "<ul><li>the means are similar (24 mm and 25 mm), and the ranges of ±1 standard deviation overlap, so the difference in mean length may not be significant; a <em>t</em>-test would be needed <b>[1]</b></li><li>the lengths in pond Q vary much more, because the standard deviation is larger (7 mm compared with 2 mm) <b>[1]</b></li></ul><p><strong>Exam tip:</strong> with a mean and a standard deviation, always write one sentence about each, and quote the numbers.</p>"
      }
    ]
  },
  {
    id: 39,
    type: "structured",
    part: "1B",
    category: "D2.2 Gene expression",
    marks: 2,
    diagram: "data/grade-11/biology-hl-midterms/img/set-02-nucleosome.svg",
    diagramAlt: "Diagram of DNA wrapped around a cluster of round molecules. One of the round molecules is labelled P.",
    parts: [
      {
        label: "a",
        marks: 1,
        text: "The diagram shows part of a chromosome. Identify the type of protein labelled P.",
        answer: "<ul><li>histone <b>[1]</b></li></ul><p>The whole structure, DNA wound around eight histones, is a nucleosome.</p>"
      },
      {
        label: "b",
        marks: 1,
        text: "Outline how chemical changes to P can affect the expression of a gene.",
        answer: "<ul><li>methylation (or another epigenetic tag) on the histones can activate or repress transcription of the gene <b>[1]</b></li></ul>"
      }
    ]
  },
  {
    id: 40,
    type: "structured",
    part: "2",
    category: "Data analysis",
    marks: 15,
    question: "<p>Four species of lizard, A, B, C and D, live on different islands in the same group. Species O lives on the mainland. Scientists compared the same 650 base pairs of a mitochondrial gene in all five species. The table shows the number of base differences between each pair.</p><table><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr><tr><th>B</th><td>13</td><td></td><td></td><td></td></tr><tr><th>C</th><td>39</td><td>41</td><td></td><td></td></tr><tr><th>D</th><td>65</td><td>63</td><td>67</td><td></td></tr><tr><th>O</th><td>104</td><td>106</td><td>102</td><td>105</td></tr></table>",
    note: "The data in this question were invented for practice.",
    parts: [
      {
        label: "a",
        marks: 1,
        text: "State which two species are most closely related.",
        answer: "<ul><li>A and B <b>[1]</b> (they have the fewest base differences)</li></ul>"
      },
      {
        label: "b",
        marks: 1,
        text: "Calculate the percentage of bases that differ between species A and species B.",
        answer: "<ul><li>13 ÷ 650 × 100 = 2.0% <b>[1]</b></li></ul>"
      },
      {
        label: "c",
        marks: 3,
        text: "Construct a cladogram to show the relationships between the five species.",
        answerDiagram: "data/grade-11/biology-hl-midterms/img/set-02-data2ans.svg",
        answerDiagramAlt: "Cladogram with A and B joined most recently, then C, then D, and O branching off at the root",
        answer: "<ul><li>A and B share the most recent node <b>[1]</b></li><li>C joins the A–B branch at the next node, and D joins at the node before that <b>[1]</b></li><li>O branches off first, from the root <b>[1]</b></li></ul><p>Work from the smallest number of differences to the largest: A–B (13), then C (39–41), then D (63–67), then O (102–106). Branches may be rotated at a node: for example, B, A, C, D, O is also correct.</p>"
      },
      {
        label: "d",
        marks: 2,
        text: "The graph shows the percentage difference in the same gene for six other pairs of lizard species. The time since each pair separated is known from the ages of the rocks. Species A and C differ by 6.0%. Estimate how long ago the lineages of A and C separated. Show how you used the graph.",
        diagram: "data/grade-11/biology-hl-midterms/img/set-02-data2.svg",
        diagramAlt: "Scatter graph of base sequence difference in percent against time since separation in millions of years, with six points and a straight line of best fit",
        answer: "<ul><li>line drawn from 6.0% across to the line of best fit and down to the time axis, or the rate worked out as about 2% per million years <b>[1]</b></li><li>about 3.0 million years ago <b>[1]</b> (accept 2.8–3.2, with units)</li></ul>"
      },
      {
        label: "e",
        marks: 1,
        text: "State the type of correlation shown by the graph.",
        answer: "<ul><li>positive correlation: the longer the time since separation, the greater the percentage difference <b>[1]</b></li></ul>"
      },
      {
        label: "f",
        marks: 2,
        text: "Outline two reasons why a time estimated with a molecular clock may not be accurate.",
        answer: "<p>Any two of:</p><ul><li>mutations do not accumulate at a constant rate <b>[1]</b></li><li>the rate differs between species, for example with generation time or population size, or between genes <b>[1]</b></li><li>the same base may have mutated more than once, so some changes are not counted <b>[1]</b></li><li>natural selection can remove or favour some mutations <b>[1]</b></li><li>the ages used to calibrate the clock are uncertain / only six pairs were used <b>[1]</b></li></ul>"
      },
      {
        label: "g",
        marks: 2,
        text: "The mean body length was 62 ± 5 mm in species A and 64 ± 5 mm in species B (mean ± standard deviation, 20 lizards of each). A <em>t</em>-test gave <em>p</em> = 0.22. The significance level was 0.05. Explain what can be concluded.",
        answer: "<ul><li><em>p</em> (0.22) is greater than 0.05, so the null hypothesis is not rejected <b>[1]</b></li><li>there is no significant difference between the mean body lengths: the 2 mm difference could be due to chance <b>[1]</b></li></ul>"
      },
      {
        label: "h",
        marks: 3,
        text: "Lizards A and B were kept together. They mated and laid 40 eggs. Three eggs hatched, and all three offspring were infertile when adult. A has 36 chromosomes and B has 34. Discuss whether A and B should be classified as one species.",
        answer: "<p>At least one point on each side:</p><p><strong>For one species</strong></p><ul><li>they differ in only 2% of the bases / have no significant difference in body length <b>[1]</b></li><li>they can mate and produce some offspring <b>[1]</b></li></ul><p><strong>For two species</strong></p><ul><li>the offspring are infertile, so they do not fit the biological species concept <b>[1]</b></li><li>they have different numbers of chromosomes, and chromosome number is usually shared by a species <b>[1]</b></li><li>they live on different islands, so they do not interbreed in nature <b>[1]</b></li></ul><p>Three marks at most. A good answer ends with a judgement: the evidence supports <strong>two species</strong> that separated recently.</p>"
      }
    ]
  }
];
