var PAPER = {
  title: "Mock paper 1 — Sections A and B (40 marks, no calculator)"
};

var QUESTIONS = [
  {
    id: 1,
    difficulty: 1,
    category: "Arithmetic sequences & series",
    question: "<em>Section A · Maximum mark: 5</em><br>In an arithmetic sequence, $u_4 = 17$ and $u_9 = 42$. (a) Find the common difference. [2] (b) Find the first term. [1] (c) Find the sum of the first $20$ terms. [2]",
    answer: "(a) $u_9 - u_4 = 5d \\Rightarrow 5d = 42 - 17 = 25 \\Rightarrow d = \\mathbf{5}$. (b) $u_4 = u_1 + 3d \\Rightarrow 17 = u_1 + 15 \\Rightarrow u_1 = \\mathbf{2}$. (c) $S_{20} = \\dfrac{20}{2}\\bigl(2(2) + 19(5)\\bigr) = 10 \\times 99 = \\mathbf{990}$."
  },
  {
    id: 2,
    difficulty: 2,
    category: "Composite & inverse functions",
    question: "<em>Section A · Maximum mark: 5</em><br>Let $f(x) = 3x - 2$ and $g(x) = 2x^3$. (a) Solve the equation $(f \\circ g)(x) = 46$. [3] (b) Find $(f^{-1} \\circ g)(1)$. [2]",
    answer: "(a) $(f \\circ g)(x) = 3(2x^3) - 2 = 6x^3 - 2$. So $6x^3 - 2 = 46 \\Rightarrow x^3 = 8 \\Rightarrow x = \\mathbf{2}$. (b) $g(1) = 2$ and $f^{-1}(x) = \\dfrac{x + 2}{3}$, so $(f^{-1} \\circ g)(1) = f^{-1}(2) = \\mathbf{\\dfrac{4}{3}}$."
  },
  {
    id: 3,
    difficulty: 2,
    category: "Quadratic functions",
    question: "<em>Section A · Maximum mark: 5</em><br>Let $g$ be a quadratic function such that $g(0) = 20$. The line $x = 3$ is the axis of symmetry of the graph of $g$. (a) State $g(6)$. [1]<br>The function can be written in the form $g(x) = a(x - h)^2 + 2$. (b) (i) Write down the value of $h$. [1] (ii) Find the value of $a$. [2] (c) Write down the range of $g$. [1]",
    answer: "(a) $x = 0$ and $x = 6$ are the same distance from the axis $x = 3$, so $g(6) = g(0) = \\mathbf{20}$. (b) (i) $h = \\mathbf{3}$ (ii) $g(0) = a(0 - 3)^2 + 2 = 20 \\Rightarrow 9a = 18 \\Rightarrow a = \\mathbf{2}$. (c) $a > 0$, so the vertex $(3, 2)$ is a minimum: $\\mathbf{g(x) \\ge 2}$."
  },
  {
    id: 4,
    difficulty: 2,
    category: "Exponents & logarithms",
    question: "<em>Section A · Maximum mark: 5</em><br>(a) Find the value of $\\log_2 40 - \\log_2 5$. [2] (b) Solve the equation $9^x = 27^{x - 1}$. [3]",
    answer: "(a) $\\log_2 40 - \\log_2 5 = \\log_2 \\dfrac{40}{5} = \\log_2 8 = \\mathbf{3}$. (b) Write both sides as powers of $3$: $3^{2x} = 3^{3(x - 1)} \\Rightarrow 2x = 3x - 3 \\Rightarrow x = \\mathbf{3}$. (Check: $9^3 = 729 = 27^2$ ✓.)"
  },
  {
    id: 5,
    difficulty: 3,
    category: "The discriminant",
    question: "<em>Section A · Maximum mark: 6</em><br>The line $y = kx - 1$, where $k \\in \\mathbb{R}$, meets the graph of $y = x^2 + x + 3$ at two distinct points. Find the possible values of $k$. [6]",
    answer: "At the points of intersection $x^2 + x + 3 = kx - 1 \\Rightarrow x^2 + (1 - k)x + 4 = 0$.<br>Two distinct points means two distinct real roots, so $\\Delta > 0$: $$(1 - k)^2 - 4(1)(4) > 0$$ $$k^2 - 2k - 15 > 0$$ $$(k - 5)(k + 3) > 0$$ The quadratic in $k$ opens upwards with zeros at $k = -3$ and $k = 5$, so it is positive outside them: $\\mathbf{k < -3}$ or $\\mathbf{k > 5}$."
  },
  {
    id: 6,
    difficulty: 3,
    category: "Rational functions",
    question: "<em>Section B · Maximum mark: 14</em><br>Let $f(x) = \\dfrac{2x + 6}{x - 1}$, $x \\ne 1$. (a) Write down the equations of the vertical and horizontal asymptotes of the graph of $f$. [2] (b) Find the coordinates of the points where the graph crosses the axes. [2] (c) Sketch the graph of $f$, showing the asymptotes and the axis intercepts. [3] (d) Find an expression for $f^{-1}(x)$. [3] (e) Solve the equation $f(x) = 2x$. [4]",
    answer: "(a) Vertical: $\\mathbf{x = 1}$. Horizontal: $\\mathbf{y = 2}$. (b) $f(x) = 0 \\Rightarrow 2x + 6 = 0 \\Rightarrow x = -3$, giving $\\mathbf{(-3, 0)}$. $f(0) = \\dfrac{6}{-1} = -6$, giving $\\mathbf{(0, -6)}$. (c) Two branches, one below-left and one above-right of the point where the asymptotes cross:<img src='data/grade-11/mid-year-mocks/img/set-01-q06-answer.svg' class='q-diagram' alt='Sketch of f with asymptotes x = 1 and y = 2'>(d) $y = \\dfrac{2x + 6}{x - 1} \\Rightarrow xy - y = 2x + 6 \\Rightarrow x(y - 2) = y + 6$, so $f^{-1}(x) = \\mathbf{\\dfrac{x + 6}{x - 2}}$, $x \\ne 2$. (e) $2x + 6 = 2x(x - 1) \\Rightarrow 2x^2 - 4x - 6 = 0 \\Rightarrow x^2 - 2x - 3 = 0 \\Rightarrow (x - 3)(x + 1) = 0$, so $x = \\mathbf{3}$ or $x = \\mathbf{-1}$. (Check: $f(3) = 6$ and $f(-1) = -2$ ✓.)"
  }
];
