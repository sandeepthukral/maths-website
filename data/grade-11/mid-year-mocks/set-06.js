var PAPER = {
  title: "Mock paper 6 — Sections A and B (40 marks, no calculator)"
};

var QUESTIONS = [
  {
    id: 1,
    difficulty: 2,
    category: "Geometric sequences & series",
    question: "<em>Section A · Maximum mark: 5</em><br>The first three terms of a geometric sequence are $x - 2$, $x + 2$ and $x + 10$. (a) Find the value of $x$. [3] (b) Find the sum of the first $7$ terms. [2]",
    answer: "(a) The ratio between consecutive terms is constant: $\\dfrac{x + 2}{x - 2} = \\dfrac{x + 10}{x + 2} \\Rightarrow (x + 2)^2 = (x - 2)(x + 10)$. Expanding, $x^2 + 4x + 4 = x^2 + 8x - 20 \\Rightarrow 4x = 24 \\Rightarrow x = \\mathbf{6}$. (b) The sequence is $4, 8, 16, \\ldots$ with $r = 2$, so $S_7 = \\dfrac{4(2^7 - 1)}{2 - 1} = 4 \\times 127 = \\mathbf{508}$."
  },
  {
    id: 2,
    difficulty: 2,
    category: "Linear functions",
    question: "<em>Section A · Maximum mark: 5</em><br>Consider the points $A(1, 7)$ and $B(5, -1)$. (a) Find the equation of the perpendicular bisector of $[AB]$. Give your answer in the form $y = mx + c$. [4] (b) Find the $x$-coordinate of the point where this line crosses the $x$-axis. [1]",
    answer: "(a) The midpoint of $[AB]$ is $\\left(\\dfrac{1 + 5}{2}, \\dfrac{7 - 1}{2}\\right) = (3, 3)$. The gradient of $[AB]$ is $\\dfrac{-1 - 7}{5 - 1} = -2$, so the perpendicular gradient is $\\dfrac{1}{2}$. Then $y - 3 = \\dfrac{1}{2}(x - 3) \\Rightarrow \\mathbf{y = \\dfrac{1}{2}x + \\dfrac{3}{2}}$. (b) $\\dfrac{1}{2}x + \\dfrac{3}{2} = 0 \\Rightarrow x = \\mathbf{-3}$."
  },
  {
    id: 3,
    difficulty: 2,
    category: "Transformations of graphs",
    question: "<em>Section A · Maximum mark: 5</em><br>The graph of $y = x^2$ is transformed by the following sequence of transformations:<br>• a translation $3$ units right and $2$ units down<br>• then a vertical stretch of scale factor $2$<br>• then a reflection in the $y$-axis.<br>The result is the graph of $y = g(x)$. (a) Find $g(x)$ in the form $a(x - h)^2 + k$. [3] (b) Write down the coordinates of the vertex of the graph of $g$ and the range of $g$. [2]",
    answer: "(a) Translation: $y = (x - 3)^2 - 2$. Vertical stretch, multiplying every $y$-value by $2$: $y = 2(x - 3)^2 - 4$. Reflection in the $y$-axis, replacing $x$ by $-x$: $y = 2(-x - 3)^2 - 4$. Since $(-x - 3)^2 = (x + 3)^2$, $g(x) = \\mathbf{2(x + 3)^2 - 4}$. (b) The vertex is $\\mathbf{(-3, -4)}$. It is a minimum, so the range is $\\mathbf{g(x) \\ge -4}$."
  },
  {
    id: 4,
    difficulty: 3,
    category: "Exponents & the discriminant",
    question: "<em>Section A · Maximum mark: 6</em><br>(a) Solve the equation $4^x - 6 \\times 2^x + 8 = 0$. [3]<br>The equation $4^x - k \\times 2^x + 9 = 0$, where $k \\in \\mathbb{R}$, has exactly one real solution. (b) Find the value of $k$. [3]",
    answer: "(a) Let $u = 2^x$. Then $4^x = u^2$, so $u^2 - 6u + 8 = 0 \\Rightarrow (u - 2)(u - 4) = 0$. $2^x = 2$ gives $x = \\mathbf{1}$ and $2^x = 4$ gives $x = \\mathbf{2}$. (b) With $u = 2^x$ the equation is $u^2 - ku + 9 = 0$. The product of its roots is $9$, so two real roots always have the same sign. Each positive root gives one value of $x$, so exactly one solution needs equal roots: $\\Delta = k^2 - 36 = 0 \\Rightarrow k = \\pm 6$. If $k = -6$, then $u = -3$, which is impossible because $2^x > 0$. If $k = 6$, then $u = 3$, which gives one solution. So $k = \\mathbf{6}$."
  },
  {
    id: 5,
    difficulty: 3,
    category: "The discriminant",
    question: "<em>Section B · Maximum mark: 9</em><br>Let $f(x) = x^2 + (k - 1)x + (k + 2)$, where $k \\in \\mathbb{R}$. (a) Show that the discriminant of $f(x) = 0$ is $k^2 - 6k - 7$. [2] (b) Find the values of $k$ for which $f(x) = 0$ has no real roots. [3] (c) When $k = 7$, the graph of $f$ touches the $x$-axis. Find the coordinates of the point of contact. [2] (d) When $k = -2$, find the $x$-intercepts of the graph of $f$ and the equation of its axis of symmetry. [2]",
    answer: "(a) $\\Delta = (k - 1)^2 - 4(1)(k + 2) = k^2 - 2k + 1 - 4k - 8 = k^2 - 6k - 7$, as required. (b) No real roots means $\\Delta < 0$: $k^2 - 6k - 7 < 0 \\Rightarrow (k - 7)(k + 1) < 0$. This is negative between the zeros: $\\mathbf{-1 < k < 7}$. (c) $f(x) = x^2 + 6x + 9 = (x + 3)^2$, so the point of contact is $\\mathbf{(-3, 0)}$. (d) $f(x) = x^2 - 3x = x(x - 3)$, so the $x$-intercepts are $x = \\mathbf{0}$ and $x = \\mathbf{3}$. The axis of symmetry is halfway between them: $\\mathbf{x = \\dfrac{3}{2}}$."
  },
  {
    id: 6,
    difficulty: 3,
    category: "Logarithmic functions",
    question: "<em>Section B · Maximum mark: 10</em><br>Let $f(x) = \\log_2 (x + 4)$, $x > -4$. (a) Write down the equation of the vertical asymptote of the graph of $f$, and find its $x$-intercept. [2] (b) Find $f^{-1}(x)$. [2] (c) Write down the range of $f^{-1}$. [1] (d) Describe the single transformation that maps the graph of $f$ onto the graph of $f^{-1}$. [1] (e) Solve the equation $f(x) + \\log_2 (x - 2) = 4$. [4]",
    answer: "(a) The asymptote is $\\mathbf{x = -4}$. $\\log_2 (x + 4) = 0 \\Rightarrow x + 4 = 1 \\Rightarrow x = \\mathbf{-3}$. (b) $y = \\log_2 (x + 4) \\Rightarrow 2^y = x + 4 \\Rightarrow x = 2^y - 4$, so $f^{-1}(x) = \\mathbf{2^x - 4}$. (c) The range of $f^{-1}$ is the domain of $f$: $\\mathbf{f^{-1}(x) > -4}$. (d) A reflection in the line $\\mathbf{y = x}$. (e) $\\log_2 \\bigl((x + 4)(x - 2)\\bigr) = 4 \\Rightarrow (x + 4)(x - 2) = 2^4 = 16$ $$x^2 + 2x - 24 = 0 \\Rightarrow (x + 6)(x - 4) = 0$$ So $x = -6$ or $x = 4$. The logarithm $\\log_2 (x - 2)$ needs $x > 2$, so $x = -6$ is rejected. The solution is $x = \\mathbf{4}$."
  }
];
