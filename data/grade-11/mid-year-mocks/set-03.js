var PAPER = {
  title: "Mock paper 3 — Sections A and B (40 marks, no calculator)"
};

var QUESTIONS = [
  {
    id: 1,
    difficulty: 1,
    category: "Functions from a table",
    question: "<em>Section A · Maximum mark: 6</em><br>Two functions, $f$ and $g$, are defined by the following table. $$\\begin{array}{|c|c|c|c|c|} \\hline x & -3 & 0 & 1 & 4 \\\\ \\hline f(x) & 4 & 1 & -3 & 0 \\\\ \\hline g(x) & 0 & -2 & 4 & 1 \\\\ \\hline \\end{array}$$ (a) Write down the value of $f(1)$. [1] (b) Find the value of $(g \\circ f)(1)$. [2] (c) Find the value of $g^{-1}(1)$. [1] (d) Solve $(f \\circ g)(x) = 0$. [2]",
    answer: "(a) $f(1) = \\mathbf{-3}$. (b) $(g \\circ f)(1) = g(-3) = \\mathbf{0}$. (c) $g(4) = 1$, so $g^{-1}(1) = \\mathbf{4}$. (d) $f(4) = 0$, so we need $g(x) = 4$. From the table $g(1) = 4$, so $x = \\mathbf{1}$."
  },
  {
    id: 2,
    difficulty: 2,
    category: "Linear functions",
    question: "<em>Section A · Maximum mark: 5</em><br>The line $L_1$ passes through the points $A(-2, 5)$ and $B(4, -4)$. (a) Find the gradient of $L_1$. [2]<br>The line $L_2$ is perpendicular to $L_1$ and passes through the point $(a, 2a)$, where $a \\in \\mathbb{R}$. (b) Given that $L_2$ crosses the $y$-axis at $y = 4$, find the value of $a$. [3]",
    answer: "(a) $m_1 = \\dfrac{-4 - 5}{4 - (-2)} = \\dfrac{-9}{6} = \\mathbf{-\\dfrac{3}{2}}$. (b) $m_2 = \\dfrac{2}{3}$, so $L_2$ is $y = \\dfrac{2}{3}x + 4$. Substituting $(a, 2a)$: $2a = \\dfrac{2}{3}a + 4 \\Rightarrow \\dfrac{4}{3}a = 4 \\Rightarrow a = \\mathbf{3}$."
  },
  {
    id: 3,
    difficulty: 2,
    category: "Sigma notation & series",
    question: "<em>Section A · Maximum mark: 6</em><br>Consider the series $\\displaystyle\\sum_{n=1}^{k} (3n + 4)$. (a) Write down the first three terms. [1] (b) Find the sum when $k = 12$. [2] (c) Find the value of $k$ for which the sum is $140$. [3]",
    answer: "(a) $\\mathbf{7, 10, 13}$. (b) The series is arithmetic with $u_1 = 7$ and $u_{12} = 40$: $S_{12} = \\dfrac{12}{2}(7 + 40) = \\mathbf{282}$. (c) $S_k = \\dfrac{k}{2}\\bigl(2(7) + 3(k - 1)\\bigr) = \\dfrac{k}{2}(3k + 11) = 140 \\Rightarrow 3k^2 + 11k - 280 = 0 \\Rightarrow (3k + 35)(k - 8) = 0$. Since $k$ is a positive integer, $k = \\mathbf{8}$."
  },
  {
    id: 4,
    difficulty: 3,
    category: "The discriminant",
    question: "<em>Section A · Maximum mark: 6</em><br>The line $y = kx - 2$, where $k \\in \\mathbb{R}$, is a tangent to the graph of $y = 2x^2 + 3x + 6$. Find the possible values of $k$. [6]",
    answer: "Where they meet, $2x^2 + 3x + 6 = kx - 2 \\Rightarrow 2x^2 + (3 - k)x + 8 = 0$.<br>A tangent touches the curve at exactly one point, so the equation has equal roots and $\\Delta = 0$: $$(3 - k)^2 - 4(2)(8) = 0$$ $$(3 - k)^2 = 64$$ $$3 - k = \\pm 8$$ So $k = \\mathbf{-5}$ or $k = \\mathbf{11}$."
  },
  {
    id: 5,
    difficulty: 3,
    category: "Rational functions",
    question: "<em>Section B · Maximum mark: 10</em><br>Let $f(x) = 2 + \\dfrac{3}{x - 1}$, $x \\ne 1$. (a) Describe the sequence of transformations that maps the graph of $y = \\dfrac{1}{x}$ onto the graph of $f$. [3] (b) Show that $f(x) = \\dfrac{2x + 1}{x - 1}$. [2] (c) Write down the equations of the asymptotes of the graph of $f$. [2]<br>Let $h(x) = \\dfrac{2x + 1}{x + a}$, where $a$ is a constant. (d) Find the value of $a$ for which $h$ is a self-inverse function. [3]",
    answer: "(a) A vertical stretch of scale factor $\\mathbf{3}$, then a translation $\\mathbf{1}$ unit right and $\\mathbf{2}$ units up. (b) $2 + \\dfrac{3}{x - 1} = \\dfrac{2(x - 1) + 3}{x - 1} = \\dfrac{2x - 2 + 3}{x - 1} = \\dfrac{2x + 1}{x - 1}$, as required. (c) $\\mathbf{x = 1}$ and $\\mathbf{y = 2}$. (d) $y = \\dfrac{2x + 1}{x + a} \\Rightarrow xy + ay = 2x + 1 \\Rightarrow x(y - 2) = 1 - ay$, so $h^{-1}(x) = \\dfrac{-ax + 1}{x - 2}$. Self-inverse means $h^{-1}(x) = h(x)$. Comparing with $\\dfrac{2x + 1}{x + a}$ gives $a = \\mathbf{-2}$."
  },
  {
    id: 6,
    difficulty: 2,
    category: "Exponential models",
    question: "<em>Section B · Maximum mark: 7</em><br>The number of bacteria in a dish after $t$ hours is modelled by $N(t) = 50 \\times 2^{t/3}$, $t \\ge 0$. (a) Write down the number of bacteria at the start. [1] (b) Find the number of bacteria after $9$ hours. [2] (c) Find the time taken for the number of bacteria to reach $1600$. [2] (d) Show that the number of bacteria reaches $500$ when $t = 3 + 3\\log_2 5$. [2]",
    answer: "(a) $N(0) = 50 \\times 2^0 = \\mathbf{50}$. (b) $N(9) = 50 \\times 2^3 = \\mathbf{400}$. (c) $2^{t/3} = \\dfrac{1600}{50} = 32 = 2^5 \\Rightarrow \\dfrac{t}{3} = 5 \\Rightarrow t = \\mathbf{15}$ hours. (d) $2^{t/3} = 10 \\Rightarrow \\dfrac{t}{3} = \\log_2 10 = \\log_2 2 + \\log_2 5 = 1 + \\log_2 5$, so $t = 3 + 3\\log_2 5$, as required."
  }
];
