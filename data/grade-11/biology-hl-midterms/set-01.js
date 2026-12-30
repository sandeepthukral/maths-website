var PAPER = {
  title: "Mock midterm 1 — 33 multiple choice, open response and data analysis (63 marks)",
  minutes: 90
};

var QUESTIONS = [
  {
    id: 1,
    type: "mcq",
    part: "1A",
    category: "Statistics",
    marks: 1,
    question: "The box plots show the lengths of leaves collected in the shade and in the sun. What is the interquartile range (IQR) of the leaves from the shade?",
    diagram: "data/grade-11/biology-hl-midterms/img/set-01-box.svg",
    diagramAlt: "Two horizontal box plots of leaf length in millimetres on a scale from 0 to 80. Shade: whiskers 20 and 60, box from 30 to 45, line at 35. Sun: whiskers 35 and 75, box from 45 to 60, line at 55.",
    options: [
      "15 mm",
      "35 mm",
      "40 mm",
      "45 mm"
    ],
    correct: 0,
    answer: "The box runs from the lower quartile (Q1 = 30 mm) to the upper quartile (Q3 = 45 mm), so IQR = 45 − 30 = <strong>15 mm</strong>. It is the spread of the middle 50% of the data. 35 mm is the median (the line inside the box), 40 mm is the range (60 − 20) and 45 mm is Q3 on its own."
  },
  {
    id: 2,
    type: "mcq",
    part: "1A",
    category: "Statistics",
    marks: 1,
    question: "A <em>t</em>-test compares the mean mass of two groups of seedlings, using a significance level of 0.05. The result is <em>p</em> = 0.02. What can be concluded?",
    options: [
      "There is a 2% chance that the null hypothesis is true",
      "The null hypothesis is rejected, because <em>p</em> is smaller than 0.05",
      "98% of the seedlings in one group are heavier than those in the other group",
      "The null hypothesis is not rejected, because <em>p</em> is smaller than 0.05"
    ],
    correct: 1,
    answer: "0.02 is <strong>less</strong> than 0.05, so the null hypothesis (“there is no significant difference between the means”) is rejected. If there were really no difference, a result at least this large would be expected by chance only 2% of the time. That is not the same as saying that the null hypothesis has a 2% chance of being true. The <em>p</em>-value also says nothing about the percentage of individual seedlings that differ."
  },
  {
    id: 3,
    type: "mcq",
    part: "1A",
    category: "Statistics",
    marks: 1,
    question: "Two normally distributed populations, P and Q, both have a mean height of 30 cm. The standard deviation is 2 cm in P and 6 cm in Q. Which statement is correct?",
    options: [
      "About 68% of the heights in Q lie between 24 cm and 36 cm",
      "The sample from Q must be three times as large as the sample from P",
      "The means of P and Q are significantly different",
      "About 95% of the heights in P lie between 28 cm and 32 cm"
    ],
    correct: 0,
    answer: "In a normal distribution about 68% of values lie within ±1 standard deviation of the mean and about 95% within ±2. For Q, 30 ± 6 gives 24–36 cm. For P, 28–32 cm is only ±1 standard deviation, so it contains about 68%, not 95%. The means are identical, and standard deviation measures spread, not sample size."
  },
  {
    id: 4,
    type: "mcq",
    part: "1A",
    category: "A3.1 Diversity of organisms",
    marks: 1,
    question: "Which two species are most closely related, judging only from their binomial names?",
    options: [
      "<em>Ursus arctos</em> and <em>Ursus maritimus</em>",
      "<em>Morus alba</em> and <em>Quercus alba</em>",
      "<em>Turdus migratorius</em> and <em>Ectopistes migratorius</em>",
      "<em>Ursus arctos</em> and <em>Helarctos malayanus</em>"
    ],
    correct: 0,
    answer: "The first word of a binomial is the <strong>genus</strong>. Two species in the same genus (<em>Ursus</em>) are more closely related than species in different genera. The second word only identifies the species within its genus. It is often descriptive (<em>alba</em> means white), so sharing it does not show a relationship: <em>Morus alba</em> is a mulberry and <em>Quercus alba</em> is an oak."
  },
  {
    id: 5,
    type: "mcq",
    part: "1A",
    category: "A3.1 Diversity of organisms",
    marks: 1,
    question: "Humans have 46 chromosomes and chimpanzees have 48. Which evidence supports the hypothesis that human chromosome 2 formed by fusion of two ancestral chromosomes?",
    options: [
      "Its genes do not match genes on any chimpanzee chromosome",
      "It is the shortest chromosome in the human karyogram",
      "It has telomere-like sequences near its middle",
      "It is the only human chromosome without a centromere"
    ],
    correct: 2,
    answer: "Telomeres normally occur only at the <strong>ends</strong> of chromosomes, so telomere sequences in the middle suggest that two ends joined. Chromosome 2 also has the remains of a second, inactive centromere, as expected because each original chromosome had one. The banding pattern and genes of chromosome 2 <strong>do</strong> match two chimpanzee chromosomes (12 and 13). It has one working centromere, and it is one of the longest human chromosomes."
  },
  {
    id: 6,
    type: "mcq",
    part: "1A",
    category: "A3.1 Diversity of organisms",
    marks: 1,
    question: "Why is the biological species concept difficult to apply to bacteria?",
    options: [
      "Their DNA is circular, so it cannot be compared between species",
      "They show no genetic variation within a population",
      "They all have the same chromosome number",
      "They reproduce asexually and can transfer genes to other species"
    ],
    correct: 3,
    answer: "The biological species concept defines a species as a group of organisms that can <strong>interbreed</strong> and produce fertile offspring. Bacteria do not interbreed: they divide by binary fission. Horizontal gene transfer also moves genes between unrelated bacteria, which blurs the boundaries. Bacteria do vary genetically (by mutation, for example), and circular DNA can be sequenced and compared like any other DNA."
  },
  {
    id: 7,
    type: "mcq",
    part: "1A",
    category: "A3.2 Classification and cladistics",
    marks: 1,
    question: "The cladogram shows six species. Which node represents the most recent common ancestor of species II and species V?",
    diagram: "data/grade-11/biology-hl-midterms/img/set-01-nodes.svg",
    diagramAlt: "Horizontal cladogram of species I to VI. Node Y joins I and II. Node X joins Y and III. Node Z joins IV with the branch leading to V and VI. Node W joins X and Z.",
    options: [
      "W",
      "X",
      "Y",
      "Z"
    ],
    correct: 0,
    answer: "Trace the branches back from II and from V until they meet. II goes back through Y and X, and V goes back through Z. The two lines meet only at <strong>W</strong>, the root of this cladogram. X is the common ancestor of I, II and III only, Y of I and II only, and Z of IV, V and VI only. A node is a <strong>hypothetical</strong> common ancestor, not a living species."
  },
  {
    id: 8,
    type: "mcq",
    part: "1A",
    category: "A3.2 Classification and cladistics",
    marks: 1,
    question: "In a certain gene, two separate lineages build up 3 base differences per million years. Species X and Y differ by 24 bases. Species X and Z differ by 60 bases. How much earlier did the X and Z lineages split than the X and Y lineages?",
    options: [
      "8 million years",
      "12 million years",
      "20 million years",
      "36 million years"
    ],
    correct: 1,
    answer: "This uses the molecular clock. X and Y split 24 ÷ 3 = 8 million years ago. X and Z split 60 ÷ 3 = 20 million years ago. The difference is 20 − 8 = <strong>12 million years</strong>. 8 and 20 are the times of the two splits, not the gap between them, and 36 is the difference in the number of bases."
  },
  {
    id: 9,
    type: "mcq",
    part: "1A",
    category: "A3.2 Classification and cladistics",
    marks: 1,
    question: "Comparing ribosomal RNA base sequences led to a change in classification in 1977. What was the change?",
    options: [
      "Fungi were moved into the same domain as bacteria",
      "Eukaryotes were divided into plants and animals",
      "Prokaryotes were divided into two domains",
      "Viruses were placed in a domain of their own"
    ],
    correct: 2,
    answer: "rRNA sequences showed that prokaryotes consist of two groups that differ from each other as much as they differ from eukaryotes. This led to three domains: Bacteria, Archaea and Eukarya. Viruses have no ribosomes, so they have no rRNA and are not in any domain. Fungi are eukaryotes."
  },
  {
    id: 10,
    type: "mcq",
    part: "1A",
    category: "A1.1 Water",
    marks: 1,
    question: "A water strider can stand on the surface of a pond. Which property of water makes this possible, and what causes that property?",
    options: [
      "Cohesion, caused by covalent bonds within water molecules",
      "High specific heat capacity, caused by hydrogen bonds between water molecules",
      "Cohesion, caused by hydrogen bonds between water molecules",
      "Adhesion, caused by hydrogen bonds between water and the insect’s legs"
    ],
    correct: 2,
    answer: "Water molecules at the surface are held together by hydrogen bonds. This cohesion produces <strong>surface tension</strong>, which resists being broken by a light insect. The covalent bonds are inside each molecule, so they do not hold different molecules together. The insect’s legs are hydrophobic: if water adhered to them, the legs would be wetted and sink. Specific heat capacity is about temperature change, not support."
  },
  {
    id: 11,
    type: "mcq",
    part: "1A",
    category: "A1.1 Water",
    marks: 1,
    question: "A ringed seal loses heat faster in water at 2 °C than in still air at 2 °C. Which physical property explains this?",
    options: [
      "Water has a lower specific heat capacity than air",
      "Water provides more buoyancy than air",
      "Water has a lower viscosity than air",
      "Water has a higher thermal conductivity than air"
    ],
    correct: 3,
    answer: "Thermal conductivity is how quickly heat passes through a material. It is much higher in water than in air, so heat leaves the body faster, and thick blubber is needed as insulation. Water has a <strong>higher</strong> specific heat capacity and a <strong>higher</strong> viscosity than air, so those two statements are false. Water does give more buoyancy, but buoyancy supports the body and does not affect heat loss."
  },
  {
    id: 12,
    type: "mcq",
    part: "1A",
    category: "A1.1 Water",
    marks: 1,
    question: "What is meant by the “Goldilocks zone” around a star?",
    options: [
      "The region in which planets have the same mass as Earth",
      "The region from which asteroids delivered water to Earth",
      "The range of distances at which planets have oxygen in the atmosphere",
      "The range of distances at which a planet could have liquid water"
    ],
    correct: 3,
    answer: "The habitable or “Goldilocks” zone is neither too hot (water would boil away) nor too cold (all water would freeze), so liquid water could exist on a planet’s surface. It is used in the search for extraterrestrial life because life as we know it needs liquid water. It is defined by temperature, not by oxygen or by a planet’s mass."
  },
  {
    id: 13,
    type: "mcq",
    part: "1A",
    category: "B1.1 Carbohydrates and lipids",
    marks: 1,
    question: "The diagram shows a monosaccharide. Which polysaccharide is made from this monomer?",
    diagram: "data/grade-11/biology-hl-midterms/img/set-01-sugar.svg",
    diagramAlt: "Ring diagram of a hexose sugar with numbered carbon atoms. On carbon 1 the OH group points up and the H points down.",
    options: [
      "Amylose",
      "Amylopectin",
      "Cellulose",
      "Glycogen"
    ],
    correct: 2,
    answer: "On carbon 1 (the right-hand side of the ring) the –OH group points <strong>up</strong>, so this is beta-glucose (β-glucose). Cellulose is made of β-glucose. In alpha-glucose the –OH on carbon 1 points down. Amylose and amylopectin (the two forms of starch) and glycogen are all made of α-glucose."
  },
  {
    id: 14,
    type: "mcq",
    part: "1A",
    category: "B1.1 Carbohydrates and lipids",
    marks: 1,
    question: "An unbranched polysaccharide is built from 500 glucose molecules. How many molecules of water are released?",
    options: [
      "1",
      "499",
      "500",
      "501"
    ],
    correct: 1,
    answer: "Each glycosidic bond forms in a condensation reaction that releases one water molecule. Joining 500 monomers in one unbranched chain needs 499 bonds, one fewer than the number of monomers, so 499 water molecules are released. Hydrolysing the chain completely would use 499 water molecules."
  },
  {
    id: 15,
    type: "mcq",
    part: "1A",
    category: "B1.1 Carbohydrates and lipids",
    marks: 1,
    question: "What makes triglycerides better than glycogen for long-term energy storage in animals?",
    options: [
      "They release more energy per gram and do not affect osmosis",
      "They can be hydrolysed directly into glucose",
      "They are more soluble, so they are transported faster in blood",
      "They contain more oxygen per gram, so more energy is released"
    ],
    correct: 0,
    answer: "Lipids release about twice as much energy per gram as carbohydrates. They are hydrophobic, so they do not draw water into cells, and the stores are lighter. They are <strong>insoluble</strong> in water. Hydrolysis gives fatty acids and glycerol, not glucose. Lipids contain <strong>less</strong> oxygen per gram: they are more reduced, which is why they release more energy when oxidised."
  },
  {
    id: 16,
    type: "mcq",
    part: "1A",
    category: "B1.2 Proteins",
    marks: 1,
    question: "How is a peptide bond formed?",
    options: [
      "The amine groups of two amino acids react together, releasing water",
      "The carboxyl group of one amino acid reacts with the amine group of another, releasing water",
      "The R-group of one amino acid reacts with the R-group of another, releasing water",
      "The carboxyl group of one amino acid reacts with the amine group of another, using water"
    ],
    correct: 1,
    answer: "A peptide bond is a C–N bond made by <strong>condensation</strong> between the –COOH of one amino acid and the –NH₂ of the next. One water molecule is released. Using water is hydrolysis, which breaks the bond. R-groups are not involved in the peptide bond: they interact later, when the polypeptide folds."
  },
  {
    id: 17,
    type: "mcq",
    part: "1A",
    category: "B1.2 Proteins",
    marks: 1,
    question: "A strong acid is added to a solution of a globular protein. Which interactions are disrupted most directly by the change in charge on the R-groups?",
    options: [
      "Disulfide bonds",
      "Peptide bonds",
      "Hydrophobic interactions",
      "Ionic bonds"
    ],
    correct: 3,
    answer: "Extra H⁺ ions bind to negatively charged R-groups such as –COO⁻ and remove their charge. Ionic bonds need oppositely charged R-groups, so they break and the tertiary structure changes: the protein is denatured. Peptide bonds and disulfide bonds are covalent and are not broken in this way. Hydrophobic interactions are between uncharged, non-polar R-groups."
  },
  {
    id: 18,
    type: "mcq",
    part: "1A",
    category: "B1.2 Proteins",
    marks: 1,
    question: "Which row describes haemoglobin?",
    options: [
      "Shape: globular | Polypeptides: 4 | Conjugated: yes",
      "Shape: globular | Polypeptides: 2 | Conjugated: no",
      "Shape: fibrous | Polypeptides: 3 | Conjugated: no",
      "Shape: fibrous | Polypeptides: 4 | Conjugated: yes"
    ],
    correct: 0,
    answer: "Haemoglobin is a rounded (globular), soluble protein with quaternary structure: four polypeptides. It is <strong>conjugated</strong> because each polypeptide holds a non-polypeptide haem group, which contains iron. The fibrous protein with three polypeptides is collagen. The globular protein with two polypeptides and no non-polypeptide part is insulin."
  },
  {
    id: 19,
    type: "mcq",
    part: "1A",
    category: "A1.2 Nucleic acids",
    marks: 1,
    question: "In a sample of double-stranded DNA, 22% of the bases are adenine. What percentage are cytosine?",
    options: [
      "22%",
      "28%",
      "44%",
      "56%"
    ],
    correct: 1,
    answer: "In double-stranded DNA, A pairs with T, so T is also 22% and A + T = 44%. The other 56% is G + C, shared equally because G pairs with C. So cytosine is 56 ÷ 2 = <strong>28%</strong>."
  },
  {
    id: 20,
    type: "mcq",
    part: "1A",
    category: "A1.2 Nucleic acids",
    marks: 1,
    question: "Hershey and Chase grew viruses in either <sup>32</sup>P (which labels DNA) or <sup>35</sup>S (which labels protein). The viruses infected bacteria. The mixture was blended and centrifuged, so that the bacteria formed a pellet. Where was most of the radioactivity found?",
    options: [
      "<sup>32</sup>P in the pellet and <sup>35</sup>S in the liquid",
      "<sup>32</sup>P in the liquid and <sup>35</sup>S in the pellet",
      "Both <sup>32</sup>P and <sup>35</sup>S in the pellet",
      "Both <sup>32</sup>P and <sup>35</sup>S in the liquid"
    ],
    correct: 0,
    answer: "The virus injects its DNA into the bacterium and the protein coat stays outside. Blending knocks the coats off. The bacteria, with the <sup>32</sup>P-labelled DNA inside them, sink to form the pellet. The light <sup>35</sup>S-labelled protein coats stay in the liquid (the supernatant). This showed that DNA, not protein, is the genetic material."
  },
  {
    id: 21,
    type: "mcq",
    part: "1A",
    category: "A1.2 Nucleic acids",
    marks: 1,
    question: "What is the structure of a nucleosome?",
    options: [
      "DNA wrapped around a core of eight ribosomes",
      "A ring of DNA that is not attached to protein",
      "DNA wrapped around a core of eight histone proteins",
      "RNA wrapped around a single histone protein"
    ],
    correct: 2,
    answer: "In eukaryotes, DNA is wound around a core of <strong>eight</strong> histone proteins. A further histone (H1) helps to hold the DNA in place, and linker DNA joins one nucleosome to the next. Nucleosomes help to pack DNA into chromosomes. DNA that is not attached to histones, often in a ring, is typical of bacteria."
  },
  {
    id: 22,
    type: "mcq",
    part: "1A",
    category: "D1.1 DNA replication",
    marks: 1,
    question: "Bacteria with only “heavy” <sup>15</sup>N in their DNA are moved to a medium with only “light” <sup>14</sup>N. Their DNA replicates twice. What DNA molecules are present?",
    options: [
      "Half are heavy and half are light",
      "One quarter are heavy and three quarters are light",
      "All are hybrid (one heavy and one light strand)",
      "Half are hybrid (one heavy and one light strand) and half are light"
    ],
    correct: 3,
    answer: "Replication is <strong>semi-conservative</strong>: each new molecule keeps one original strand. After one replication, every molecule is hybrid. In the second replication, each hybrid separates and both strands get a new light partner. One product is hybrid and the other is light, so the ratio is 1 : 1. Fully heavy DNA cannot remain, because both original strands were separated in the first replication."
  },
  {
    id: 23,
    type: "mcq",
    part: "1A",
    category: "D1.1 DNA replication",
    marks: 1,
    question: "The diagram shows DNA profiles of a mother, her child and four men. Which man could be the child’s biological father?",
    diagram: "data/grade-11/biology-hl-midterms/img/set-01-gel1.svg",
    diagramAlt: "Gel with six lanes labelled mother, child, man 1, man 2, man 3 and man 4. Each lane has several bands at different distances from the wells.",
    options: [
      "Man 1",
      "Man 2",
      "Man 3",
      "Man 4"
    ],
    correct: 2,
    answer: "Every band in the child’s profile must come from one of the parents. First cross out the child’s bands that match the mother. <strong>Three</strong> bands are left, and all of them must be in the father’s profile. Only Man 3 has all three. Men 1, 2 and 4 each have two of the three, so they are ruled out. The more bands (markers) are compared, the smaller the chance of a false match."
  },
  {
    id: 24,
    type: "mcq",
    part: "1A",
    category: "D1.1 DNA replication",
    marks: 1,
    question: "The diagram shows a replication fork. Which row identifies X, Y and Z?",
    diagram: "data/grade-11/biology-hl-midterms/img/set-01-fork.svg",
    diagramAlt: "Replication fork moving to the right. The upper template strand is labelled 3 prime at the left. A continuous new strand beside it is labelled X. The lower template strand has several short new pieces beside it, one labelled Y. The left end of the lower template strand is labelled Z and its right end is labelled 3 prime.",
    options: [
      "X: Okazaki fragment | Y: leading strand | Z: 3′ end",
      "X: leading strand | Y: Okazaki fragment | Z: 5′ end",
      "X: leading strand | Y: Okazaki fragment | Z: 3′ end",
      "X: lagging strand | Y: RNA primer | Z: 5′ end"
    ],
    correct: 1,
    answer: "X is made in one piece <strong>towards</strong> the fork, so it is the leading strand. Y is one of several short pieces made <strong>away from</strong> the fork, so it is an Okazaki fragment on the lagging strand. The two template strands are antiparallel. The lower template strand ends in 3′ on the right, so its other end, Z, must be the <strong>5′ end</strong>. Primers are much shorter than Okazaki fragments and are made of RNA."
  },
  {
    id: 25,
    type: "mcq",
    part: "1A",
    category: "D1.2 Protein synthesis",
    marks: 1,
    question: "Part of the template strand of a gene is 3′–TAC CGA TTT ACC ATT–5′. Some mRNA codons are: AUG = Met, GCU = Ala, AAA = Lys, UGG = Trp, UAC = Tyr, CGA = Arg, UUU = Phe, ACC = Thr, UAA = stop. Which amino acid sequence is produced?",
    options: [
      "Tyr–Arg–Phe–Thr",
      "Trp–Lys–Ala–Met",
      "Met–Arg–Lys–Thr",
      "Met–Ala–Lys–Trp"
    ],
    correct: 3,
    answer: "First transcribe the template strand using complementary base pairs (A–U, T–A, C–G, G–C). The mRNA is 5′–AUG GCU AAA UGG UAA–3′. Then read the codons: Met, Ala, Lys, Trp, stop. The stop codon adds no amino acid. Tyr–Arg–Phe–Thr is what you get by mistake if you read the <strong>template DNA</strong> as if it were mRNA. Trp–Lys–Ala–Met is the correct sequence read backwards."
  },
  {
    id: 26,
    type: "mcq",
    part: "1A",
    category: "D1.2 Protein synthesis",
    marks: 1,
    question: "The diagram shows the pre-mRNA of a gene. All of the exons are joined in the mature mRNA. The start codon is at the beginning of exon 1 and the stop codon is at the end of exon 3. How many amino acids are in the polypeptide when it is first made?",
    diagram: "data/grade-11/biology-hl-midterms/img/set-01-splice.svg",
    diagramAlt: "Pre-mRNA drawn from 5 prime to 3 prime: exon 1, 150 nucleotides; intron 1, 200; exon 2, 90; intron 2, 300; exon 3, 60.",
    options: [
      "99",
      "100",
      "266",
      "300"
    ],
    correct: 0,
    answer: "Introns are removed, so only the exons count: 150 + 90 + 60 = 300 nucleotides. That is 300 ÷ 3 = 100 codons. The last codon is a stop codon, which does not code for an amino acid, so there are <strong>99</strong> amino acids. 100 forgets the stop codon, 266 includes the introns (800 ÷ 3), and 300 forgets that three nucleotides make one codon."
  },
  {
    id: 27,
    type: "mcq",
    part: "1A",
    category: "D1.2 Protein synthesis",
    marks: 1,
    question: "What happens first during the initiation of translation in eukaryotes?",
    options: [
      "The small ribosomal subunit attaches to the 5′ end of the mRNA",
      "A tRNA binds to the stop codon",
      "The large ribosomal subunit attaches to the 3′ end of the mRNA",
      "A peptide bond forms between the first two amino acids"
    ],
    correct: 0,
    answer: "The small subunit carries the initiator tRNA (with methionine). It binds near the 5′ end of the mRNA and moves along until it reaches the start codon, AUG. Only then does the <strong>large</strong> subunit join. The second tRNA enters after that, and the first peptide bond forms during elongation. Reaching a stop codon ends translation. It is recognised by a release factor, not by a tRNA."
  },
  {
    id: 28,
    type: "mcq",
    part: "1A",
    category: "D1.3 Mutation and gene editing",
    marks: 1,
    question: "Which mutation is most likely to make a polypeptide non-functional?",
    options: [
      "Substitution of the third base of a codon near the start",
      "Substitution of one base inside an intron",
      "Deletion of three bases near the end of the coding sequence",
      "Deletion of one base near the start of the coding sequence"
    ],
    correct: 3,
    answer: "Deleting one base shifts the reading frame, so <strong>every codon after it</strong> changes. This is a frameshift, and the earlier it happens, the more of the polypeptide is altered. An early stop codon is also likely. Deleting three bases removes about one amino acid without shifting the frame. Changing the third base of a codon often gives the same amino acid because the code is degenerate. Introns are usually removed before translation."
  },
  {
    id: 29,
    type: "mcq",
    part: "1A",
    category: "D1.3 Mutation and gene editing",
    marks: 1,
    question: "Ultraviolet light causes a mutation in one skin cell of an adult. What is a possible consequence?",
    options: [
      "The mutation will be repaired in the children but not in the person",
      "The mutation will be passed on to half of the person’s children",
      "The mutation will spread to every cell of the person’s body",
      "The cell may form a tumour, but children will not inherit the mutation"
    ],
    correct: 3,
    answer: "A skin cell is a <strong>somatic</strong> (body) cell. The mutation is passed only to cells formed from it by mitosis. If genes that control the cell cycle are affected, a tumour may form. Only mutations in <strong>germ</strong> cells, which produce gametes, can be inherited."
  },
  {
    id: 30,
    type: "mcq",
    part: "1A",
    category: "D1.3 Mutation and gene editing",
    marks: 1,
    question: "What is the role of the guide RNA in CRISPR–Cas9 gene editing?",
    options: [
      "It joins the cut ends of the DNA together",
      "It is translated to produce the Cas9 enzyme",
      "It pairs with the target DNA sequence and brings Cas9 to it",
      "It binds to the target DNA sequence and cuts both of its strands"
    ],
    correct: 2,
    answer: "The guide RNA contains a sequence complementary to the target DNA, so it leads Cas9 to the right place by base pairing. <strong>Cas9</strong> is the enzyme that cuts both strands. The cell’s own repair enzymes join the cut ends, and this is when the gene can be knocked out or changed. The guide RNA is not translated."
  },
  {
    id: 31,
    type: "mcq",
    part: "1A",
    category: "D2.2 Gene expression",
    marks: 1,
    question: "A plant was kept in the cold for 8 weeks. The graph shows the methylation of the promoter of one gene, and the amount of its mRNA, before and after. Which conclusion fits the data?",
    diagram: "data/grade-11/biology-hl-midterms/img/set-01-cold.svg",
    diagramAlt: "Bar chart. Before cold: promoter methylation 15 percent, mRNA 90 percent. After 8 weeks of cold: promoter methylation 70 percent, mRNA 20 percent.",
    options: [
      "The cold increased translation of the mRNA",
      "The cold changed the base sequence of the promoter",
      "Methylation of the promoter reduced transcription of the gene",
      "Methylation of the promoter increased transcription of the gene"
    ],
    correct: 2,
    answer: "Methylation rose from 15% to 70% while mRNA fell from 90% to 20%. Methylation of cytosine in a promoter <strong>represses transcription</strong>, so less mRNA is made. This is an epigenetic change: the base sequence stays the same. The graph shows mRNA, not protein, so it gives no direct information about translation, and less mRNA would normally mean less translation."
  },
  {
    id: 32,
    type: "mcq",
    part: "1A",
    category: "D2.2 Gene expression",
    marks: 1,
    question: "A liver cell and a nerve cell come from the same person. Which statement about them is correct?",
    options: [
      "They have the same genome and transcriptome, but different proteomes",
      "They have the same genome, but different transcriptomes and proteomes",
      "They have different genomes, transcriptomes and proteomes",
      "They have different genomes, but the same proteome"
    ],
    correct: 1,
    answer: "Both cells came from the same zygote by mitosis, so they have the same <strong>genome</strong> (all the DNA). Different genes are switched on in each cell, so the <strong>transcriptome</strong> (all the RNA made) differs, and so does the <strong>proteome</strong> (all the proteins made). This is what makes the cells specialised."
  },
  {
    id: 33,
    type: "mcq",
    part: "1A",
    category: "D2.2 Gene expression",
    marks: 1,
    question: "A protein binds to DNA near a gene and stops RNA polymerase from binding to the promoter. What is the effect?",
    options: [
      "The mRNA of the gene is broken down faster",
      "Less mRNA is transcribed from the gene",
      "The gene is copied more often in DNA replication",
      "The base sequence of the gene changes"
    ],
    correct: 1,
    answer: "Proteins that bind to DNA can regulate <strong>transcription</strong>. Some (activators) help RNA polymerase to bind and others (repressors) block it. If RNA polymerase cannot bind to the promoter, little or no mRNA is made, so less protein is made. Breaking down mRNA is a different way to control expression, which acts <strong>after</strong> transcription. Binding a protein does not change the base sequence."
  },
  {
    id: 34,
    type: "structured",
    part: "1B",
    category: "A1.1 Water",
    marks: 3,
    parts: [
      {
        label: "a",
        marks: 2,
        text: "Draw two water molecules and the hydrogen bond between them. Show the partial charges.",
        answerDiagram: "data/grade-11/biology-hl-midterms/img/set-01-waterans.svg",
        answerDiagramAlt: "Two water molecules with partial charges. A dashed line labelled hydrogen bond joins a hydrogen of the first molecule to the oxygen of the second",
        answer: "<ul><li>two molecules, each with one O joined to two H by solid lines (covalent bonds), with δ− on each O and δ+ on each H <b>[1]</b></li><li>a dashed line, labelled as a hydrogen bond, from an H of one molecule to the O of the <strong>other</strong> molecule <b>[1]</b></li></ul><p><strong>Exam tip:</strong> “draw” means use a pencil and add labels.</p>"
      },
      {
        label: "b",
        marks: 1,
        text: "Outline how cohesion helps water to move up a plant.",
        answer: "<ul><li>hydrogen bonds hold the water molecules together, so the column of water in the xylem does not break when it is pulled up (under tension) <b>[1]</b></li></ul>"
      }
    ]
  },
  {
    id: 35,
    type: "structured",
    part: "1B",
    category: "B1.2 Proteins",
    marks: 3,
    parts: [
      {
        label: "a",
        marks: 3,
        text: "Explain how replacing one amino acid in an enzyme could prevent the enzyme from working.",
        answer: "<p>Any three of:</p><ul><li>the primary structure (sequence of amino acids) is changed <b>[1]</b></li><li>the new amino acid has a different R-group, for example hydrophobic instead of charged <b>[1]</b></li><li>different or fewer bonds form between R-groups: hydrogen bonds, ionic bonds, disulfide bonds or hydrophobic interactions <b>[1]</b></li><li>the tertiary structure / three-dimensional shape changes <b>[1]</b></li><li>the active site changes shape, so the substrate no longer binds <b>[1]</b></li></ul><p><strong>Exam tip:</strong> “explain” needs a chain of cause and effect. Go from sequence, to R-group, to bonds, to shape, to function.</p>"
      }
    ]
  },
  {
    id: 36,
    type: "structured",
    part: "1B",
    category: "D1.1 DNA replication",
    marks: 3,
    parts: [
      {
        label: "a",
        marks: 1,
        text: "State what is meant by semi-conservative replication.",
        answer: "<ul><li>each new DNA molecule has one strand from the original molecule and one newly made strand <b>[1]</b></li></ul>"
      },
      {
        label: "b",
        marks: 2,
        text: "Explain why the leading strand and the lagging strand are replicated differently.",
        answer: "<ul><li>the two template strands are antiparallel <b>[1]</b></li><li>DNA polymerase III can add nucleotides only to the 3′ end (works only 5′ to 3′), so one new strand is made continuously towards the fork and the other in short fragments away from it <b>[1]</b></li></ul><p><strong>Exam tip:</strong> saying only that one strand is continuous and the other is not <em>describes</em> the difference. You need the reason as well.</p>"
      }
    ]
  },
  {
    id: 37,
    type: "structured",
    part: "1B",
    category: "A3.2 Classification and cladistics",
    marks: 2,
    parts: [
      {
        label: "a",
        marks: 1,
        text: "Define the term <em>clade</em>.",
        answer: "<ul><li>a group containing a common ancestor and all of its descendants <b>[1]</b></li></ul><p>The word “all” matters. A group that leaves out some descendants is not a clade.</p>"
      },
      {
        label: "b",
        marks: 1,
        text: "Outline one advantage of classifying organisms according to their evolutionary relationships.",
        answer: "<p>Any one of:</p><ul><li>members of a clade share characteristics from a common ancestor, so the characteristics of a newly found member can be predicted <b>[1]</b></li><li>it avoids grouping unrelated species that look similar because of convergent evolution <b>[1]</b></li></ul>"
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
        text: "The resting heart rate of 15 students was measured. The same 15 students then trained for six weeks and were measured again. Explain whether a paired or an independent <em>t</em>-test should be used to compare the means.",
        answer: "<ul><li>a paired <em>t</em>-test <b>[1]</b></li><li>because the two sets of data come from the same individuals, so each “before” value is matched with an “after” value <b>[1]</b></li></ul><p>An independent <em>t</em>-test is for two separate groups, such as 15 students who trained and 15 different students who did not.</p>"
      }
    ]
  },
  {
    id: 39,
    type: "structured",
    part: "1B",
    category: "D1.3 Mutation and gene editing",
    marks: 2,
    parts: [
      {
        label: "a",
        marks: 2,
        text: "Explain how a base substitution in the coding sequence of a gene may have no effect on the polypeptide.",
        answer: "<ul><li>the genetic code is degenerate: several codons code for the same amino acid <b>[1]</b></li><li>so the new codon may code for the same amino acid, and the amino acid sequence does not change <b>[1]</b></li></ul>"
      }
    ]
  },
  {
    id: 40,
    type: "structured",
    part: "2",
    category: "Data analysis",
    marks: 15,
    question: "<p>Blue mussels live attached to rocks on the seashore. <strong>High-shore</strong> mussels are out of the water for many hours each day and can become very warm. <strong>Low-shore</strong> mussels are nearly always under water.</p><p>HSP70 is a protein that binds to partly unfolded polypeptides. Researchers kept mussels from both places at 18 °C for four weeks, and then exposed groups of ten to different temperatures for two hours. They measured the amount of <em>HSP70</em> mRNA in the gills. Error bars show ±1 standard deviation.</p>",
    diagram: "data/grade-11/biology-hl-midterms/img/set-01-data1.svg",
    diagramAlt: "Bar chart of relative HSP70 mRNA at 18, 22, 26, 30 and 34 degrees Celsius for low-shore and high-shore mussels, with error bars",
    note: "The data in this question were invented for practice.",
    parts: [
      {
        label: "a",
        marks: 1,
        text: "State the temperature at which <em>HSP70</em> mRNA was highest in low-shore mussels.",
        answer: "<ul><li>30 °C <b>[1]</b> (the unit is needed)</li></ul>"
      },
      {
        label: "b",
        marks: 2,
        text: "Calculate the percentage increase in <em>HSP70</em> mRNA in low-shore mussels between 26 °C and 30 °C. Show your working.",
        answer: "<ul><li>readings of 3.5 and 8.0, and the correct method: (8.0 − 3.5) ÷ 3.5 × 100 <b>[1]</b></li><li>= 129% <b>[1]</b> (accept 115–145%, depending on your readings)</li></ul><p><strong>Common mistake:</strong> dividing by the final value (8.0) instead of the starting value (3.5).</p>"
      },
      {
        label: "c",
        marks: 3,
        text: "Compare and contrast the effect of temperature on <em>HSP70</em> mRNA in low-shore and high-shore mussels.",
        answer: "<p>At least one similarity:</p><ul><li>in both, mRNA is low (about 1) at 18 °C and 22 °C <b>[1]</b></li><li>in both, mRNA rises strongly at higher temperatures <b>[1]</b></li></ul><p>At least one difference:</p><ul><li>the rise starts at a lower temperature in low-shore mussels (26 °C, compared with 30 °C) <b>[1]</b></li><li>low-shore mussels peak at 30 °C and then fall, while high-shore mussels are still rising at 34 °C <b>[1]</b></li><li>low-shore mussels have more mRNA at 26 °C and 30 °C, but high-shore mussels have more at 34 °C <b>[1]</b></li></ul><p>Three marks at most. <strong>Exam tip:</strong> “compare and contrast” needs both similarities and differences, and each point must mention both groups.</p>"
      },
      {
        label: "d",
        marks: 2,
        text: "A <em>t</em>-test compared the two groups at 30 °C and gave <em>p</em> = 0.001. The significance level was 0.05. State the null hypothesis and explain whether it should be rejected.",
        answer: "<ul><li>null hypothesis: there is no (significant) difference between the mean amount of <em>HSP70</em> mRNA in low-shore and high-shore mussels at 30 °C <b>[1]</b></li><li>it is rejected because <em>p</em> (0.001) is less than 0.05, so the difference is statistically significant / very unlikely to be due to chance alone <b>[1]</b></li></ul>"
      },
      {
        label: "e",
        marks: 2,
        text: "Suggest how making more HSP70 protein could help mussel cells to survive at high temperatures.",
        answer: "<p>Any two of:</p><ul><li>high temperature breaks weak bonds, such as hydrogen bonds, so proteins begin to unfold / denature <b>[1]</b></li><li>HSP70 binds to the unfolded polypeptides and helps them to refold, or stops them from clumping together <b>[1]</b></li><li>so enzymes and other proteins keep their shape and continue to function <b>[1]</b></li></ul>"
      },
      {
        label: "f",
        marks: 3,
        text: "<p>In a second experiment, some mussels were moved between the two places for eight weeks. The table shows methylation of the <em>HSP70</em> promoter and the amount of HSP70 protein after two hours at 26 °C. The promoter had the same base sequence in all of the mussels.</p><table><tr><th>Mussels</th><th>Promoter methylation / %</th><th>HSP70 protein / arbitrary units</th></tr><tr><td>Stayed on low shore</td><td>12</td><td>100</td></tr><tr><td>Stayed on high shore</td><td>47</td><td>38</td></tr><tr><td>Moved from high to low shore</td><td>18</td><td>91</td></tr><tr><td>Moved from low to high shore</td><td>44</td><td>41</td></tr></table>Analyse what the results show about the control of <em>HSP70</em> expression.",
        answer: "<p>Any three of:</p><ul><li>the higher the methylation, the lower the amount of HSP70 protein (negative relationship), for example 12% with 100 units and 47% with 38 units <b>[1]</b></li><li>methylation of the promoter reduces transcription, so less mRNA and less protein are made <b>[1]</b></li><li>the control is epigenetic, because expression changes although the base sequence is the same <b>[1]</b></li><li>methylation depends on the environment: moved mussels became similar to those already living in the new place <b>[1]</b></li><li>the change is reversible / can happen in both directions within eight weeks <b>[1]</b></li></ul>"
      },
      {
        label: "g",
        marks: 2,
        text: "A student claimed: “High-shore and low-shore mussels respond differently because they have different genes.” Evaluate this claim, using the data.",
        answer: "<ul><li><strong>against:</strong> the promoter sequence is the same, or moving the mussels changed the response within eight weeks, so the environment causes most of the difference <b>[1]</b></li><li><strong>limitation / for:</strong> only the <em>HSP70</em> promoter was compared, so other genes could still differ; or the moved mussels did not match completely (91 compared with 100), so a genetic effect cannot be ruled out <b>[1]</b></li></ul><p><strong>Exam tip:</strong> “evaluate” means weighing both sides. Giving only one side limits you to one mark.</p>"
      }
    ]
  }
];
