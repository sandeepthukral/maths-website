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
    question: "The lengths of five leaves were 42, 45, 45, 48 and 50 mm. What are the mean and the range?",
    options: [
      "Mean 46 mm, range 8 mm",
      "Mean 46 mm, range 5 mm",
      "Mean 45 mm, range 8 mm",
      "Mean 45 mm, range 5 mm"
    ],
    correct: 0,
    answer: "Mean = (42 + 45 + 45 + 48 + 50) ÷ 5 = 230 ÷ 5 = 46 mm. The range is the difference between the largest and the smallest value: 50 − 42 = 8 mm. 45 mm is the median (the middle value) and the mode (the most common value), not the mean. 5 is the number of leaves, which is the sample size."
  },
  {
    id: 2,
    type: "mcq",
    part: "1A",
    category: "Statistics",
    marks: 1,
    question: "A <em>t</em>-test compares the mean mass of two groups of seedlings, using a significance level of 0.05. The result is <em>p</em> = 0.02. What can be concluded?",
    options: [
      "The null hypothesis is rejected, because <em>p</em> is smaller than 0.05",
      "There is a 2% chance that the null hypothesis is true",
      "The null hypothesis is not rejected, because <em>p</em> is smaller than 0.05",
      "98% of the seedlings in one group are heavier than those in the other group"
    ],
    correct: 0,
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
      "<em>Morus alba</em> and <em>Quercus alba</em>",
      "<em>Turdus migratorius</em> and <em>Ectopistes migratorius</em>",
      "<em>Ursus arctos</em> and <em>Ursus maritimus</em>",
      "<em>Ursus arctos</em> and <em>Helarctos malayanus</em>"
    ],
    correct: 2,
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
      "It has telomere-like sequences near its middle",
      "Its genes do not match genes on any chimpanzee chromosome",
      "It is the shortest chromosome in the human karyogram",
      "It is the only human chromosome without a centromere"
    ],
    correct: 0,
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
      "They show no genetic variation within a population",
      "Their DNA is circular, so it cannot be compared between species",
      "They reproduce asexually and can transfer genes to other species",
      "They all have the same chromosome number"
    ],
    correct: 2,
    answer: "The biological species concept defines a species as a group of organisms that can <strong>interbreed</strong> and produce fertile offspring. Bacteria do not interbreed: they divide by binary fission. Horizontal gene transfer also moves genes between unrelated bacteria, which blurs the boundaries. Bacteria do vary genetically (by mutation, for example), and circular DNA can be sequenced and compared like any other DNA."
  },
  {
    id: 7,
    type: "mcq",
    part: "1A",
    category: "A3.2 Classification and cladistics",
    marks: 1,
    question: "The cladogram shows five species, P to T. Which statement is correct?",
    diagram: "data/grade-11/biology-hl-midterms/img/set-01-clad1.svg",
    diagramAlt: "Cladogram. P and Q join at the most recent node on the left. R joins the P and Q branch at an earlier node. S and T join each other. The two groups meet at the root.",
    options: [
      "Q and R share a more recent common ancestor than P and Q do",
      "P is more closely related to R than to S",
      "R is more closely related to S than to P",
      "S and T evolved from R"
    ],
    correct: 1,
    answer: "To judge how closely two species are related, trace their branches back to the node where they meet. P and R meet at a more recent node than P and S, so P is closer to R. R and S are drawn side by side, but they only meet at the root, so position along the tips means nothing. P and Q share the most recent node of all. Species at the tips are all living species: none is the ancestor of another."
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
      "Viruses were placed in a domain of their own",
      "Prokaryotes were divided into two domains",
      "Fungi were moved into the same domain as bacteria",
      "Eukaryotes were divided into plants and animals"
    ],
    correct: 1,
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
      "Adhesion, caused by hydrogen bonds between water and the insect’s legs",
      "Cohesion, caused by hydrogen bonds between water molecules",
      "High specific heat capacity, caused by hydrogen bonds between water molecules"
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
      "Water provides more buoyancy than air",
      "Water has a lower specific heat capacity than air",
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
      "The range of distances at which planets have oxygen in the atmosphere",
      "The region in which planets have the same mass as Earth",
      "The region from which asteroids delivered water to Earth",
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
      "Glycogen",
      "Cellulose",
      "Amylopectin",
      "Amylose"
    ],
    correct: 1,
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
      "They contain more oxygen per gram, so more energy is released",
      "They can be hydrolysed directly into glucose",
      "They release more energy per gram and do not affect osmosis",
      "They are more soluble, so they are transported faster in blood"
    ],
    correct: 2,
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
      "The carboxyl group of one amino acid reacts with the amine group of another, releasing water",
      "The R-group of one amino acid reacts with the R-group of another, releasing water",
      "The carboxyl group of one amino acid reacts with the amine group of another, using water",
      "The amine groups of two amino acids react together, releasing water"
    ],
    correct: 0,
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
      "Ionic bonds",
      "Hydrophobic interactions",
      "Peptide bonds",
      "Disulfide bonds"
    ],
    correct: 0,
    answer: "Extra H⁺ ions bind to negatively charged R-groups such as –COO⁻ and remove their charge. Ionic bonds need oppositely charged R-groups, so they break and the tertiary structure changes: the protein is denatured. Peptide bonds and disulfide bonds are covalent and are not broken in this way. Hydrophobic interactions are between uncharged, non-polar R-groups."
  },
  {
    id: 18,
    type: "mcq",
    part: "1A",
    category: "B1.2 Proteins",
    marks: 1,
    question: "Which description fits haemoglobin?",
    options: [
      "Globular, with two polypeptides, non-conjugated",
      "Fibrous, with three polypeptides, non-conjugated",
      "Fibrous, with four polypeptides, conjugated",
      "Globular, with four polypeptides, conjugated"
    ],
    correct: 3,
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
      "Both <sup>32</sup>P and <sup>35</sup>S in the pellet",
      "Both <sup>32</sup>P and <sup>35</sup>S in the liquid",
      "<sup>32</sup>P in the liquid and <sup>35</sup>S in the pellet",
      "<sup>32</sup>P in the pellet and <sup>35</sup>S in the liquid"
    ],
    correct: 3,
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
      "A ring of DNA that is not attached to protein",
      "DNA wrapped around a core of eight histone proteins",
      "DNA wrapped around a core of eight ribosomes",
      "RNA wrapped around a single histone protein"
    ],
    correct: 1,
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
      "Half are hybrid (one heavy and one light strand) and half are light",
      "All are hybrid (one heavy and one light strand)",
      "One quarter are heavy and three quarters are light"
    ],
    correct: 1,
    answer: "Replication is <strong>semi-conservative</strong>: each new molecule keeps one original strand. After one replication, every molecule is hybrid. In the second replication, each hybrid separates and both strands get a new light partner. One product is hybrid and the other is light, so the ratio is 1 : 1. Fully heavy DNA cannot remain, because both original strands were separated in the first replication."
  },
  {
    id: 23,
    type: "mcq",
    part: "1A",
    category: "D1.1 DNA replication",
    marks: 1,
    question: "The diagram shows the result of gel electrophoresis of DNA from a mother, her child and four men. Each person has two bands. Which man could be the child’s biological father?",
    diagram: "data/grade-11/biology-hl-midterms/img/set-01-gel1.svg",
    diagramAlt: "Gel with six lanes labelled mother, child, man 1, man 2, man 3 and man 4. Each lane has two bands at different distances from the wells.",
    options: [
      "Man 1",
      "Man 2",
      "Man 3",
      "Man 4"
    ],
    correct: 2,
    answer: "A child inherits one band from each parent. The child’s <strong>upper</strong> band matches one of the mother’s bands. The child’s <strong>lower</strong> band is not in the mother’s lane, so it must come from the father. Only Man 3 has a band at that position. The others can be ruled out, even where they have a band that matches the mother."
  },
  {
    id: 24,
    type: "mcq",
    part: "1A",
    category: "D1.1 DNA replication",
    marks: 1,
    question: "In which order do these enzymes act when an Okazaki fragment is made and joined to the lagging strand?",
    options: [
      "DNA polymerase III → DNA primase → DNA ligase → DNA polymerase I",
      "DNA ligase → DNA primase → DNA polymerase III → DNA polymerase I",
      "DNA primase → DNA polymerase I → DNA polymerase III → DNA ligase",
      "DNA primase → DNA polymerase III → DNA polymerase I → DNA ligase"
    ],
    correct: 3,
    answer: "<strong>DNA primase</strong> adds a short RNA primer. <strong>DNA polymerase III</strong> adds DNA nucleotides to the 3′ end of the primer. <strong>DNA polymerase I</strong> removes the RNA primer and replaces it with DNA. <strong>DNA ligase</strong> seals the remaining gap in the sugar–phosphate backbone. Polymerase III cannot start without a primer, and ligase must come last."
  },
  {
    id: 25,
    type: "mcq",
    part: "1A",
    category: "D1.2 Protein synthesis",
    marks: 1,
    question: "Part of the template strand of a gene is 3′–TAC CGA TTT ACC ATT–5′. Some mRNA codons are: AUG = Met, GCU = Ala, AAA = Lys, UGG = Trp, UAC = Tyr, CGA = Arg, UUU = Phe, ACC = Thr, UAA = stop. Which amino acid sequence is produced?",
    options: [
      "Met–Arg–Lys–Thr",
      "Trp–Lys–Ala–Met",
      "Met–Ala–Lys–Trp",
      "Tyr–Arg–Phe–Thr"
    ],
    correct: 2,
    answer: "First transcribe the template strand using complementary base pairs (A–U, T–A, C–G, G–C). The mRNA is 5′–AUG GCU AAA UGG UAA–3′. Then read the codons: Met, Ala, Lys, Trp, stop. The stop codon adds no amino acid. Tyr–Arg–Phe–Thr is what you get by mistake if you read the <strong>template DNA</strong> as if it were mRNA. Trp–Lys–Ala–Met is the correct sequence read backwards."
  },
  {
    id: 26,
    type: "mcq",
    part: "1A",
    category: "D1.2 Protein synthesis",
    marks: 1,
    question: "How can a single human gene code for several different polypeptides?",
    options: [
      "Different combinations of exons are joined together in the mature mRNA",
      "The genetic code has a different meaning in different tissues",
      "Transcription starts from the 3′ end in some cells and the 5′ end in others",
      "Different combinations of introns are translated by the ribosome"
    ],
    correct: 0,
    answer: "This is <strong>alternative splicing</strong>. After transcription, introns are removed and the exons are joined. Some exons can be left out, so one pre-mRNA can give several mature mRNAs and several proteins. Introns are removed, not translated. The genetic code is the same in all tissues, and transcription always works in the 5′ to 3′ direction."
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
      "The large ribosomal subunit attaches to the 3′ end of the mRNA",
      "A tRNA binds to the stop codon",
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
      "Substitution of one base inside an intron",
      "Deletion of three bases near the end of the coding sequence",
      "Substitution of the third base of a codon near the start",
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
      "The mutation will spread to every cell of the person’s body",
      "The mutation will be passed on to half of the person’s children",
      "The cell may form a tumour, but children will not inherit the mutation",
      "The mutation will be repaired in the children but not in the person"
    ],
    correct: 2,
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
      "It binds to the target DNA sequence and cuts both of its strands",
      "It is translated to produce the Cas9 enzyme",
      "It pairs with the target DNA sequence and brings Cas9 to it"
    ],
    correct: 3,
    answer: "The guide RNA contains a sequence complementary to the target DNA, so it leads Cas9 to the right place by base pairing. <strong>Cas9</strong> is the enzyme that cuts both strands. The cell’s own repair enzymes join the cut ends, and this is when the gene can be knocked out or changed. The guide RNA is not translated."
  },
  {
    id: 31,
    type: "mcq",
    part: "1A",
    category: "D2.2 Gene expression",
    marks: 1,
    question: "What is the usual effect of methylation of cytosine bases in the promoter of a gene?",
    options: [
      "Translation of the mRNA becomes faster",
      "The gene is removed during splicing",
      "The base sequence of the gene is changed permanently",
      "Transcription of the gene is reduced or prevented"
    ],
    correct: 3,
    answer: "Methyl groups in the promoter usually stop transcription factors and RNA polymerase from starting transcription, so the gene is switched off. This is an <strong>epigenetic</strong> change: it affects expression without changing the base sequence. It acts before mRNA is made, so it does not speed up translation, and splicing acts on RNA rather than on genes."
  },
  {
    id: 32,
    type: "mcq",
    part: "1A",
    category: "D2.2 Gene expression",
    marks: 1,
    question: "A liver cell and a nerve cell come from the same person. Which statement about them is correct?",
    options: [
      "They have different genomes, transcriptomes and proteomes",
      "They have different genomes, but the same proteome",
      "They have the same genome, but different transcriptomes and proteomes",
      "They have the same genome and transcriptome, but different proteomes"
    ],
    correct: 2,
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
      "Less mRNA is transcribed from the gene",
      "The mRNA of the gene is broken down faster",
      "The base sequence of the gene changes",
      "The gene is copied more often in DNA replication"
    ],
    correct: 0,
    answer: "Proteins that bind to DNA can regulate <strong>transcription</strong>. Some (activators) help RNA polymerase to bind and others (repressors) block it. If RNA polymerase cannot bind to the promoter, little or no mRNA is made, so less protein is made. Breaking down mRNA is a different way to control expression, which acts <strong>after</strong> transcription. Binding a protein does not change the base sequence."
  },
  {
    id: 34,
    type: "structured",
    part: "1B",
    category: "B1.2 Proteins",
    marks: 5,
    parts: [
      {
        label: "a",
        marks: 2,
        text: "Draw a labelled diagram to show the general structure of an amino acid.",
        answerDiagram: "data/grade-11/biology-hl-midterms/img/set-01-aa.svg",
        answerDiagramAlt: "Diagram of an amino acid with the amine group on the left, the alpha carbon with H and R in the centre and the carboxyl group on the right",
        answer: "<ul><li>central (alpha) carbon atom bonded to a hydrogen atom and to a side chain labelled R / R-group <b>[1]</b></li><li>amine group (–NH₂) and carboxyl group (–COOH) both bonded to the alpha carbon and labelled <b>[1]</b></li></ul><p>The ionised form (–NH₃⁺ and –COO⁻) is also correct. Check that the bonds join the right atoms: C–N for the amine group and C–C for the carboxyl group.</p>"
      },
      {
        label: "b",
        marks: 3,
        text: "Explain how replacing one amino acid in an enzyme could prevent the enzyme from working.",
        answer: "<p>Any three of:</p><ul><li>the primary structure (sequence of amino acids) is changed <b>[1]</b></li><li>the new amino acid has a different R-group, for example hydrophobic instead of charged <b>[1]</b></li><li>different or fewer bonds form between R-groups: hydrogen bonds, ionic bonds, disulfide bonds or hydrophobic interactions <b>[1]</b></li><li>the tertiary structure / three-dimensional shape changes <b>[1]</b></li><li>the active site changes shape, so the substrate no longer binds <b>[1]</b></li></ul><p><strong>Exam tip:</strong> “Explain” needs a chain of cause and effect. Go from sequence, to R-group, to bonds, to shape, to function.</p>"
      }
    ]
  },
  {
    id: 35,
    type: "structured",
    part: "1B",
    category: "D1.1 DNA replication",
    marks: 6,
    parts: [
      {
        label: "a",
        marks: 1,
        text: "State what is meant by semi-conservative replication.",
        answer: "<ul><li>each new DNA molecule has one strand from the original molecule and one newly made strand <b>[1]</b></li></ul>"
      },
      {
        label: "b",
        marks: 3,
        text: "Explain why the leading strand and the lagging strand are replicated differently.",
        answer: "<p>Any three of:</p><ul><li>the two strands of DNA are antiparallel <b>[1]</b></li><li>DNA polymerase (III) can add nucleotides only to the 3′ end / works only in the 5′ to 3′ direction <b>[1]</b></li><li>the leading strand is made continuously, towards the replication fork <b>[1]</b></li><li>the lagging strand is made in short pieces (Okazaki fragments), away from the replication fork <b>[1]</b></li><li>the lagging strand needs a new RNA primer for every fragment, and DNA ligase to join the fragments <b>[1]</b></li></ul><p><strong>Exam tip:</strong> saying only that one strand is continuous and the other is not describes the difference. The first two points explain it.</p>"
      },
      {
        label: "c",
        marks: 2,
        text: "Outline how the polymerase chain reaction (PCR) copies a piece of DNA.",
        answer: "<p>Any two of:</p><ul><li>heating to about 95 °C separates the two strands <b>[1]</b></li><li>cooling (to about 55 °C) lets primers bind to the ends of the target sequence <b>[1]</b></li><li>at about 72 °C a heat-stable DNA polymerase (Taq polymerase) builds the new strands <b>[1]</b></li><li>the cycle is repeated many times, and the amount of DNA doubles each time <b>[1]</b></li></ul>"
      }
    ]
  },
  {
    id: 36,
    type: "structured",
    part: "1B",
    category: "A3.2 Classification and cladistics",
    marks: 4,
    parts: [
      {
        label: "a",
        marks: 1,
        text: "Define the term <em>clade</em>.",
        answer: "<ul><li>a group containing a common ancestor and all of its descendants <b>[1]</b></li></ul><p>The word “all” matters. A group that leaves out some descendants is not a clade.</p>"
      },
      {
        label: "b",
        marks: 3,
        text: "Explain the advantages of classifying organisms according to their evolutionary relationships.",
        answer: "<p>Any three of:</p><ul><li>all members of a group share a common ancestor / the classification matches evolutionary history <b>[1]</b></li><li>members of the group share characteristics inherited from that ancestor <b>[1]</b></li><li>so the characteristics of a newly found or little-studied member can be predicted, for example useful chemicals in a related plant <b>[1]</b></li><li>it can be based on objective evidence, such as base sequences of DNA or amino acid sequences <b>[1]</b></li><li>it avoids grouping unrelated species that look similar because of convergent evolution <b>[1]</b></li></ul>"
      }
    ]
  },
  {
    id: 37,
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
