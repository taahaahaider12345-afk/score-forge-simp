import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
const __dirname = dirname(fileURLToPath(import.meta.url));
const filePath = join(__dirname, "../artifacts/quiz-app/src/data/ned-maths.json");
const existing = JSON.parse(readFileSync(filePath, "utf8"));
const startId = existing[existing.length - 1].id + 1;

const newMCQs = [
  // Logarithms
  { topic:"Logarithms", year:2024, difficulty:"easy", question:"log₁₀(1000) =", options:["3","4","2","10"], correctAnswer:"3", explanation:"10³ = 1000, so log₁₀(1000)=3." },
  { topic:"Logarithms", year:2023, difficulty:"medium", question:"If log₂(x) = 5, then x =", options:["32","25","16","64"], correctAnswer:"32", explanation:"x = 2⁵ = 32." },
  { topic:"Logarithms", year:2022, difficulty:"medium", question:"log(ab) equals:", options:["log a + log b","log a − log b","log a × log b","log a / log b"], correctAnswer:"log a + log b", explanation:"Product rule: log(ab) = log a + log b." },
  { topic:"Logarithms", year:2021, difficulty:"hard", question:"If log 2 = 0.301, then log 50 =", options:["1.699","1.301","0.699","2.301"], correctAnswer:"1.699", explanation:"log 50 = log(100/2) = 2 − log2 = 2 − 0.301 = 1.699." },
  { topic:"Logarithms", year:2020, difficulty:"medium", question:"log_a(a^n) =", options:["n","a","1","aⁿ"], correctAnswer:"n", explanation:"By definition: log_a(aⁿ) = n." },
  // Probability
  { topic:"Probability", year:2024, difficulty:"easy", question:"A fair coin is tossed. Probability of getting heads:", options:["1/2","1/4","1","0"], correctAnswer:"1/2", explanation:"Equal outcomes: P(H) = 1/2." },
  { topic:"Probability", year:2023, difficulty:"medium", question:"Two dice are rolled. Probability of getting a sum of 7:", options:["1/6","5/36","7/36","1/12"], correctAnswer:"1/6", explanation:"Favorable pairs: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6; total = 36; P = 6/36 = 1/6." },
  { topic:"Probability", year:2022, difficulty:"medium", question:"From a deck of 52 cards, probability of drawing a king:", options:["1/13","4/52 only","1/4","1/52"], correctAnswer:"1/13", explanation:"P = 4/52 = 1/13." },
  { topic:"Probability", year:2021, difficulty:"hard", question:"If P(A) = 0.4 and P(B) = 0.3 and A,B are independent, P(A∩B) =", options:["0.12","0.7","0.58","0.1"], correctAnswer:"0.12", explanation:"Independence: P(A∩B) = P(A)×P(B) = 0.4×0.3 = 0.12." },
  { topic:"Probability", year:2020, difficulty:"medium", question:"P(A∪B) = P(A)+P(B)−P(A∩B). If P(A)=0.5, P(B)=0.4, P(A∩B)=0.2:", options:["0.7","0.9","0.6","0.3"], correctAnswer:"0.7", explanation:"P(A∪B) = 0.5+0.4−0.2 = 0.7." },
  // Permutations and Combinations
  { topic:"Permutations & Combinations", year:2024, difficulty:"easy", question:"The value of 5! is:", options:["120","60","24","100"], correctAnswer:"120", explanation:"5! = 5×4×3×2×1 = 120." },
  { topic:"Permutations & Combinations", year:2023, difficulty:"medium", question:"C(8,3) =", options:["56","24","336","168"], correctAnswer:"56", explanation:"C(8,3) = 8!/(3!×5!) = (8×7×6)/(6) = 56." },
  { topic:"Permutations & Combinations", year:2022, difficulty:"medium", question:"Number of ways to arrange letters in the word MATHS:", options:["120","60","24","720"], correctAnswer:"120", explanation:"5 distinct letters → P = 5! = 120." },
  { topic:"Permutations & Combinations", year:2021, difficulty:"hard", question:"In how many ways can 3 boys and 2 girls be seated in a row?", options:["120","60","12","24"], correctAnswer:"120", explanation:"Total 5 people → 5! = 120 arrangements." },
  { topic:"Permutations & Combinations", year:2020, difficulty:"medium", question:"P(7,2) =", options:["42","21","14","7"], correctAnswer:"42", explanation:"P(7,2) = 7×6 = 42." },
  // Analytical Geometry
  { topic:"Analytical Geometry", year:2024, difficulty:"easy", question:"Distance between (0,0) and (3,4) is:", options:["5","7","4","3"], correctAnswer:"5", explanation:"d = √(3²+4²) = √25 = 5." },
  { topic:"Analytical Geometry", year:2023, difficulty:"medium", question:"The slope of the line y = 3x − 7 is:", options:["3","−7","7","−3"], correctAnswer:"3", explanation:"y = mx + c; m = 3." },
  { topic:"Analytical Geometry", year:2022, difficulty:"medium", question:"Midpoint of (2,4) and (6,8) is:", options:["(4,6)","(8,12)","(3,5)","(2,4)"], correctAnswer:"(4,6)", explanation:"Midpoint = ((2+6)/2, (4+8)/2) = (4,6)." },
  { topic:"Analytical Geometry", year:2021, difficulty:"hard", question:"The equation of a circle with centre (0,0) and radius 5 is:", options:["x²+y²=25","x²+y²=5","x+y=5","x²+y²=10"], correctAnswer:"x²+y²=25", explanation:"Standard: x²+y²=r² = 25." },
  { topic:"Analytical Geometry", year:2020, difficulty:"medium", question:"Two lines are perpendicular if m₁×m₂ =", options:["−1","0","1","∞"], correctAnswer:"−1", explanation:"For perpendicular lines: m₁×m₂ = −1." },
  // Matrices
  { topic:"Matrices", year:2024, difficulty:"easy", question:"Order of a 2×3 matrix multiplied by a 3×4 matrix:", options:["2×4","3×3","2×3","3×4"], correctAnswer:"2×4", explanation:"(m×n)·(n×p) = m×p; 2×3 × 3×4 = 2×4." },
  { topic:"Matrices", year:2023, difficulty:"medium", question:"The determinant of [[2,1],[4,3]] is:", options:["2","10","−2","6"], correctAnswer:"2", explanation:"det = 2×3 − 1×4 = 6−4 = 2." },
  { topic:"Matrices", year:2022, difficulty:"medium", question:"A square matrix A is singular if:", options:["det(A) = 0","det(A) = 1","A is diagonal","A is symmetric"], correctAnswer:"det(A) = 0", explanation:"Singular matrix: determinant = 0 → no inverse exists." },
  { topic:"Matrices", year:2021, difficulty:"hard", question:"If A = [[1,2],[3,4]], trace(A) =", options:["5","10","−2","7"], correctAnswer:"5", explanation:"Trace = sum of diagonal = 1+4 = 5." },
  { topic:"Matrices", year:2020, difficulty:"medium", question:"The identity matrix I satisfies:", options:["AI = IA = A","AI = 0","IA = I","AI = 2A"], correctAnswer:"AI = IA = A", explanation:"Identity: multiplying any matrix by I leaves it unchanged." },
  // Functions and Graphs
  { topic:"Functions", year:2024, difficulty:"easy", question:"f(x) = x² − 4. Value of f(3) =", options:["5","9","−1","13"], correctAnswer:"5", explanation:"f(3) = 9−4 = 5." },
  { topic:"Functions", year:2023, difficulty:"medium", question:"Domain of f(x) = 1/(x−2) is:", options:["All real except x=2","All real","x>2","x<2"], correctAnswer:"All real except x=2", explanation:"Denominator ≠ 0 → x ≠ 2." },
  { topic:"Functions", year:2022, difficulty:"medium", question:"The range of f(x) = x² is:", options:["[0,∞)","(−∞,∞)","(0,∞)","(−∞,0]"], correctAnswer:"[0,∞)", explanation:"x² ≥ 0 for all real x." },
  { topic:"Functions", year:2021, difficulty:"hard", question:"If f(x) = 2x+1 and g(x) = x², then f(g(3)) =", options:["19","10","37","7"], correctAnswer:"19", explanation:"g(3)=9; f(9)=18+1=19." },
  { topic:"Functions", year:2020, difficulty:"medium", question:"An even function satisfies:", options:["f(−x) = f(x)","f(−x) = −f(x)","f(x) = f(x+1)","f(0) = 0"], correctAnswer:"f(−x) = f(x)", explanation:"Even function: symmetric about y-axis." },
  // Sequences and Series
  { topic:"Sequences", year:2024, difficulty:"easy", question:"Sum of first 10 natural numbers:", options:["55","50","45","100"], correctAnswer:"55", explanation:"S = n(n+1)/2 = 10×11/2 = 55." },
  { topic:"Sequences", year:2023, difficulty:"medium", question:"10th term of AP 3, 7, 11, … is:", options:["39","43","35","47"], correctAnswer:"39", explanation:"aₙ = a+(n−1)d = 3+9×4 = 39." },
  { topic:"Sequences", year:2022, difficulty:"medium", question:"Sum of infinite GP with a=4, r=1/2 is:", options:["8","4","16","∞"], correctAnswer:"8", explanation:"S∞ = a/(1−r) = 4/(1−0.5) = 8." },
  { topic:"Sequences", year:2021, difficulty:"hard", question:"If a GP has first term 2 and sum to infinity 6, then r =", options:["2/3","1/3","1/2","3/4"], correctAnswer:"2/3", explanation:"S∞ = a/(1−r) → 6 = 2/(1−r) → 1−r=1/3 → r=2/3." },
  { topic:"Sequences", year:2020, difficulty:"medium", question:"Arithmetic mean of 8 and 14 is:", options:["11","10","12","9"], correctAnswer:"11", explanation:"AM = (8+14)/2 = 11." },
  // Calculus
  { topic:"Calculus", year:2024, difficulty:"medium", question:"∫(3x²)dx =", options:["x³+C","6x+C","x²+C","3x+C"], correctAnswer:"x³+C", explanation:"∫3x²dx = 3×(x³/3)+C = x³+C." },
  { topic:"Calculus", year:2023, difficulty:"medium", question:"d/dx(sin x) =", options:["cos x","−cos x","−sin x","tan x"], correctAnswer:"cos x", explanation:"Standard derivative: d/dx(sin x) = cos x." },
  { topic:"Calculus", year:2022, difficulty:"easy", question:"d/dx(xⁿ) =", options:["nxⁿ⁻¹","xⁿ⁺¹","n/x","nxⁿ"], correctAnswer:"nxⁿ⁻¹", explanation:"Power rule: derivative of xⁿ = nxⁿ⁻¹." },
  { topic:"Calculus", year:2021, difficulty:"hard", question:"∫₀¹ x dx =", options:["1/2","1","0","2"], correctAnswer:"1/2", explanation:"[x²/2]₀¹ = 1/2−0 = 1/2." },
];

const numbered = newMCQs.map((q, i) => ({ id: startId + i, ...q }));
const combined = [...existing, ...numbered];
writeFileSync(filePath, JSON.stringify(combined, null, 2), "utf8");
console.log(`ned-maths.json: ${existing.length} → ${combined.length} (added ${numbered.length})`);
