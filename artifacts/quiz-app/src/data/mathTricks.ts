export type TrickMCQ = {
  q: string;
  options: string[];
  answer: number; // index 0-3
  solution: string;
};

export type Trick = {
  title: string;
  explanation: string;
  example: string;
};

export type TrickTopic = {
  slug: string;
  name: string;
  blurb: string;
  tricks: Trick[];
  quiz: TrickMCQ[];
};

export const trickTopics: TrickTopic[] = [
  {
    slug: "algebra",
    name: "Algebra",
    blurb: "Identities, factoring shortcuts and quick substitution.",
    tricks: [
      {
        title: "(a+b)² and (a−b)² instantly",
        explanation: "Use a²+b²±2ab. Square the parts, then add or subtract twice the product. Avoids full FOIL expansion.",
        example: "(102)² = (100+2)² = 10000 + 400 + 4 = 10404.",
      },
      {
        title: "Difference of squares",
        explanation: "a²−b² = (a−b)(a+b). Spot two squares with a minus sign and factor in one step.",
        example: "97×103 = (100−3)(100+3) = 10000−9 = 9991.",
      },
      {
        title: "Plug-in option testing",
        explanation: "If options are numbers, substitute each into the equation instead of solving algebraically. Often 5–10× faster.",
        example: "x²−5x+6=0, try x=2: 4−10+6=0 ✓.",
      },
      {
        title: "Sum/product of roots",
        explanation: "For ax²+bx+c=0: sum = −b/a, product = c/a. Reads roots without solving.",
        example: "x²−7x+12=0 → sum 7, product 12 → roots 3,4.",
      },
    ],
    quiz: [
      { q: "Value of 101² is:", options: ["10201", "10101", "10210", "11001"], answer: 0, solution: "(100+1)² = 10000+200+1 = 10201." },
      { q: "Factor x²−16:", options: ["(x−4)(x+4)", "(x−8)(x+2)", "(x−2)²", "(x+4)²"], answer: 0, solution: "Difference of squares: a²−b²=(a−b)(a+b)." },
      { q: "If x+y=10 and xy=21, then x²+y² =", options: ["58", "79", "42", "100"], answer: 0, solution: "(x+y)²−2xy = 100−42 = 58." },
      { q: "Roots of x²−5x+6=0:", options: ["2,3", "1,6", "−2,−3", "3,−2"], answer: 0, solution: "Sum 5, product 6 → 2 and 3." },
      { q: "98 × 102 =", options: ["9996", "9996.5", "10004", "9986"], answer: 0, solution: "(100−2)(100+2)=10000−4=9996." },
    ],
  },
  {
    slug: "calculus",
    name: "Calculus",
    blurb: "Limits, basic derivatives and quick rules.",
    tricks: [
      {
        title: "L'Hôpital for 0/0",
        explanation: "If a limit gives 0/0 or ∞/∞, differentiate top and bottom separately and re-evaluate.",
        example: "lim x→0 sin x/x = cos 0 / 1 = 1.",
      },
      {
        title: "Power rule speed",
        explanation: "d/dx(xⁿ) = n·xⁿ⁻¹. Memorise once, apply everywhere.",
        example: "d/dx(x⁵) = 5x⁴.",
      },
      {
        title: "Chain rule in one breath",
        explanation: "Outer derivative × inner derivative. Differentiate the wrapper first, keep inside, then multiply by inside's derivative.",
        example: "d/dx sin(3x) = cos(3x)·3.",
      },
    ],
    quiz: [
      { q: "d/dx of x³:", options: ["3x²", "x²", "3x", "x⁴/4"], answer: 0, solution: "Power rule: nxⁿ⁻¹." },
      { q: "lim x→0 (sin x)/x =", options: ["1", "0", "∞", "−1"], answer: 0, solution: "Standard limit." },
      { q: "d/dx of cos x:", options: ["−sin x", "sin x", "−cos x", "tan x"], answer: 0, solution: "Memorised derivative." },
      { q: "d/dx of (2x+1)⁴:", options: ["8(2x+1)³", "4(2x+1)³", "2(2x+1)³", "(2x+1)³"], answer: 0, solution: "Chain: 4(2x+1)³·2." },
      { q: "lim x→2 (x²−4)/(x−2):", options: ["4", "2", "0", "undefined"], answer: 0, solution: "Factor: (x+2)(x−2)/(x−2)=x+2 → 4." },
    ],
  },
  {
    slug: "integration",
    name: "Integration",
    blurb: "Standard integrals and reverse power rule.",
    tricks: [
      {
        title: "Reverse power rule",
        explanation: "∫xⁿ dx = xⁿ⁺¹/(n+1) + C, for n≠−1. Add one to the power, divide by the new power.",
        example: "∫x³ dx = x⁴/4 + C.",
      },
      {
        title: "Constant pull-out",
        explanation: "Constants slide outside the integral. Simplifies arithmetic before integrating.",
        example: "∫5x² dx = 5·x³/3 = 5x³/3 + C.",
      },
      {
        title: "Memorise the basics",
        explanation: "∫sin x = −cos x, ∫cos x = sin x, ∫1/x = ln|x|, ∫eˣ = eˣ. Recognise on sight.",
        example: "∫(eˣ+1/x) dx = eˣ + ln|x| + C.",
      },
    ],
    quiz: [
      { q: "∫x² dx =", options: ["x³/3 + C", "2x + C", "x³ + C", "x²/2 + C"], answer: 0, solution: "Reverse power rule." },
      { q: "∫cos x dx =", options: ["sin x + C", "−sin x + C", "cos x + C", "tan x + C"], answer: 0, solution: "Standard." },
      { q: "∫1/x dx =", options: ["ln|x| + C", "1/x² + C", "x + C", "−1/x² + C"], answer: 0, solution: "Standard log integral." },
      { q: "∫eˣ dx =", options: ["eˣ + C", "xeˣ + C", "eˣ/x + C", "ln x + C"], answer: 0, solution: "Self-derivative." },
      { q: "∫6x dx =", options: ["3x² + C", "6x² + C", "x² + C", "6 + C"], answer: 0, solution: "6·x²/2 = 3x²." },
    ],
  },
  {
    slug: "differentiation",
    name: "Differentiation",
    blurb: "Product, quotient and chain shortcuts.",
    tricks: [
      {
        title: "Product rule",
        explanation: "(uv)' = u'v + uv'. First diff × second + first × second diff.",
        example: "d/dx(x·sin x) = sin x + x·cos x.",
      },
      {
        title: "Quotient rule",
        explanation: "(u/v)' = (u'v − uv')/v². Low d-high minus high d-low over low squared.",
        example: "d/dx(x/cos x) = (cos x + x sin x)/cos²x.",
      },
      {
        title: "Implicit differentiation",
        explanation: "Differentiate both sides w.r.t. x, attach dy/dx whenever you differentiate y, then solve.",
        example: "x²+y²=1 → 2x+2y·dy/dx=0 → dy/dx=−x/y.",
      },
    ],
    quiz: [
      { q: "d/dx(x·eˣ):", options: ["eˣ(1+x)", "eˣ", "xeˣ", "x+eˣ"], answer: 0, solution: "Product rule: eˣ + xeˣ." },
      { q: "d/dx(tan x):", options: ["sec²x", "sec x", "−csc²x", "cot x"], answer: 0, solution: "Standard." },
      { q: "d/dx(ln x):", options: ["1/x", "x", "ln x", "1/x²"], answer: 0, solution: "Standard." },
      { q: "If y=x²+y², dy/dx at (1,1)·… simply d/dx(x²)=", options: ["2x", "x²", "2", "x"], answer: 0, solution: "Power rule." },
      { q: "d/dx(sin²x):", options: ["2sin x cos x", "2sin x", "cos²x", "−sin 2x"], answer: 0, solution: "Chain: 2sin x·cos x = sin 2x." },
    ],
  },
  {
    slug: "trigonometry",
    name: "Trigonometry",
    blurb: "Identities, special angles and quadrant signs.",
    tricks: [
      {
        title: "Pythagorean identity",
        explanation: "sin²θ + cos²θ = 1. Rearrange to swap one for the other instantly.",
        example: "If sin θ = 3/5, cos θ = 4/5 (positive in Q1).",
      },
      {
        title: "ASTC rule",
        explanation: "Quadrants: All, Sin, Tan, Cos positive (Q1→Q4). Fixes the sign in seconds.",
        example: "sin 150° is in Q2 → positive → sin 30° = 1/2.",
      },
      {
        title: "Special angle table",
        explanation: "Memorise 0,30,45,60,90. sin: 0, ½, √2/2, √3/2, 1. cos reverses the list.",
        example: "tan 45° = 1, sin 60° = √3/2.",
      },
    ],
    quiz: [
      { q: "sin 30° =", options: ["1/2", "√3/2", "1", "√2/2"], answer: 0, solution: "Special angle." },
      { q: "cos² 30° + sin² 30° =", options: ["1", "0", "√3/2", "1/2"], answer: 0, solution: "Pythagorean identity." },
      { q: "tan 45° =", options: ["1", "0", "√3", "1/√3"], answer: 0, solution: "Special angle." },
      { q: "sin 150° =", options: ["1/2", "−1/2", "√3/2", "0"], answer: 0, solution: "Q2 → +sin 30°=1/2." },
      { q: "If cos θ = 0, θ =", options: ["90°", "0°", "45°", "180°"], answer: 0, solution: "cos 90°=0." },
    ],
  },
  {
    slug: "geometry",
    name: "Geometry",
    blurb: "Triangle, circle and polygon shortcuts.",
    tricks: [
      {
        title: "Angle sum",
        explanation: "Triangle = 180°, quadrilateral = 360°, n-gon = (n−2)·180°.",
        example: "Pentagon interior sum = 3·180° = 540°.",
      },
      {
        title: "Pythagoras",
        explanation: "a²+b²=c² for right triangles. Spot 3-4-5, 5-12-13, 8-15-17.",
        example: "Legs 6,8 → hyp 10 (3-4-5 ×2).",
      },
      {
        title: "Circle basics",
        explanation: "C = 2πr, A = πr². Angle in semicircle = 90°.",
        example: "r=7 → A = π·49 ≈ 154.",
      },
    ],
    quiz: [
      { q: "Sum of interior angles of a hexagon:", options: ["720°", "540°", "360°", "900°"], answer: 0, solution: "(6−2)·180=720." },
      { q: "Hypotenuse with legs 9,12:", options: ["15", "13", "21", "16"], answer: 0, solution: "3-4-5 ×3." },
      { q: "Area of circle r=5:", options: ["25π", "10π", "5π", "50π"], answer: 0, solution: "πr²." },
      { q: "Angle in semicircle:", options: ["90°", "60°", "180°", "45°"], answer: 0, solution: "Thales' theorem." },
      { q: "Each angle of an equilateral △:", options: ["60°", "45°", "90°", "30°"], answer: 0, solution: "180/3." },
    ],
  },
  {
    slug: "conics",
    name: "Conics",
    blurb: "Quick ID of circle, parabola, ellipse, hyperbola.",
    tricks: [
      {
        title: "ID by equation",
        explanation: "Equal x²,y² coefficients & same sign → circle. Only one squared → parabola. Different positive coefficients → ellipse. Opposite signs → hyperbola.",
        example: "x²+y²=9 → circle r=3.",
      },
      {
        title: "Standard forms",
        explanation: "Circle: x²+y²=r². Parabola: y²=4ax. Ellipse: x²/a²+y²/b²=1. Hyperbola: x²/a²−y²/b²=1.",
        example: "y²=8x → parabola, 4a=8, a=2.",
      },
    ],
    quiz: [
      { q: "x²+y²=25 is a:", options: ["Circle r=5", "Ellipse", "Parabola", "Hyperbola"], answer: 0, solution: "r²=25." },
      { q: "y²=12x is a parabola with 4a =", options: ["12", "6", "3", "4"], answer: 0, solution: "Compare to y²=4ax." },
      { q: "x²/9 + y²/4 = 1 is an:", options: ["Ellipse", "Circle", "Hyperbola", "Line"], answer: 0, solution: "Different positive denominators." },
      { q: "x²−y²=1 is a:", options: ["Hyperbola", "Circle", "Ellipse", "Parabola"], answer: 0, solution: "Opposite signs." },
      { q: "Radius of x²+y²=49:", options: ["7", "49", "14", "√49/2"], answer: 0, solution: "√49=7." },
    ],
  },
  {
    slug: "arithmetic",
    name: "Arithmetic",
    blurb: "Percent, ratio and quick multiplication.",
    tricks: [
      {
        title: "10% method",
        explanation: "Find 10% (move decimal), then scale. 15%=10%+5% (half of 10%).",
        example: "15% of 240 = 24+12 = 36.",
      },
      {
        title: "Multiply by 11",
        explanation: "For a 2-digit ab: write a (a+b) b. Carry if (a+b)≥10.",
        example: "11×34 = 3 (7) 4 = 374.",
      },
      {
        title: "Percent change",
        explanation: "Change = (new−old)/old × 100. Watch the sign and the base.",
        example: "80→100: 20/80=25% increase.",
      },
    ],
    quiz: [
      { q: "20% of 350 =", options: ["70", "60", "80", "35"], answer: 0, solution: "10%=35 → ×2=70." },
      { q: "11 × 27 =", options: ["297", "287", "317", "277"], answer: 0, solution: "2(9)7=297." },
      { q: "Increase from 50 to 65 is:", options: ["30%", "15%", "25%", "20%"], answer: 0, solution: "15/50=0.30." },
      { q: "Ratio 18:24 simplified:", options: ["3:4", "2:3", "4:5", "9:16"], answer: 0, solution: "÷6." },
      { q: "5% of 800 =", options: ["40", "50", "80", "20"], answer: 0, solution: "10%=80 → half=40." },
    ],
  },
  {
    slug: "logarithms",
    name: "Logarithms",
    blurb: "Laws of logs for fast simplification.",
    tricks: [
      {
        title: "Three log laws",
        explanation: "log(ab)=log a+log b; log(a/b)=log a−log b; log(aⁿ)=n log a.",
        example: "log 200 = log 2 + log 100 = 0.301 + 2 = 2.301.",
      },
      {
        title: "Change of base",
        explanation: "log_b a = log a / log b. Lets you use any base on a calculator.",
        example: "log₂ 8 = log 8 / log 2 = 3.",
      },
      {
        title: "Power down",
        explanation: "log(aⁿ)=n log a lets you pull exponents in front instantly.",
        example: "log 3⁴ = 4 log 3.",
      },
    ],
    quiz: [
      { q: "log₁₀ 1000 =", options: ["3", "2", "10", "100"], answer: 0, solution: "10³=1000." },
      { q: "log 2 + log 5 =", options: ["1", "0", "log 7", "10"], answer: 0, solution: "log 10 = 1." },
      { q: "log₂ 32 =", options: ["5", "4", "6", "3"], answer: 0, solution: "2⁵=32." },
      { q: "log(a²) =", options: ["2 log a", "log 2a", "(log a)²", "a log 2"], answer: 0, solution: "Power law." },
      { q: "log₁₀ 0.01 =", options: ["−2", "2", "−1", "0"], answer: 0, solution: "10⁻²=0.01." },
    ],
  },
  {
    slug: "probability",
    name: "Probability",
    blurb: "Counting outcomes the quick way.",
    tricks: [
      {
        title: "Favourable / Total",
        explanation: "P(event) = favourable outcomes ÷ total outcomes. Always between 0 and 1.",
        example: "P(even on a die) = 3/6 = 1/2.",
      },
      {
        title: "Independent AND",
        explanation: "Independent events: P(A and B) = P(A)·P(B).",
        example: "P(two heads) = 1/2·1/2 = 1/4.",
      },
      {
        title: "Complement",
        explanation: "P(not A) = 1 − P(A). Often faster than counting directly.",
        example: "P(at least one head in 2 flips) = 1 − 1/4 = 3/4.",
      },
    ],
    quiz: [
      { q: "P(getting a 6 on a die):", options: ["1/6", "1/3", "1/2", "1/12"], answer: 0, solution: "1 favourable / 6 total." },
      { q: "P(two tails in two flips):", options: ["1/4", "1/2", "1/3", "1/8"], answer: 0, solution: "1/2·1/2." },
      { q: "P(not rolling a 1) on a die:", options: ["5/6", "1/6", "1/2", "2/3"], answer: 0, solution: "Complement." },
      { q: "P(red from deck of 52):", options: ["1/2", "1/4", "1/13", "1/26"], answer: 0, solution: "26/52." },
      { q: "P(sum=7 with two dice):", options: ["6/36", "5/36", "1/6 wrong", "4/36"], answer: 0, solution: "6 favourable pairs / 36." },
    ],
  },
  {
    slug: "sequences",
    name: "Sequences & Series",
    blurb: "AP, GP formulas to skip listing terms.",
    tricks: [
      {
        title: "AP nth term",
        explanation: "aₙ = a + (n−1)d. Common difference d; jump straight to any term.",
        example: "2,5,8,…: a₁₀ = 2 + 9·3 = 29.",
      },
      {
        title: "AP sum",
        explanation: "Sₙ = n/2·(first + last) = n/2·(2a+(n−1)d).",
        example: "Sum 1..100 = 100/2·(1+100)=5050.",
      },
      {
        title: "GP nth term",
        explanation: "aₙ = a·rⁿ⁻¹. Multiplicative pattern with common ratio r.",
        example: "3,6,12,…: a₅ = 3·2⁴ = 48.",
      },
    ],
    quiz: [
      { q: "10th term of 3,7,11,…:", options: ["39", "37", "40", "43"], answer: 0, solution: "3+9·4=39." },
      { q: "Sum 1+2+…+50:", options: ["1275", "1225", "1250", "2550"], answer: 0, solution: "50·51/2." },
      { q: "5th term of 2,6,18,…:", options: ["162", "54", "108", "486"], answer: 0, solution: "2·3⁴=162." },
      { q: "Common difference of 12,9,6,3:", options: ["−3", "3", "−6", "0"], answer: 0, solution: "Each step −3." },
      { q: "Sum of first 20 odd numbers:", options: ["400", "380", "420", "200"], answer: 0, solution: "n² = 20²." },
    ],
  },
  {
    slug: "coordinate-geometry",
    name: "Coordinate Geometry",
    blurb: "Distance, slope and line equations.",
    tricks: [
      {
        title: "Distance formula",
        explanation: "d = √((x₂−x₁)² + (y₂−y₁)²). Pythagoras on coordinates.",
        example: "(1,2) to (4,6): √(9+16)=5.",
      },
      {
        title: "Slope",
        explanation: "m = (y₂−y₁)/(x₂−x₁). Parallel: same m. Perpendicular: product = −1.",
        example: "Line through (0,0)(2,4): m=2.",
      },
      {
        title: "Midpoint",
        explanation: "M = ((x₁+x₂)/2, (y₁+y₂)/2). Just average each coordinate.",
        example: "Midpoint of (2,4)(6,10) = (4,7).",
      },
    ],
    quiz: [
      { q: "Distance (0,0)→(3,4):", options: ["5", "7", "4", "√7"], answer: 0, solution: "3-4-5." },
      { q: "Slope of line through (1,2),(3,8):", options: ["3", "2", "6", "1/3"], answer: 0, solution: "(8−2)/(3−1)=3." },
      { q: "Midpoint of (−2,3),(4,7):", options: ["(1,5)", "(2,5)", "(1,4)", "(3,5)"], answer: 0, solution: "Average coords." },
      { q: "Slope of a horizontal line:", options: ["0", "1", "∞", "−1"], answer: 0, solution: "No rise." },
      { q: "Perpendicular slope to m=2:", options: ["−1/2", "1/2", "−2", "2"], answer: 0, solution: "Product=−1." },
    ],
  },
  {
    slug: "aptitude",
    name: "Misc Aptitude",
    blurb: "Speed, work and option elimination.",
    tricks: [
      {
        title: "Speed = Distance/Time",
        explanation: "Pick any two to find the third. Keep units consistent (km/h vs m/s: ×5/18 to convert).",
        example: "120 km in 2 h → 60 km/h.",
      },
      {
        title: "Work rate",
        explanation: "If A does it in a days, A's rate = 1/a per day. Add rates for together time.",
        example: "A:6d, B:3d → 1/6+1/3=1/2 → 2 days.",
      },
      {
        title: "Eliminate impossible options",
        explanation: "Use sign, units, magnitude, or parity to discard 2–3 options before computing.",
        example: "Negative answer impossible for length → cut −ve options.",
      },
    ],
    quiz: [
      { q: "180 km in 3 h speed:", options: ["60 km/h", "50 km/h", "90 km/h", "30 km/h"], answer: 0, solution: "D/T." },
      { q: "A:4d, B:4d together:", options: ["2 d", "8 d", "4 d", "1 d"], answer: 0, solution: "1/4+1/4=1/2 → 2 days." },
      { q: "Convert 72 km/h to m/s:", options: ["20", "25", "15", "36"], answer: 0, solution: "72·5/18." },
      { q: "Time for 90 km at 45 km/h:", options: ["2 h", "1.5 h", "3 h", "0.5 h"], answer: 0, solution: "T=D/S." },
      { q: "A alone 10d, A+B 6d → B alone:", options: ["15 d", "12 d", "20 d", "4 d"], answer: 0, solution: "1/6−1/10=1/15." },
    ],
  },
];

export const trickTopicsBySlug: Record<string, TrickTopic> = Object.fromEntries(
  trickTopics.map((t) => [t.slug, t]),
);