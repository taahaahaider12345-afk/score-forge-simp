import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
const __dirname = dirname(fileURLToPath(import.meta.url));
const filePath = join(__dirname, "../artifacts/quiz-app/src/data/ned-maths.json");
const existing = JSON.parse(readFileSync(filePath, "utf8"));
const startId = existing[existing.length - 1].id + 1;

const newMCQs = [
  // Trigonometry (expanded)
  { topic:"Trigonometry", year:2024, difficulty:"easy", question:"sin²θ + cos²θ =", options:["1","0","sinθcosθ","2"], correctAnswer:"1", explanation:"Fundamental Pythagorean identity: sin²θ + cos²θ = 1." },
  { topic:"Trigonometry", year:2023, difficulty:"medium", question:"tan(45°) =", options:["1","√3","1/√2","0"], correctAnswer:"1", explanation:"tan45° = sin45°/cos45° = (√2/2)/(√2/2) = 1." },
  { topic:"Trigonometry", year:2022, difficulty:"medium", question:"1 + tan²θ =", options:["sec²θ","cosec²θ","cos²θ","1"], correctAnswer:"sec²θ", explanation:"Identity: 1+tan²θ = sec²θ." },
  { topic:"Trigonometry", year:2021, difficulty:"hard", question:"Value of cos(2θ) in terms of cosθ:", options:["2cos²θ−1","1−2cos²θ","2sin²θ−1","sin²θ−cos²θ"], correctAnswer:"2cos²θ−1", explanation:"Double angle: cos2θ = 2cos²θ−1." },
  { topic:"Trigonometry", year:2020, difficulty:"medium", question:"In right triangle with opposite=3, hypotenuse=5, sinθ =", options:["3/5","4/5","5/3","3/4"], correctAnswer:"3/5", explanation:"sinθ = opposite/hypotenuse = 3/5." },
  { topic:"Trigonometry", year:2019, difficulty:"easy", question:"sin(90° − θ) =", options:["cosθ","sinθ","tanθ","−sinθ"], correctAnswer:"cosθ", explanation:"Co-function identity: sin(90°−θ) = cosθ." },
  { topic:"Trigonometry", year:2018, difficulty:"medium", question:"Area of triangle with sides b, c and included angle A:", options:["(1/2)bc sinA","bc sinA","(1/2)bc cosA","bcA"], correctAnswer:"(1/2)bc sinA", explanation:"Area = (1/2)bc sinA (for SAS triangle)." },
  // Algebra (expanded)
  { topic:"Algebra", year:2024, difficulty:"easy", question:"If 2x − 3 = 7, then x =", options:["5","3","2","7"], correctAnswer:"5", explanation:"2x = 10 → x = 5." },
  { topic:"Algebra", year:2023, difficulty:"medium", question:"Roots of x²−5x+6=0 are:", options:["2 and 3","1 and 6","−2 and −3","5 and 1"], correctAnswer:"2 and 3", explanation:"Factoring: (x−2)(x−3)=0 → x=2 or x=3." },
  { topic:"Algebra", year:2022, difficulty:"medium", question:"Sum of roots of ax²+bx+c=0 is:", options:["−b/a","b/a","c/a","−c/a"], correctAnswer:"−b/a", explanation:"Vieta: sum of roots = −b/a." },
  { topic:"Algebra", year:2021, difficulty:"hard", question:"The discriminant b²−4ac > 0 means roots are:", options:["Real and distinct","Real and equal","Complex","Irrational only"], correctAnswer:"Real and distinct", explanation:"Δ>0 → two distinct real roots." },
  { topic:"Algebra", year:2020, difficulty:"medium", question:"If a=2, b=3, c=4, value of a²+b²−c² =", options:["−3","29","3","−29"], correctAnswer:"-3", explanation:"4+9−16 = −3." },
  { topic:"Algebra", year:2019, difficulty:"easy", question:"Simplify: (x³)²=", options:["x⁶","x⁵","2x³","x⁹"], correctAnswer:"x⁶", explanation:"(xᵐ)ⁿ = xᵐⁿ = x⁶." },
  { topic:"Algebra", year:2018, difficulty:"medium", question:"If f(x) = x²+3, find f(x+1)−f(x):", options:["2x+1","2x+4","x+1","2x+2"], correctAnswer:"2x+1", explanation:"f(x+1)=(x+1)²+3=x²+2x+4; f(x+1)−f(x)=2x+1." },
  // Geometry (expanded)
  { topic:"Geometry", year:2024, difficulty:"easy", question:"Area of a trapezium with parallel sides a=6, b=10 and height h=4:", options:["32","24","48","16"], correctAnswer:"32", explanation:"A = (a+b)/2 × h = 16/2 × 4 = 32." },
  { topic:"Geometry", year:2023, difficulty:"medium", question:"Volume of a cylinder with r=3 cm, h=7 cm:", options:["63π cm³","42π cm³","21π cm³","49π cm³"], correctAnswer:"63π cm³", explanation:"V = πr²h = π×9×7 = 63π cm³." },
  { topic:"Geometry", year:2022, difficulty:"medium", question:"Sum of interior angles of a hexagon:", options:["720°","540°","360°","900°"], correctAnswer:"720°", explanation:"Interior angles = (n−2)×180 = 4×180 = 720°." },
  { topic:"Geometry", year:2021, difficulty:"hard", question:"Tangent from external point P to a circle of radius r at distance d from centre: length =", options:["√(d²−r²)","√(d²+r²)","d−r","d/r"], correctAnswer:"√(d²−r²)", explanation:"By Pythagoras: tangent length = √(d²−r²)." },
  { topic:"Geometry", year:2020, difficulty:"easy", question:"Angle in a semicircle is always:", options:["90°","180°","60°","45°"], correctAnswer:"90°", explanation:"Thales' theorem: angle subtended by diameter = 90°." },
  // Statistics (expanded)
  { topic:"Statistics", year:2024, difficulty:"easy", question:"Mode of 2, 3, 3, 4, 5, 5, 5 is:", options:["5","3","4","2"], correctAnswer:"5", explanation:"Mode = most frequent value = 5 (appears 3 times)." },
  { topic:"Statistics", year:2023, difficulty:"medium", question:"Standard deviation is the square root of:", options:["Variance","Mean","Mode","Range"], correctAnswer:"Variance", explanation:"SD = √Variance." },
  { topic:"Statistics", year:2022, difficulty:"medium", question:"Median of 3, 7, 9, 11, 13 is:", options:["9","7","11","10"], correctAnswer:"9", explanation:"Ordered set of 5; middle (3rd) value = 9." },
  { topic:"Statistics", year:2021, difficulty:"hard", question:"If mean=50 and SD=10, coefficient of variation =", options:["20%","10%","50%","5%"], correctAnswer:"20%", explanation:"CV = (SD/mean)×100 = (10/50)×100 = 20%." },
  { topic:"Statistics", year:2020, difficulty:"easy", question:"Mean of 4, 8, 12, 16, 20 =", options:["12","10","14","16"], correctAnswer:"12", explanation:"Mean = (4+8+12+16+20)/5 = 60/5 = 12." },
  // Calculus (expanded)
  { topic:"Calculus", year:2024, difficulty:"medium", question:"d/dx(cos x) =", options:["−sin x","sin x","−cos x","tan x"], correctAnswer:"−sin x", explanation:"d/dx(cos x) = −sin x." },
  { topic:"Calculus", year:2023, difficulty:"medium", question:"d/dx(eˣ) =", options:["eˣ","xeˣ⁻¹","eˣ/x","1/eˣ"], correctAnswer:"eˣ", explanation:"eˣ is its own derivative." },
  { topic:"Calculus", year:2022, difficulty:"hard", question:"∫cos x dx =", options:["sin x + C","−sin x + C","−cos x + C","tan x + C"], correctAnswer:"sin x + C", explanation:"∫cos x dx = sin x + C." },
  { topic:"Calculus", year:2021, difficulty:"medium", question:"The chain rule: d/dx[f(g(x))] =", options:["f'(g(x))·g'(x)","f'(x)·g'(x)","f(g'(x))","f'(g(x))"], correctAnswer:"f'(g(x))·g'(x)", explanation:"Chain rule: differentiate outer then multiply by derivative of inner." },
  { topic:"Calculus", year:2020, difficulty:"easy", question:"A function f(x) is increasing if f'(x) is:", options:["Positive","Negative","Zero","Undefined"], correctAnswer:"Positive", explanation:"f'(x)>0 → function is increasing." },
  // Complex Numbers
  { topic:"Complex Numbers", year:2024, difficulty:"easy", question:"i² =", options:["−1","1","i","0"], correctAnswer:"−1", explanation:"By definition, i = √(−1) → i² = −1." },
  { topic:"Complex Numbers", year:2023, difficulty:"medium", question:"Modulus of z = 3+4i is:", options:["5","7","1","12"], correctAnswer:"5", explanation:"|z| = √(3²+4²) = √25 = 5." },
  { topic:"Complex Numbers", year:2022, difficulty:"medium", question:"Conjugate of z = 2−3i is:", options:["2+3i","−2+3i","2+3i","−2−3i"], correctAnswer:"2+3i", explanation:"Conjugate: change sign of imaginary part → 2+3i." },
  { topic:"Complex Numbers", year:2021, difficulty:"hard", question:"(1+i)² =", options:["2i","2","−2","1+2i"], correctAnswer:"2i", explanation:"(1+i)² = 1+2i+i² = 1+2i−1 = 2i." },
  // Sequences (more)
  { topic:"Sequences", year:2024, difficulty:"medium", question:"GM of 4 and 16 is:", options:["8","10","6","12"], correctAnswer:"8", explanation:"GM = √(4×16) = √64 = 8." },
  { topic:"Sequences", year:2023, difficulty:"hard", question:"Sum of first n terms of AP: Sₙ = n/2 × (2a+(n−1)d). For a=2,d=3,n=10:", options:["155","150","145","160"], correctAnswer:"155", explanation:"S₁₀ = 10/2×(4+27) = 5×31 = 155." },
  { topic:"Sequences", year:2022, difficulty:"medium", question:"If the nth term of a sequence is 3n−1, the 5th term is:", options:["14","13","15","12"], correctAnswer:"14", explanation:"a₅ = 3(5)−1 = 14." },
  // Probability (more)
  { topic:"Probability", year:2024, difficulty:"hard", question:"Probability of getting at least one head in 3 coin tosses:", options:["7/8","1/8","3/8","1/2"], correctAnswer:"7/8", explanation:"P(at least 1H) = 1−P(no heads) = 1−(1/2)³ = 1−1/8 = 7/8." },
  { topic:"Probability", year:2023, difficulty:"medium", question:"In how many ways can a committee of 3 be chosen from 6 people?", options:["20","120","15","30"], correctAnswer:"20", explanation:"C(6,3) = 6!/(3!3!) = 20." },
  { topic:"Probability", year:2022, difficulty:"easy", question:"Probability of impossible event:", options:["0","1","0.5","Undefined"], correctAnswer:"0", explanation:"Impossible event: P = 0 (cannot occur)." },
];

const numbered = newMCQs.map((q, i) => ({ id: startId + i, ...q }));
const combined = [...existing, ...numbered];
writeFileSync(filePath, JSON.stringify(combined, null, 2), "utf8");
console.log(`ned-maths.json: ${existing.length} → ${combined.length} (added ${numbered.length})`);
