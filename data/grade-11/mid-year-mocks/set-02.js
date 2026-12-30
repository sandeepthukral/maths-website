var PAPER = {
  title: "Mock paper 2 — Sections A and B (40 marks, no calculator)"
};

var QUESTIONS = [
  {
    id: 1,
    difficulty: 1,
    category: "Geometric sequences & series",
    question: "<em>Section A · Maximum mark: 5</em><br>In a geometric sequence, $u_2 = 6$ and $u_5 = 48$. (a) Find the common ratio and the first term. [3] (b) Find the sum of the first $8$ terms. [2]",
    answer: "(a) $\\dfrac{u_5}{u_2} = r^3 = 8 \\Rightarrow r = \\mathbf{2}$. Then $u_1 = \\dfrac{6}{2} = \\mathbf{3}$. (b) $S_8 = \\dfrac{3(2^8 - 1)}{2 - 1} = 3 \\times 255 = \\mathbf{765}$."
  },
  {
    id: 2,
    difficulty: 2,
    category: "Transformations of graphs",
    diagram: "data/grade-11/mid-year-mocks/img/set-02-q02.svg",
    question: "<em>Section A · Maximum mark: 5</em><br>The top diagram shows the graph of a function $f$ for $-3 \\le x \\le 3$. The points $A(-3, -1)$, $B(-1, 2)$ and $C(3, 0)$ lie on the graph. (a) Write down the coordinates of the images of $A$, $B$ and $C$ on the graph of $y = f(-x)$. [2]<br>Another function, $g$, can be written in the form $g(x) = a \\times f(x + b)$. The bottom diagram shows the graph of $g$. (b) Find the value of $a$ and the value of $b$. [3]",
    answer: "(a) $y = f(-x)$ is a reflection in the $y$-axis, so each $x$-coordinate changes sign: $\\mathbf{(3, -1)}$, $\\mathbf{(1, 2)}$ and $\\mathbf{(-3, 0)}$. (b) The graph of $g$ joins $(-5, 2)$, $(-3, -4)$ and $(1, 0)$. Every $x$-coordinate has moved $2$ to the left, so $b = \\mathbf{2}$. The $y$-coordinates $-1, 2, 0$ have become $2, -4, 0$, so each is multiplied by $-2$ and $a = \\mathbf{-2}$ (a vertical stretch of scale factor $2$ and a reflection in the $x$-axis)."
  },
  {
    id: 3,
    difficulty: 2,
    category: "Exponents & logarithms",
    question: "<em>Section A · Maximum mark: 5</em><br>Solve the equation $\\log_3 x + \\log_3 (x - 6) = 3$. [5]",
    answer: "$\\log_3 \\bigl(x(x - 6)\\bigr) = 3 \\Rightarrow x(x - 6) = 3^3 = 27$ $$x^2 - 6x - 27 = 0 \\Rightarrow (x - 9)(x + 3) = 0$$ So $x = 9$ or $x = -3$. Both logarithms need a positive argument, so $x > 6$ and $x = -3$ is rejected. The solution is $x = \\mathbf{9}$."
  },
  {
    id: 4,
    difficulty: 3,
    category: "The discriminant",
    question: "<em>Section A · Maximum mark: 6</em><br>The equation $kx^2 - 4x + (k - 3) = 0$, where $k \\in \\mathbb{R}$, $k \\ne 0$, has two distinct real roots. Find the possible values of $k$. [6]",
    answer: "Two distinct real roots means $\\Delta > 0$, with $a = k$, $b = -4$, $c = k - 3$: $$(-4)^2 - 4k(k - 3) > 0$$ $$16 - 4k^2 + 12k > 0$$ Divide by $-4$ and reverse the inequality: $$k^2 - 3k - 4 < 0$$ $$(k - 4)(k + 1) < 0$$ This is negative between the zeros, so $-1 < k < 4$. Since $k \\ne 0$, the possible values are $\\mathbf{-1 < k < 4,\\ k \\ne 0}$."
  },
  {
    id: 5,
    difficulty: 3,
    category: "Quadratic functions",
    question: "<em>Section B · Maximum mark: 10</em><br>Let $f(x) = 2x^2 - 12x + 14$, $x \\ge 3$. (a) Write $f(x)$ in the form $a(x - h)^2 + k$. [3] (b) Write down the coordinates of the vertex and the equation of the axis of symmetry of the curve $y = 2x^2 - 12x + 14$. [2] (c) State the domain and the range of $f^{-1}$. [2]<br>The curve $y = 2x^2 - 12x + 14$ is reflected in the $x$-axis and then translated $5$ units to the left to give the graph of a function $j$. (d) Write $j(x)$ in the form $a(x - h)^2 + k$. [3]",
    answer: "(a) $2(x^2 - 6x) + 14 = 2\\bigl((x - 3)^2 - 9\\bigr) + 14 = \\mathbf{2(x - 3)^2 - 4}$. (b) Vertex $\\mathbf{(3, -4)}$, axis of symmetry $\\mathbf{x = 3}$. (c) The domain of $f^{-1}$ is the range of $f$: $\\mathbf{x \\ge -4}$. The range of $f^{-1}$ is the domain of $f$: $\\mathbf{f^{-1}(x) \\ge 3}$. (d) Reflection in the $x$-axis gives $y = -2(x - 3)^2 + 4$. A translation $5$ left replaces $x$ by $x + 5$: $j(x) = -2(x + 5 - 3)^2 + 4 = \\mathbf{-2(x + 2)^2 + 4}$."
  },
  {
    id: 6,
    difficulty: 2,
    category: "Quadratic models",
    diagram: "data/grade-11/mid-year-mocks/img/set-02-q06.svg",
    question: "<em>Section B · Maximum mark: 9</em><br>A shop sells handmade candles. Its weekly profit is modelled by $P = 180 - 5(x - 8)^2$, where $P$ is the profit in euros and $x$ is the selling price of one candle in euros. The diagram shows the graph of $P$ against $x$. (a) Explain why $15$ euros is not a sensible selling price. [2]<br>In one week the shop made a profit of $100$ euros. (b) Find, according to the model, the lowest possible selling price that week. [5]<br>The shop wants to make its weekly profit as large as possible. (c) State, according to the model, (i) the maximum weekly profit (ii) the selling price that gives this profit. [2]",
    answer: "(a) When $x = 15$, $P = 180 - 5(7)^2 = 180 - 245 = \\mathbf{-65}$. The profit is negative, so the shop would lose money. (b) $180 - 5(x - 8)^2 = 100 \\Rightarrow 5(x - 8)^2 = 80 \\Rightarrow (x - 8)^2 = 16 \\Rightarrow x - 8 = \\pm 4$. So $x = 4$ or $x = 12$, and the lowest price is $\\mathbf{4}$ euros. (c) The vertex is $(8, 180)$. (i) $\\mathbf{180}$ euros (ii) $\\mathbf{8}$ euros"
  }
];
