var PAPER = {
  title: "Mock paper 4 — Sections A and B (40 marks, no calculator)"
};

var QUESTIONS = [
  {
    id: 1,
    difficulty: 1,
    category: "Arithmetic sequences & series",
    question: "<em>Section A · Maximum mark: 5</em><br>The first three terms of an arithmetic sequence are $2p + 1$, $4p$ and $5p + 3$. (a) Find the value of $p$. [2] (b) Find $u_{20}$. [1] (c) Find the sum of the first $10$ terms. [2]",
    answer: "(a) The difference between consecutive terms is constant: $4p - (2p + 1) = (5p + 3) - 4p \\Rightarrow 2p - 1 = p + 3 \\Rightarrow p = \\mathbf{4}$. (b) The sequence is $9, 16, 23, \\ldots$ with $d = 7$, so $u_{20} = 9 + 19(7) = \\mathbf{142}$. (c) $S_{10} = \\dfrac{10}{2}\\bigl(2(9) + 9(7)\\bigr) = 5 \\times 81 = \\mathbf{405}$."
  },
  {
    id: 2,
    difficulty: 2,
    category: "Composite & inverse functions",
    question: "<em>Section A · Maximum mark: 6</em><br>Let $f(x) = \\sqrt{x + 5}$, $x \\ge -5$, and $g(x) = 2x - 1$, $x \\in \\mathbb{R}$. (a) Write down the value of $f(11)$. [1] (b) Find $f^{-1}(x)$ and state its domain. [3] (c) Solve the equation $(f \\circ g)(x) = 6$. [2]",
    answer: "(a) $f(11) = \\sqrt{16} = \\mathbf{4}$. (b) $y = \\sqrt{x + 5} \\Rightarrow y^2 = x + 5 \\Rightarrow x = y^2 - 5$, so $f^{-1}(x) = \\mathbf{x^2 - 5}$. The domain of $f^{-1}$ is the range of $f$: $\\mathbf{x \\ge 0}$. (c) $(f \\circ g)(x) = \\sqrt{(2x - 1) + 5} = \\sqrt{2x + 4}$. So $2x + 4 = 36 \\Rightarrow x = \\mathbf{16}$. (Check: $g(16) = 31$ and $f(31) = \\sqrt{36} = 6$ ✓.)"
  },
  {
    id: 3,
    difficulty: 2,
    category: "The discriminant",
    question: "<em>Section A · Maximum mark: 6</em><br>Let $f(x) = x^2 + 2px + (p + 12)$, where $p \\in \\mathbb{R}$. (a) Find the discriminant of $f(x) = 0$ in terms of $p$. [2] (b) Find the values of $p$ for which $f(x) = 0$ has two equal roots. [2] (c) Find the values of $p$ for which the graph of $f$ lies entirely above the $x$-axis. [2]",
    answer: "(a) With $a = 1$, $b = 2p$, $c = p + 12$: $\\Delta = (2p)^2 - 4(1)(p + 12) = \\mathbf{4p^2 - 4p - 48}$. (b) Equal roots means $\\Delta = 0$: $4(p^2 - p - 12) = 0 \\Rightarrow (p - 4)(p + 3) = 0$, so $p = \\mathbf{4}$ or $p = \\mathbf{-3}$. (c) The graph opens upwards, so it is entirely above the $x$-axis when it never meets the axis. That means no real roots, so $\\Delta < 0$: $(p - 4)(p + 3) < 0$. This is negative between the zeros: $\\mathbf{-3 < p < 4}$."
  },
  {
    id: 4,
    difficulty: 2,
    category: "Exponents & logarithms",
    question: "<em>Section A · Maximum mark: 5</em><br>(a) Given that $\\log_a 2 = p$ and $\\log_a 3 = q$, write $\\log_a 18$ in terms of $p$ and $q$. [2] (b) Solve the equation $\\log_2 (x + 3) - \\log_2 (x - 1) = 2$. [3]",
    answer: "(a) $18 = 2 \\times 3^2$, so $\\log_a 18 = \\log_a 2 + 2\\log_a 3 = \\mathbf{p + 2q}$. (b) $\\log_2 \\dfrac{x + 3}{x - 1} = 2 \\Rightarrow \\dfrac{x + 3}{x - 1} = 2^2 = 4 \\Rightarrow x + 3 = 4x - 4 \\Rightarrow 3x = 7 \\Rightarrow x = \\mathbf{\\dfrac{7}{3}}$. Both logarithms need $x > 1$, and $\\dfrac{7}{3} > 1$, so the solution is valid."
  },
  {
    id: 5,
    difficulty: 3,
    category: "Quadratic functions",
    question: "<em>Section B · Maximum mark: 7</em><br>A curve $C$ has equation $y = x^2 - 4x + 7$. (a) Write the equation of $C$ in the form $y = (x - h)^2 + k$. [2]<br>The line $L$ has equation $y = mx + 3$, where $m \\in \\mathbb{R}$. (b) Show that the $x$-coordinates of any points where $L$ meets $C$ satisfy $x^2 - (m + 4)x + 4 = 0$. [1] (c) Find the values of $m$ for which $L$ is a tangent to $C$. [3] (d) For the larger of these values of $m$, write down the coordinates of the point where $L$ touches $C$. [1]",
    answer: "(a) $x^2 - 4x + 7 = (x - 2)^2 - 4 + 7 = \\mathbf{(x - 2)^2 + 3}$. (b) $x^2 - 4x + 7 = mx + 3 \\Rightarrow x^2 - 4x - mx + 4 = 0 \\Rightarrow x^2 - (m + 4)x + 4 = 0$, as required. (c) A tangent meets the curve at exactly one point, so $\\Delta = 0$: $$(m + 4)^2 - 4(1)(4) = 0$$ $$(m + 4)^2 = 16$$ $$m + 4 = \\pm 4$$ So $m = \\mathbf{0}$ or $m = \\mathbf{-8}$. (d) When $m = 0$ the line is $y = 3$, which touches $C$ at its vertex: $\\mathbf{(2, 3)}$."
  },
  {
    id: 6,
    difficulty: 3,
    category: "Rational functions",
    question: "<em>Section B · Maximum mark: 11</em><br>Let $f(x) = \\dfrac{3x - 5}{x - 2}$, $x \\ne 2$. (a) Show that $f(x) = 3 + \\dfrac{1}{x - 2}$. [2] (b) Write down the equations of the asymptotes of the graph of $f$. [2] (c) Sketch the graph of $f$, showing the asymptotes and the axis intercepts. [3]<br>The line $y = k - x$, where $k \\in \\mathbb{R}$, does not meet the graph of $f$. (d) Find the possible values of $k$. [4]",
    answer: "(a) $3 + \\dfrac{1}{x - 2} = \\dfrac{3(x - 2) + 1}{x - 2} = \\dfrac{3x - 6 + 1}{x - 2} = \\dfrac{3x - 5}{x - 2}$, as required. (b) $\\mathbf{x = 2}$ and $\\mathbf{y = 3}$. (c) $f(x) = 0$ gives $x = \\dfrac{5}{3}$, and $f(0) = \\dfrac{5}{2}$, so the intercepts are $\\left(\\dfrac{5}{3}, 0\\right)$ and $\\left(0, \\dfrac{5}{2}\\right)$:<img src='data/grade-11/mid-year-mocks/img/set-04-q06-answer.svg' class='q-diagram' alt='Sketch of f with asymptotes x = 2 and y = 3'>(d) Where they meet, $3x - 5 = (k - x)(x - 2)$. Expand and collect terms: $$x^2 + (1 - k)x + (2k - 5) = 0$$ No points of intersection means no real roots, so $\\Delta < 0$: $$(1 - k)^2 - 4(2k - 5) < 0$$ $$k^2 - 10k + 21 < 0$$ $$(k - 3)(k - 7) < 0$$ This is negative between the zeros: $\\mathbf{3 < k < 7}$."
  }
];
