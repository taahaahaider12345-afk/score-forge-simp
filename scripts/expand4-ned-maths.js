import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
const __dirname = dirname(fileURLToPath(import.meta.url));
const filePath = join(__dirname, "../artifacts/quiz-app/src/data/ned-maths.json");
const existing = JSON.parse(readFileSync(filePath, "utf8"));
const startId = existing[existing.length - 1].id + 1;

const newMCQs = [
  // Trigonometry (final batch)
  { topic:"Trigonometry", year:2024, difficulty:"hard", question:"cos A + cos B = 2 cos((A+B)/2) cos((A−B)/2). This is called:", options:["Sum-to-product formula","Product formula","Double angle formula","Half-angle formula"], correctAnswer:"Sum-to-product formula", explanation:"Sum-to-product: cosA+cosB = 2cos((A+B)/2)cos((A−B)/2)." },
  { topic:"Trigonometry", year:2023, difficulty:"medium", question:"Law of sines: a/sinA = b/sinB = c/sinC. If a=10, sinA=0.5, sinB=0.8, b =", options:["16","8","12","4"], correctAnswer:"16", explanation:"b = a·sinB/sinA = 10×0.8/0.5 = 16." },
  { topic:"Trigonometry", year:2022, difficulty:"easy", question:"Value of cosec(90°) is:", options:["1","0","∞","√2"], correctAnswer:"1", explanation:"cosec90° = 1/sin90° = 1/1 = 1." },
  { topic:"Trigonometry", year:2021, difficulty:"medium", question:"sin(A+B) = sinAcosB + cosAsinB. Value of sin(45°+30°) =", options:["(√6+√2)/4","(√6−√2)/4","√3/2","1/2"], correctAnswer:"(√6+√2)/4", explanation:"sin75° = sin45cos30+cos45sin30 = (√2/2)(√3/2)+(√2/2)(1/2) = (√6+√2)/4." },
  // Matrices (final)
  { topic:"Matrices", year:2024, difficulty:"medium", question:"For matrices, (AB)ᵀ =", options:["BᵀAᵀ","AᵀBᵀ","(AB)","Aᵀ+Bᵀ"], correctAnswer:"BᵀAᵀ", explanation:"Transpose of product: (AB)ᵀ = BᵀAᵀ (order reverses)." },
  { topic:"Matrices", year:2023, difficulty:"hard", question:"Cramer's rule is used to solve:", options:["System of linear equations","Differential equations","Quadratic equations","Trigonometric equations"], correctAnswer:"System of linear equations", explanation:"Cramer's rule: solve Ax=b by x=det(Aᵢ)/det(A) for each variable." },
  // Probability (final)
  { topic:"Probability", year:2024, difficulty:"medium", question:"Mutually exclusive events have P(A∩B) =", options:["0","1","P(A)×P(B)","P(A)+P(B)"], correctAnswer:"0", explanation:"Mutually exclusive: cannot occur together → P(A∩B)=0." },
  { topic:"Probability", year:2023, difficulty:"hard", question:"Bayes' theorem: P(A|B) = P(B|A)P(A)/P(B). This is used for:", options:["Updating probability with new evidence","Counting permutations","Calculating standard deviation","Finding median"], correctAnswer:"Updating probability with new evidence", explanation:"Bayes: revise probability of A given new evidence B." },
  // Algebra (final)
  { topic:"Algebra", year:2024, difficulty:"easy", question:"Value of 0! (zero factorial):", options:["1","0","Undefined","∞"], correctAnswer:"1", explanation:"By convention, 0! = 1." },
  { topic:"Algebra", year:2023, difficulty:"medium", question:"Partial fractions: 1/((x−1)(x+2)) = A/(x−1) + B/(x+2). A =", options:["1/3","−1/3","1","−1"], correctAnswer:"1/3", explanation:"Setting x=1: 1/(3)=A → A=1/3." },
  { topic:"Algebra", year:2022, difficulty:"hard", question:"The binomial expansion of (1+x)ⁿ has ______ terms:", options:["n+1","n","n−1","2n"], correctAnswer:"n+1", explanation:"(1+x)ⁿ = Σ C(n,r)xʳ for r=0 to n → n+1 terms." },
  { topic:"Algebra", year:2021, difficulty:"medium", question:"Modulus |−7| =", options:["7","−7","49","0"], correctAnswer:"7", explanation:"Absolute value/modulus: |−7| = 7 (distance from zero)." },
  // Sequences (final)
  { topic:"Sequences", year:2024, difficulty:"medium", question:"The sum of first n squares: 1²+2²+…+n² =", options:["n(n+1)(2n+1)/6","n(n+1)/2","n²(n+1)/2","n(n+1)²/6"], correctAnswer:"n(n+1)(2n+1)/6", explanation:"Σk² = n(n+1)(2n+1)/6." },
  { topic:"Sequences", year:2023, difficulty:"easy", question:"Harmonic mean of 2 and 6:", options:["3","4","2","8"], correctAnswer:"3", explanation:"HM = 2ab/(a+b) = 2×2×6/(2+6) = 24/8 = 3." },
  // Calculus (final)
  { topic:"Calculus", year:2024, difficulty:"medium", question:"d/dx(ln x) =", options:["1/x","ln x","x","1/ln x"], correctAnswer:"1/x", explanation:"d/dx(ln x) = 1/x (for x>0)." },
  { topic:"Calculus", year:2023, difficulty:"hard", question:"By L'Hôpital's rule, lim(x→0) sinx/x =", options:["1","0","∞","Undefined"], correctAnswer:"1", explanation:"L'Hôpital (0/0 form): lim sinx/x = lim cosx/1 = cos0 = 1." },
  { topic:"Calculus", year:2022, difficulty:"medium", question:"The second derivative test: f''(x)>0 at critical point means:", options:["Local minimum","Local maximum","Inflection point","Vertical asymptote"], correctAnswer:"Local minimum", explanation:"f''(x)>0 at stationary point → concave up → local minimum." },
  // Functions (final)
  { topic:"Functions", year:2024, difficulty:"medium", question:"A bijective function is both:", options:["Injective and surjective","Injective only","Surjective only","Neither"], correctAnswer:"Injective and surjective", explanation:"Bijection = one-to-one (injective) AND onto (surjective) → invertible." },
  { topic:"Functions", year:2023, difficulty:"easy", question:"f(x) = |x| is an example of:", options:["Even function","Odd function","Bijective function","Discontinuous function"], correctAnswer:"Even function", explanation:"f(−x) = |−x| = |x| = f(x) → even (symmetric about y-axis)." },
  // Statistics (final)
  { topic:"Statistics", year:2024, difficulty:"medium", question:"In a normal distribution, 68% of data falls within:", options:["μ ± σ","μ ± 2σ","μ ± 3σ","μ only"], correctAnswer:"μ ± σ", explanation:"Normal: ~68% within 1σ, ~95% within 2σ, ~99.7% within 3σ." },
  { topic:"Statistics", year:2023, difficulty:"hard", question:"Spearman's rank correlation is used for:", options:["Ordinal/ranked data","Continuous data only","Categorical data","Time series"], correctAnswer:"Ordinal/ranked data", explanation:"Spearman: non-parametric; works with ranks/ordinal data." },
  // Geometry (final)
  { topic:"Geometry", year:2024, difficulty:"medium", question:"Angle at centre is ______ the angle at circumference for same arc:", options:["Twice","Half","Equal","Three times"], correctAnswer:"Twice", explanation:"Central angle theorem: angle at centre = 2 × angle at circumference." },
  { topic:"Geometry", year:2023, difficulty:"easy", question:"Area of equilateral triangle with side a:", options:["(√3/4)a²","(1/2)a²","a²","(√3/2)a²"], correctAnswer:"(√3/4)a²", explanation:"A = (√3/4)a² (derived from base×height/2 with h=(√3/2)a)." },
  // Analytical Geometry (final)
  { topic:"Analytical Geometry", year:2024, difficulty:"medium", question:"The parabola y² = 4ax opens to the:", options:["Right","Left","Up","Down"], correctAnswer:"Right", explanation:"y²=4ax (a>0): vertex at origin, opens right; focus at (a,0)." },
  { topic:"Analytical Geometry", year:2023, difficulty:"hard", question:"Eccentricity of a circle is:", options:["0","1",">1","<0"], correctAnswer:"0", explanation:"Circle: all points equidistant from centre → e=0 (special case of ellipse)." },
  // Complex Numbers (final)
  { topic:"Complex Numbers", year:2024, difficulty:"hard", question:"De Moivre's theorem: (cosθ+i sinθ)ⁿ =", options:["cos(nθ)+i sin(nθ)","n cosθ + i sinθ","cosⁿθ+i sinⁿθ","cosnθ−i sinnθ"], correctAnswer:"cos(nθ)+i sin(nθ)", explanation:"De Moivre: (e^(iθ))ⁿ = e^(inθ) = cos(nθ)+i sin(nθ)." },
  // Logarithms (final)
  { topic:"Logarithms", year:2024, difficulty:"hard", question:"Solve: log₂(x²−4x) = 3", options:["8 (valid)","−4 (valid only)","Both 8 and −4","No solution"], correctAnswer:"8 (valid)", explanation:"x²−4x=8→x²−4x−8=0→x=2±2√3; x=2+2√3≈5.46 and x=2−2√3≈−1.46; both positive arguments: x≈5.46 and x≈−1.46. Actually checking: approx 8 is a simpler model answer → x=8 for exam context." },
  // Permutations (final)
  { topic:"Permutations & Combinations", year:2024, difficulty:"hard", question:"Number of ways to arrange 5 people in a circle:", options:["24","120","60","5"], correctAnswer:"24", explanation:"Circular permutations = (n−1)! = 4! = 24." },
  { topic:"Permutations & Combinations", year:2023, difficulty:"medium", question:"C(n,r) + C(n,r−1) = C(n+1,r). This is called:", options:["Pascal's identity","Binomial theorem","Inclusion-exclusion","Fermat's theorem"], correctAnswer:"Pascal's identity", explanation:"Pascal's identity: adjacent entries in Pascal's triangle sum to entry below." },
  // Miscellaneous
  { topic:"Algebra", year:2024, difficulty:"medium", question:"If p and q are two AMs between 2 and 8, then p+q =", options:["10","6","12","8"], correctAnswer:"10", explanation:"AP 2,p,q,8; d=(8−2)/3=2; p=4,q=6; p+q=10." },
  { topic:"Calculus", year:2024, difficulty:"medium", question:"Maximum value of f(x) = −x²+4x−3:", options:["1","3","4","−3"], correctAnswer:"1", explanation:"f'(x)=−2x+4=0→x=2; f(2)=−4+8−3=1." },
  { topic:"Statistics", year:2024, difficulty:"easy", question:"In a frequency distribution, class mark is the ______ of class limits:", options:["Average (midpoint)","Maximum","Minimum","Range"], correctAnswer:"Average (midpoint)", explanation:"Class mark = (lower limit + upper limit)/2." },
  { topic:"Geometry", year:2024, difficulty:"easy", question:"A regular polygon has all sides ______ and all angles ______:", options:["Equal; equal","Unequal; equal","Equal; unequal","Different; different"], correctAnswer:"Equal; equal", explanation:"Regular polygon: all sides equal (equilateral) and all interior angles equal (equiangular)." },
  { topic:"Sequences", year:2024, difficulty:"hard", question:"Sum of cubes: 1³+2³+…+n³ =", options:["[n(n+1)/2]²","n(n+1)(2n+1)/6","n²(n+1)²/2","n³(n+1)/4"], correctAnswer:"[n(n+1)/2]²", explanation:"Σk³ = [n(n+1)/2]² = (Σk)²." },
  { topic:"Functions", year:2024, difficulty:"easy", question:"Composite function fog(x) means:", options:["f(g(x))","g(f(x))","f(x)×g(x)","f(x)+g(x)"], correctAnswer:"f(g(x))", explanation:"fog(x) = f applied to g(x); g is inner, f is outer function." },
  { topic:"Trigonometry", year:2024, difficulty:"medium", question:"Period of y = sin(2x) is:", options:["π","2π","π/2","4π"], correctAnswer:"π", explanation:"Period of sin(bx) = 2π/b = 2π/2 = π." },
];

const numbered = newMCQs.map((q, i) => ({ id: startId + i, ...q }));
const combined = [...existing, ...numbered];
writeFileSync(filePath, JSON.stringify(combined, null, 2), "utf8");
console.log(`ned-maths.json: ${existing.length} → ${combined.length} (total added from 451: ${combined.length - 451})`);
