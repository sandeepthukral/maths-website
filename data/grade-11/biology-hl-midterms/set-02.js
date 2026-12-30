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
      "Temperature and snail number are positively correlated, but the cause is not known",
      "Snails lower the temperature of the water",
      "Temperature and snail number are negatively correlated, but the cause is not known",
      "Warmer water causes snails to die"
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
    question: "A <em>t</em>-test compares the mean height of plants grown with two fertilisers. The result is <em>p</em> = 0.08 and the significance level is 0.05. What is the correct conclusion?",
    options: [
      "The null hypothesis is rejected: there is a statistically significant difference",
      "The alternative hypothesis is accepted, because 0.08 is greater than 0.05",
      "The null hypothesis is not rejected: there is no statistically significant difference",
      "The null hypothesis is not rejected: the two means must be exactly equal"
    ],
    correct: 2,
    answer: "0.08 is <strong>greater</strong> than 0.05, so the null hypothesis is not rejected. The difference between the means could be due to chance. This does not show that the means are exactly equal: a larger sample might reveal a real difference. The alternative hypothesis (“there is a significant difference”) is supported only when <em>p</em> is less than 0.05."
  },
  {
    id: 3,
    type: "mcq",
    part: "1A",
    category: "Statistics",
    marks: 1,
    question: "A student measures 12 leaves from a sunny place and 12 leaves from a shady place, and compares the means with a <em>t</em>-test. How many degrees of freedom are there?",
    options: [
      "11",
      "22",
      "23",
      "24"
    ],
    correct: 1,
    answer: "For a <em>t</em>-test on two sets of data, the degrees of freedom are the total number of data points minus the number of sets: (12 + 12) − 2 = <strong>22</strong>. The value 24 is the total sample size, 23 subtracts only one, and 11 uses only one of the two sets."
  },
  {
    id: 4,
    type: "mcq",
    part: "1A",
    category: "A3.1 Diversity of organisms",
    marks: 1,
    question: "Which features are used to arrange and identify chromosomes in a karyogram?",
    options: [
      "Length, banding pattern and position of the centromere",
      "Banding pattern, base sequence and number of nucleosomes",
      "Colour, number of genes and position of the centromere",
      "Length, base sequence and number of genes"
    ],
    correct: 0,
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
      "Measure the total mass of DNA in each litre of water",
      "Compare short, standard DNA sequences with a database of known species",
      "Count the chromosomes in each sample and look for matching numbers",
      "Inject the DNA into bacteria and see which proteins are made"
    ],
    correct: 1,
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
      "Genome size is not a reliable guide to the complexity of an organism",
      "Larger organisms always have larger genomes",
      "Onions evolved more recently than humans",
      "Onions have more genes than humans in proportion to their genome size"
    ],
    correct: 0,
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
      "The most recent common ancestor of all five species",
      "The living species from which K, L and M evolved",
      "The most recent common ancestor of species K, L and M",
      "The extinction of the ancestors of K, L and M"
    ],
    correct: 2,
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
      "The one that agrees with the oldest classification",
      "The one with the largest number of nodes",
      "The one that needs the largest number of sequence changes",
      "The one that needs the smallest number of sequence changes"
    ],
    correct: 3,
    answer: "Parsimony means choosing the simplest explanation. Mutations are rare events, so the cladogram that explains the sequences with the <strong>fewest</strong> changes is the most probable. It is still a hypothesis and can be replaced when new evidence is found."
  },
  {
    id: 9,
    type: "mcq",
    part: "1A",
    category: "A3.2 Classification and cladistics",
    marks: 1,
    question: "A plant family was split into several families after DNA sequences were compared. What is the most likely reason?",
    options: [
      "Its members had different numbers of leaves and petals",
      "Its members did not all share one recent common ancestor",
      "Some of its members could no longer interbreed",
      "The family contained too many species for one group"
    ],
    correct: 1,
    answer: "This happened to the figwort family. In modern classification each group should be a <strong>clade</strong>: a common ancestor and all of its descendants. If sequences show that members come from different branches, the group is not a clade and must be split. There is no upper limit for the size of a family. Different species in a family generally do not interbreed, so that is not a reason to split it."
  },
  {
    id: 10,
    type: "mcq",
    part: "1A",
    category: "A1.1 Water",
    marks: 1,
    question: "Which statement describes a hydrogen bond between two water molecules?",
    options: [
      "A hydrogen atom shares a pair of electrons equally with the oxygen of the other molecule",
      "A hydrogen ion is transferred from one molecule to the oxygen of the other",
      "A slightly positive hydrogen of one molecule is attracted to the slightly negative oxygen of the other",
      "A slightly negative hydrogen of one molecule is attracted to the slightly positive oxygen of the other"
    ],
    correct: 2,
    answer: "Oxygen is more electronegative than hydrogen, so it pulls the shared electrons closer. Oxygen becomes slightly negative (δ−) and each hydrogen slightly positive (δ+). The attraction between δ+ and δ− on <strong>different</strong> molecules is the hydrogen bond. Sharing electrons describes a covalent bond, and in water the sharing is unequal, which makes the bond polar."
  },
  {
    id: 11,
    type: "mcq",
    part: "1A",
    category: "A1.1 Water",
    marks: 1,
    question: "Water moves up a tall tree in the xylem while it is being pulled from above. Why does the column of water not break?",
    options: [
      "The low specific heat capacity of water keeps it liquid",
      "Water molecules form covalent bonds with each other in the xylem",
      "Adhesion between water molecules holds the column together",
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
      "It was delivered by asteroids that hit Earth",
      "It was made by the first aerobically respiring cells",
      "It was made by the first photosynthetic organisms",
      "It was captured from the atmosphere of the Moon"
    ],
    correct: 0,
    answer: "The hypothesis is that Earth’s water is <strong>extraplanetary</strong>: many collisions with water-rich asteroids brought it. Isotope ratios in some meteorites are similar to those in Earth’s water. Earth’s gravity and a temperature low enough for water to condense allowed it to be kept. Living cells came later and needed water in order to exist. The Moon has almost no atmosphere."
  },
  {
    id: 13,
    type: "mcq",
    part: "1A",
    category: "B1.1 Carbohydrates and lipids",
    marks: 1,
    question: "A polysaccharide from an animal cell is made of alpha-glucose. It has 1→4 bonds in its chains and many 1→6 bonds at its branches. What is it?",
    options: [
      "Glycogen",
      "Collagen",
      "Amylose",
      "Cellulose"
    ],
    correct: 0,
    answer: "Glycogen is the storage polysaccharide of animals, found mainly in liver and muscle. The 1→6 glycosidic bonds make side branches, which give many chain ends where glucose can be added or removed quickly. Amylose is an unbranched form of starch in plants, with 1→4 bonds only. Cellulose is made of <strong>beta</strong>-glucose in straight chains. Collagen is a protein."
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
      "Y is hydrophilic and Z is hydrophobic, so the molecule is amphipathic",
      "Y is hydrophobic and Z is hydrophilic, so the molecule is amphipathic",
      "Y contains three fatty acids and Z contains phosphate",
      "Y and Z are both hydrophobic, so the molecule is insoluble in lipids"
    ],
    correct: 0,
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
      "A single ring with five carbon atoms and one oxygen atom",
      "A carbon atom attached to an amine group and a carboxyl group",
      "Four carbon rings joined together",
      "Three long hydrocarbon chains attached to glycerol"
    ],
    correct: 2,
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
      "One that the body makes from other amino acids",
      "One that the body cannot make, so it must come from food",
      "One that is found in every protein",
      "One that must be present in the active site of an enzyme"
    ],
    correct: 1,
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
      "Hydrogen bonds between the R-groups of the amino acids",
      "Ionic bonds between amine and carboxyl R-groups",
      "Disulfide bonds between cysteine R-groups",
      "Hydrogen bonds between groups in the backbone"
    ],
    correct: 3,
    answer: "Secondary structure (the alpha helix and the beta-pleated sheet) is held by hydrogen bonds at regular positions between groups in the <strong>backbone</strong>. The R-groups are not involved. Hydrogen bonds, ionic bonds and disulfide bonds between <strong>R-groups</strong> hold the tertiary structure."
  },
  {
    id: 18,
    type: "mcq",
    part: "1A",
    category: "B1.2 Proteins",
    marks: 1,
    question: "How does the structure of collagen suit its function in tendons?",
    options: [
      "Three polypeptides wound together form a rope-like molecule with high tensile strength",
      "A specific binding site allows it to act as a hormone",
      "Three polypeptides folded into a ball form a soluble molecule that is easily transported",
      "A haem group allows it to bind oxygen for muscle contraction"
    ],
    correct: 0,
    answer: "Collagen is a <strong>fibrous</strong>, structural protein. Its three polypeptides wind into a triple helix, and many of these are linked side by side, so it resists being pulled apart. That is what a tendon needs. A soluble ball describes a globular protein. Haem is in haemoglobin, and binding a specific receptor as a hormone describes insulin."
  },
  {
    id: 19,
    type: "mcq",
    part: "1A",
    category: "A1.2 Nucleic acids",
    marks: 1,
    question: "The bases in a nucleic acid are 31% adenine, 19% uracil, 28% guanine and 22% cytosine. What is it?",
    options: [
      "Single-stranded DNA",
      "Single-stranded RNA",
      "Double-stranded DNA",
      "Double-stranded RNA"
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
      "The sugar in every nucleotide is ribose",
      "Each base pair is held by the same number of hydrogen bonds",
      "The two strands run in the same direction",
      "Each base pair consists of one purine and one pyrimidine"
    ],
    correct: 3,
    answer: "Purines (A and G) have two rings and pyrimidines (C and T) have one. Pairing one of each makes every pair <strong>the same length</strong>, so the backbones stay the same distance apart. The number of hydrogen bonds is not the same: A–T has two and G–C has three. The strands are antiparallel, and the sugar in DNA is deoxyribose."
  },
  {
    id: 21,
    type: "mcq",
    part: "1A",
    category: "A1.2 Nucleic acids",
    marks: 1,
    question: "How are neighbouring nucleotides joined in one strand of DNA?",
    options: [
      "The phosphate on the 5′ carbon of one sugar is linked to the 3′ carbon of the next sugar",
      "The phosphate on the 5′ carbon of one sugar is linked to the 1′ carbon of the next sugar",
      "The 3′ carbon of one sugar is linked directly to the 3′ carbon of the next sugar",
      "The base on the 1′ carbon of one sugar is linked to the base of the next sugar"
    ],
    correct: 0,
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
      "It cuts out the whole Okazaki fragment",
      "It removes the mismatched nucleotide from the 5′ end and replaces it",
      "It changes the base in the template strand to match"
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
      "5′–CGU–3′",
      "3′–GCA–5′",
      "3′–CGU–5′",
      "3′–CGT–5′"
    ],
    correct: 2,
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
      "It is the RNA sequence where the ribosome binds",
      "It is the enzyme that separates the two strands of DNA",
      "It is the first part of the gene to be translated",
      "It is the DNA sequence where RNA polymerase binds"
    ],
    correct: 3,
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
      "A cap is added to the 5′ end, and a poly-A tail is added to the 3′ end",
      "The signal peptide is removed, disulfide bonds form, and a middle section is cut out",
      "The introns are removed, and the exons are joined by disulfide bonds",
      "Four polypeptides are joined, and a haem group is added to each"
    ],
    correct: 1,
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
      "No change, because the genetic code is universal",
      "The polypeptide becomes shorter",
      "No change, because the genetic code is degenerate",
      "All the amino acids after the mutation change"
    ],
    correct: 2,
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
      "They can occur at any position in the genome",
      "They occur mainly in genes that would help the organism to survive",
      "They occur only in genes that are being transcribed"
    ],
    correct: 1,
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
      "They transfer the gene to a plasmid and measure its length",
      "They sequence the gene in many different species",
      "They add extra copies of the gene and count the chromosomes",
      "They make the gene inoperative and observe the effects"
    ],
    correct: 3,
    answer: "In a knockout, the gene is made <strong>inoperative</strong>. If the organism, often a mouse, then lacks a feature or process, the gene is probably needed for it. Libraries of knockout organisms are available for research. Comparing sequences between species can show how conserved a gene is, but it does not use a knockout."
  },
  {
    id: 31,
    type: "mcq",
    part: "1A",
    category: "D2.2 Gene expression",
    marks: 1,
    question: "Which change is an example of epigenesis?",
    options: [
      "An extra copy of a chromosome is inherited, and more protein is made",
      "One base in a gene is replaced by another, and the protein changes",
      "A section of a chromosome is lost, and several genes are missing",
      "Chemical groups are added to DNA or histones, and gene expression changes"
    ],
    correct: 3,
    answer: "Epigenetic changes affect how genes are <strong>expressed</strong> without changing the base sequence. Examples are methylation of DNA and chemical changes to histone tails, called epigenetic tags. A base substitution is a gene mutation. Losing part of a chromosome, or having an extra one, changes the genome itself."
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
      "The base sequence of the offspring’s DNA is altered",
      "The offspring have fewer genes than their parents",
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
      "The genetic code of the bacteria depends on their food",
      "A factor in the environment can cause a gene to mutate",
      "A factor in the environment can change the expression of a gene",
      "The bacteria gain a new gene when lactose is present"
    ],
    correct: 2,
    answer: "The gene is present all the time, but it is <strong>expressed</strong> only when lactose is available. Lactose stops a protein from blocking transcription, so mRNA and then the enzyme are made. This saves energy and amino acids when there is no lactose to digest. The base sequence does not change, no gene is gained, and the genetic code is the same in nearly all organisms."
  },
  {
    id: 34,
    type: "structured",
    part: "1B",
    category: "B1.1 Carbohydrates and lipids",
    marks: 5,
    parts: [
      {
        label: "a",
        marks: 1,
        text: "State the difference between the structures of alpha-glucose and beta-glucose.",
        answer: "<ul><li>on carbon 1, the –OH group points down in alpha-glucose and up in beta-glucose <b>[1]</b></li></ul>"
      },
      {
        label: "b",
        marks: 4,
        text: "Compare and contrast the structure and function of starch and cellulose.",
        answer: "<p>At least one similarity (any of these):</p><ul><li>both are polysaccharides / polymers made of glucose <b>[1]</b></li><li>both have 1→4 glycosidic bonds, formed by condensation <b>[1]</b></li><li>both are made by plants <b>[1]</b></li></ul><p>At least one difference (any of these):</p><ul><li>starch is made of alpha-glucose and cellulose of beta-glucose <b>[1]</b></li><li>starch chains are coiled, and branched in amylopectin; cellulose chains are straight and unbranched <b>[1]</b></li><li>cellulose chains are held side by side by hydrogen bonds in strong microfibrils; starch molecules are compact <b>[1]</b></li><li>starch stores energy, while cellulose gives strength to the cell wall <b>[1]</b></li></ul><p>Four marks at most. <strong>Exam tip:</strong> write each difference as one sentence that mentions both molecules.</p>"
      }
    ]
  },
  {
    id: 35,
    type: "structured",
    part: "1B",
    category: "D1.2 Protein synthesis",
    marks: 6,
    parts: [
      {
        label: "a",
        marks: 2,
        text: "Outline the role of tRNA in translation.",
        answer: "<p>Any two of:</p><ul><li>each tRNA carries a specific amino acid to the ribosome <b>[1]</b></li><li>it has an anticodon of three bases <b>[1]</b></li><li>the anticodon binds to the complementary codon on the mRNA, so the amino acid is added in the right position <b>[1]</b></li></ul>"
      },
      {
        label: "b",
        marks: 4,
        text: "Explain how mRNA is modified after transcription in eukaryotes, and why this is important.",
        answer: "<p>Any four of:</p><ul><li>introns (non-coding sequences) are removed <b>[1]</b></li><li>exons are joined together / spliced to make mature mRNA <b>[1]</b></li><li>a cap is added to the 5′ end <b>[1]</b></li><li>a poly-A tail is added to the 3′ end <b>[1]</b></li><li>the cap and the tail protect the mRNA from being broken down / make it more stable <b>[1]</b></li><li>exons can be joined in different combinations (alternative splicing), so one gene can produce several proteins <b>[1]</b></li></ul><p>For full marks, include at least one reason why the changes matter.</p>"
      }
    ]
  },
  {
    id: 36,
    type: "structured",
    part: "1B",
    category: "A1.1 Water",
    marks: 4,
    parts: [
      {
        label: "a",
        marks: 4,
        text: "Explain how the physical properties of water affect an animal, such as a seal or a diving bird, that lives in both air and water.",
        answer: "<p>Any four of:</p><ul><li>water is much denser than air, so it gives buoyancy, which supports the body / lets the animal float with little effort <b>[1]</b></li><li>buoyancy makes diving harder; for example, the black-throated loon has more solid bones than most birds, which reduces its buoyancy <b>[1]</b></li><li>water is more viscous than air, so there is more resistance to movement; a streamlined body reduces this <b>[1]</b></li><li>flippers or webbed feet push against the water <b>[1]</b></li><li>water has a higher thermal conductivity than air, so heat is lost faster; blubber or waterproof feathers insulate the body <b>[1]</b></li><li>water has a high specific heat capacity, so its temperature is more stable than that of air <b>[1]</b></li></ul><p><strong>Exam tip:</strong> name the property first, then give its consequence for the animal. A list of properties alone does not explain anything.</p>"
      }
    ]
  },
  {
    id: 37,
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
