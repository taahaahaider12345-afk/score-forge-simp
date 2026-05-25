import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
const __dirname = dirname(fileURLToPath(import.meta.url));
const filePath = join(__dirname, "../artifacts/quiz-app/src/data/ned-maths.json");
const existing = JSON.parse(readFileSync(filePath, "utf8"));
const startId = existing[existing.length - 1].id + 1;

const newMCQs = [
  // Matrices (expanded)
  { topic:"Matrices", year:2024, difficulty:"medium", question:"If A = [[1,0],[0,1]], then A² =", options:["[[1,0],[0,1]]","[[2,0],[0,2]]","[[0,1],[1,0]]","[[1,1],[1,1]]"], correctAnswer:"[[1,0],[0,1]]", explanation:"I² = I (identity matrix is its own square)." },
  { topic:"Matrices", year:2023, difficulty:"hard", question:"Inverse of [[2,1],[5,3]] is:", options:["[[3,−1],[−5,2]]","[[3,1],[5,2]]","[[−3,1],[5,−2]]","[[2,−1],[−5,3]]"], correctAnswer:"[[3,−1],[−5,2]]", explanation:"det=1; A⁻¹=(1/det)[[d,−b],[−c,a]]=[[3,−1],[−5,2]]." },
  { topic:"Matrices", year:2022, difficulty:"medium", question:"A 3×3 matrix has ______ elements:", options:["9","6","3","12"], correctAnswer:"9", explanation:"3×3 = 9 elements." },
  { topic:"Matrices", year:2021, difficulty:"easy", question:"A diagonal matrix has non-zero elements only on the:", options:["Main diagonal","Off-diagonal","First row","Last column"], correctAnswer:"Main diagonal", explanation:"Diagonal matrix: aᵢⱼ=0 for i≠j; non-zero only on principal diagonal." },
  // Analytical Geometry (expanded)
  { topic:"Analytical Geometry", year:2024, difficulty:"medium", question:"The equation of a line through (1,2) with slope 3 is:", options:["y−2=3(x−1)","y=3x","y+2=3(x−1)","y=3x+2"], correctAnswer:"y−2=3(x−1)", explanation:"Point-slope: y−y₁=m(x−x₁) → y−2=3(x−1)." },
  { topic:"Analytical Geometry", year:2023, difficulty:"medium", question:"Two parallel lines have the same:", options:["Slope","y-intercept","x-intercept","Length"], correctAnswer:"Slope", explanation:"Parallel lines: equal slopes (m₁=m₂), different intercepts." },
  { topic:"Analytical Geometry", year:2022, difficulty:"hard", question:"Distance from point (3,4) to line 3x+4y−25=0:", options:["0","1","5","25"], correctAnswer:"0", explanation:"d=|3(3)+4(4)−25|/√(9+16)=|9+16−25|/5=0/5=0 (point is on the line)." },
  { topic:"Analytical Geometry", year:2021, difficulty:"medium", question:"Centroid of triangle with vertices (0,0),(6,0),(0,6):", options:["(2,2)","(3,3)","(0,0)","(6,6)"], correctAnswer:"(2,2)", explanation:"Centroid = ((0+6+0)/3,(0+0+6)/3) = (2,2)." },
  { topic:"Analytical Geometry", year:2020, difficulty:"easy", question:"The x-intercept of y = 3x − 6 is:", options:["2","−2","6","−6"], correctAnswer:"2", explanation:"Set y=0: 0=3x−6 → x=2." },
  // Logarithms (expanded)
  { topic:"Logarithms", year:2024, difficulty:"medium", question:"log(a/b) =", options:["log a − log b","log a + log b","log a × log b","log a / log b"], correctAnswer:"log a − log b", explanation:"Quotient rule: log(a/b) = log a − log b." },
  { topic:"Logarithms", year:2023, difficulty:"easy", question:"log₁₀(1) =", options:["0","1","10","Undefined"], correctAnswer:"0", explanation:"Any logₐ(1) = 0 because a⁰ = 1." },
  { topic:"Logarithms", year:2022, difficulty:"hard", question:"If log 2=0.3010, log 3=0.4771, then log 6 =", options:["0.7781","0.7782","0.1761","1.2041"], correctAnswer:"0.7781", explanation:"log 6 = log(2×3) = 0.3010+0.4771 = 0.7781." },
  { topic:"Logarithms", year:2021, difficulty:"medium", question:"log_b(xⁿ) =", options:["n·log_b(x)","log_b(x)/n","n+log_b(x)","log_b(n×x)"], correctAnswer:"n·log_b(x)", explanation:"Power rule: log_b(xⁿ) = n·log_b(x)." },
  // Functions (expanded)
  { topic:"Functions", year:2024, difficulty:"medium", question:"If f(x) = √x, domain is:", options:["x ≥ 0","x > 0","All real","x ≤ 0"], correctAnswer:"x ≥ 0", explanation:"Square root requires non-negative argument → x ≥ 0." },
  { topic:"Functions", year:2023, difficulty:"hard", question:"Inverse of f(x) = 2x+3 is:", options:["f⁻¹(x) = (x−3)/2","f⁻¹(x) = 2x−3","f⁻¹(x) = (x+3)/2","f⁻¹(x) = 1/(2x+3)"], correctAnswer:"f⁻¹(x) = (x−3)/2", explanation:"y=2x+3 → x=(y−3)/2 → f⁻¹(x)=(x−3)/2." },
  { topic:"Functions", year:2022, difficulty:"easy", question:"A one-to-one function has:", options:["Each output from exactly one input","Multiple inputs giving same output","No outputs","Constant value"], correctAnswer:"Each output from exactly one input", explanation:"One-to-one (injective): distinct inputs → distinct outputs." },
  // Algebra (more topics)
  { topic:"Algebra", year:2024, difficulty:"medium", question:"(a−b)² = a² − 2ab + b². If a=5, b=3, (a−b)² =", options:["4","16","8","12"], correctAnswer:"4", explanation:"(5−3)² = 2² = 4." },
  { topic:"Algebra", year:2023, difficulty:"easy", question:"Product of roots of ax²+bx+c=0 is:", options:["c/a","b/a","−b/a","−c/a"], correctAnswer:"c/a", explanation:"Vieta: product of roots = c/a." },
  { topic:"Algebra", year:2022, difficulty:"hard", question:"Solve: 2^(x+1) = 32", options:["4","5","3","6"], correctAnswer:"4", explanation:"2^(x+1)=2⁵ → x+1=5 → x=4." },
  { topic:"Algebra", year:2021, difficulty:"medium", question:"If α+β=5 and αβ=6, the quadratic equation is:", options:["x²−5x+6=0","x²+5x+6=0","x²−6x+5=0","x²+5x−6=0"], correctAnswer:"x²−5x+6=0", explanation:"Quadratic: x²−(sum)x+(product)=0 → x²−5x+6=0." },
  // Probability (more)
  { topic:"Probability", year:2024, difficulty:"medium", question:"A bag has 3 red and 5 blue balls. P(red) =", options:["3/8","5/8","1/3","3/5"], correctAnswer:"3/8", explanation:"P(red) = 3/(3+5) = 3/8." },
  { topic:"Probability", year:2023, difficulty:"hard", question:"P(A|B) = P(A∩B)/P(B). If P(A∩B)=0.2, P(B)=0.5, P(A|B) =", options:["0.4","0.1","0.25","0.7"], correctAnswer:"0.4", explanation:"P(A|B) = 0.2/0.5 = 0.4." },
  // Permutations (more)
  { topic:"Permutations & Combinations", year:2024, difficulty:"medium", question:"Number of ways to choose 2 books from 5 distinct books:", options:["10","20","5","15"], correctAnswer:"10", explanation:"C(5,2) = 10." },
  { topic:"Permutations & Combinations", year:2023, difficulty:"hard", question:"Letters of LEVEL. Number of distinct arrangements:", options:["30","120","60","15"], correctAnswer:"30", explanation:"5!/2!2! = 120/4 = 30 (L appears twice, E appears twice)." },
  // Geometry (more)
  { topic:"Geometry", year:2024, difficulty:"medium", question:"Surface area of a sphere with radius r:", options:["4πr²","2πr²","πr²","(4/3)πr³"], correctAnswer:"4πr²", explanation:"Surface area of sphere = 4πr²." },
  { topic:"Geometry", year:2023, difficulty:"easy", question:"Interior angle of a regular hexagon:", options:["120°","60°","90°","150°"], correctAnswer:"120°", explanation:"Interior angle = (n−2)×180/n = 4×180/6 = 120°." },
  // Sequences (more)
  { topic:"Sequences", year:2024, difficulty:"easy", question:"In AP 5, 10, 15, 20, … the common difference is:", options:["5","10","15","2"], correctAnswer:"5", explanation:"d = 10−5 = 5." },
  { topic:"Sequences", year:2023, difficulty:"medium", question:"Geometric mean of 2, 4, 8 is:", options:["4","6","14/3","2√4"], correctAnswer:"4", explanation:"GM = (2×4×8)^(1/3) = 64^(1/3) = 4." },
  // Calculus (more)
  { topic:"Calculus", year:2024, difficulty:"medium", question:"d/dx(x²·sinx) using product rule:", options:["2x sinx + x²cosx","x²cosx","2x sinx","sinx+x²cosx"], correctAnswer:"2x sinx + x²cosx", explanation:"Product rule: (uv)' = u'v + uv'; u=x², v=sinx → 2xsinx+x²cosx." },
  { topic:"Calculus", year:2023, difficulty:"hard", question:"∫₀² (2x+1)dx =", options:["6","4","8","10"], correctAnswer:"6", explanation:"[x²+x]₀² = (4+2)−(0) = 6." },
  { topic:"Calculus", year:2022, difficulty:"easy", question:"A stationary point occurs where f'(x) =", options:["0","1","−1","∞"], correctAnswer:"0", explanation:"Critical/stationary points: f'(x)=0 (tangent is horizontal)." },
  // Statistics (more)
  { topic:"Statistics", year:2024, difficulty:"easy", question:"Range of data set 3, 7, 2, 9, 5 is:", options:["7","9","5","2"], correctAnswer:"7", explanation:"Range = max − min = 9 − 2 = 7." },
  { topic:"Statistics", year:2023, difficulty:"medium", question:"Weighted mean: if values 2,4,6 have weights 1,2,3, weighted mean =", options:["14/3","4","12/6","5"], correctAnswer:"14/3", explanation:"WM = (2×1+4×2+6×3)/(1+2+3) = (2+8+18)/6 = 28/6 = 14/3." },
  // Complex Numbers (more)
  { topic:"Complex Numbers", year:2024, difficulty:"medium", question:"Argument of z = 1+i is:", options:["π/4","π/2","π","0"], correctAnswer:"π/4", explanation:"arg(1+i) = tan⁻¹(1/1) = 45° = π/4." },
  { topic:"Complex Numbers", year:2023, difficulty:"hard", question:"Polar form of z = 1+i: r(cosθ+i sinθ) where r =", options:["√2","2","1","√3"], correctAnswer:"√2", explanation:"r = |z| = √(1²+1²) = √2." },
];

const numbered = newMCQs.map((q, i) => ({ id: startId + i, ...q }));
const combined = [...existing, ...numbered];
writeFileSync(filePath, JSON.stringify(combined, null, 2), "utf8");
console.log(`ned-maths.json: ${existing.length} → ${combined.length} (added ${numbered.length})`);
