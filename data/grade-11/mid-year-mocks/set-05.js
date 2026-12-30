var PAPER = {
  title: "Mock paper 5 — Sections A and B (40 marks, calculator allowed)"
};

var QUESTIONS = [
  {
    id: 1,
    difficulty: 1,
    category: "Compound interest",
    question: "<em>Section A · Maximum mark: 5</em><br>Maya invests $4000$ euros in an account that pays $3.6\\%$ interest per year, compounded monthly. (a) Find the value of the investment after $5$ years. Give your answer to the nearest euro. [3] (b) Find the minimum number of complete years needed for the investment to be worth more than $6000$ euros. [2]",
    answer: "(a) The monthly rate is $\\dfrac{3.6\\%}{12} = 0.3\\%$, and $5$ years is $60$ months: $4000 \\times 1.003^{60} = 4787.57\\ldots \\approx \\mathbf{4788}$ euros. (b) Solve $4000 \\times 1.003^{12n} = 6000$ with a calculator: $n = 11.27\\ldots$ After $11$ years the value is about $5940$ euros and after $12$ years about $6157$ euros, so $\\mathbf{12}$ years are needed."
  },
  {
    id: 2,
    difficulty: 2,
    category: "Geometric sequences & series",
    question: "<em>Section A · Maximum mark: 6</em><br>A geometric sequence has first term $80$ and common ratio $0.85$. (a) Find the sixth term. [2] (b) Find the sum to infinity. [2] (c) Find the least value of $n$ for which the sum of the first $n$ terms is greater than $500$. [2]",
    answer: "(a) $u_6 = 80 \\times 0.85^5 = 35.496\\ldots \\approx \\mathbf{35.5}$. (b) $S_\\infty = \\dfrac{80}{1 - 0.85} = 533.33\\ldots \\approx \\mathbf{533}$. (c) $S_n = \\dfrac{80(1 - 0.85^n)}{0.15} > 500$. A calculator gives $S_{17} \\approx 499.7$ and $S_{18} \\approx 504.7$, so the least value is $n = \\mathbf{18}$."
  },
  {
    id: 3,
    difficulty: 2,
    category: "Exponential functions",
    question: "<em>Section A · Maximum mark: 5</em><br>Let $f(x) = 2^x - 3$ and $g(x) = 4 - x^2$, for $x \\in \\mathbb{R}$. (a) Write down the equation of the horizontal asymptote of the graph of $f$. [1] (b) Find the $x$-coordinates of the points where the graphs of $f$ and $g$ intersect. [2] (c) Hence solve the inequality $f(x) < g(x)$. [2]",
    answer: "(a) As $x$ becomes large and negative, $2^x$ approaches $0$, so the asymptote is $\\mathbf{y = -3}$. (b) Draw both graphs on a calculator and find where they cross: $x = \\mathbf{-2.61}$ and $x = \\mathbf{1.85}$ (3 s.f.).<img src='data/grade-11/mid-year-mocks/img/set-05-q03-answer.svg' class='q-diagram' alt='Graphs of f and g crossing at x = -2.61 and x = 1.85'>(c) The graph of $f$ is below the graph of $g$ between the two intersections: $\\mathbf{-2.61 < x < 1.85}$."
  },
  {
    id: 4,
    difficulty: 3,
    category: "The discriminant",
    question: "<em>Section A · Maximum mark: 6</em><br>The equation $2x^2 + (k - 3)x + k = 0$, where $k \\in \\mathbb{R}$, has two distinct real roots. (a) Show that $k^2 - 14k + 9 > 0$. [3] (b) Find the possible values of $k$. Give your answers correct to three significant figures. [3]",
    answer: "(a) Two distinct real roots means $\\Delta > 0$, with $a = 2$, $b = k - 3$, $c = k$: $$(k - 3)^2 - 4(2)(k) > 0$$ $$k^2 - 6k + 9 - 8k > 0$$ $$k^2 - 14k + 9 > 0$$ (b) The zeros of $k^2 - 14k + 9$ are $k = 7 \\pm \\sqrt{40}$, which are $0.6754\\ldots$ and $13.324\\ldots$ The quadratic in $k$ opens upwards, so it is positive outside its zeros: $\\mathbf{k < 0.675}$ or $\\mathbf{k > 13.3}$."
  },
  {
    id: 5,
    difficulty: 3,
    category: "Quadratic models",
    question: "<em>Section B · Maximum mark: 9</em><br>A ball is thrown upwards. Its height above the ground, $h$ metres, after $t$ seconds is modelled by $h(t) = -4.9t^2 + 18t + 1.6$, $t \\ge 0$. (a) Write down the height from which the ball is thrown. [1] (b) Find the maximum height of the ball. [2] (c) Find the time at which the ball hits the ground. [2] (d) Find the length of time for which the ball is more than $10$ metres above the ground. [2] (e) Use the discriminant to show that the ball never reaches a height of $20$ metres. [2]",
    answer: "(a) $h(0) = \\mathbf{1.6}$ metres. (b) The vertex is at $t = \\dfrac{-18}{2(-4.9)} = 1.836\\ldots$, and $h(1.836\\ldots) = 18.13\\ldots \\approx \\mathbf{18.1}$ metres. (c) Solve $-4.9t^2 + 18t + 1.6 = 0$ with a calculator: $t = -0.0868\\ldots$ or $t = 3.760\\ldots$ Since $t \\ge 0$, $t \\approx \\mathbf{3.76}$ seconds. (d) Solve $-4.9t^2 + 18t + 1.6 = 10$: $t = 0.5485\\ldots$ or $t = 3.1248\\ldots$ The ball is above $10$ metres between these times: $3.1248\\ldots - 0.5485\\ldots \\approx \\mathbf{2.58}$ seconds. (e) $h(t) = 20$ gives $-4.9t^2 + 18t - 18.4 = 0$. Then $\\Delta = 18^2 - 4(-4.9)(-18.4) = 324 - 360.64 = \\mathbf{-36.64}$. Since $\\Delta < 0$, the equation has no real solutions, so the ball never reaches $20$ metres."
  },
  {
    id: 6,
    difficulty: 3,
    category: "Exponential models",
    question: "<em>Section B · Maximum mark: 9</em><br>A cup of coffee cools in a room. Its temperature, $T$ °C, after $t$ minutes is modelled by $T(t) = 21 + 64(0.92)^t$, $t \\ge 0$. (a) Find the initial temperature of the coffee. [1] (b) Find the temperature after $10$ minutes. [2] (c) Find the time taken for the coffee to cool to $50$ °C. [2] (d) Write down the temperature of the room according to the model. [1]<br>A cup of tea in the same room is modelled by $T(t) = 21 + A b^t$, where $A$ and $b$ are constants. Its initial temperature is $90$ °C and its temperature after $8$ minutes is $60$ °C. (e) Find the value of $A$ and the value of $b$. [3]",
    answer: "(a) $T(0) = 21 + 64 = \\mathbf{85}$ °C. (b) $T(10) = 21 + 64(0.92)^{10} = 48.80\\ldots \\approx \\mathbf{48.8}$ °C. (c) $64(0.92)^t = 29 \\Rightarrow t = \\dfrac{\\log \\frac{29}{64}}{\\log 0.92} = 9.493\\ldots \\approx \\mathbf{9.49}$ minutes. (d) As $t$ increases, $(0.92)^t$ approaches $0$, so $T$ approaches $\\mathbf{21}$ °C. (e) $T(0) = 21 + A = 90 \\Rightarrow A = \\mathbf{69}$. Then $21 + 69b^8 = 60 \\Rightarrow b^8 = \\dfrac{39}{69} \\Rightarrow b = \\left(\\dfrac{39}{69}\\right)^{1/8} = 0.9311\\ldots \\approx \\mathbf{0.931}$."
  }
];
