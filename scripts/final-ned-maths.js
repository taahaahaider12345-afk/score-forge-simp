import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
const __dirname = dirname(fileURLToPath(import.meta.url));
const filePath = join(__dirname, "../artifacts/quiz-app/src/data/ned-maths.json");
const existing = JSON.parse(readFileSync(filePath, "utf8"));
const startId = existing[existing.length - 1].id + 1;

const newMCQs = [
  { topic:"Algebra", year:2024, difficulty:"medium", question:"If x² + y² = 25 and xy = 12, then (x+y)² =", options:["49","25","61","36"], correctAnswer:"49", explanation:"(x+y)² = x²+2xy+y² = 25+24 = 49." },
  { topic:"Algebra", year:2023, difficulty:"hard", question:"The number of terms in the expansion of (a+b)¹⁰ is:", options:["11","10","12","9"], correctAnswer:"11", explanation:"Number of terms in (a+b)ⁿ = n+1 = 11." },
  { topic:"Calculus", year:2023, difficulty:"medium", question:"If f(x) = ln(x²), then f'(x) =", options:["2/x","1/x²","2x","1/x"], correctAnswer:"2/x", explanation:"f'(x) = 2x/x² = 2/x." },
  { topic:"Trigonometry", year:2024, difficulty:"easy", question:"The value of sin(−30°) is:", options:["−1/2","1/2","−√3/2","√3/2"], correctAnswer:"−1/2", explanation:"sin(−θ) = −sinθ; sin30° = 1/2 → sin(−30°) = −1/2." },
  { topic:"Geometry", year:2024, difficulty:"medium", question:"Two similar triangles have sides 3 cm and 6 cm. Ratio of their areas:", options:["1:4","1:2","1:3","2:3"], correctAnswer:"1:4", explanation:"Area ratio = (side ratio)² = (3/6)² = 1/4." },
  { topic:"Statistics", year:2024, difficulty:"medium", question:"In binomial distribution with n=10, p=0.5, the variance is:", options:["2.5","5","0.5","10"], correctAnswer:"2.5", explanation:"Variance = np(1−p) = 10×0.5×0.5 = 2.5." },
  { topic:"Sequences", year:2024, difficulty:"easy", question:"The 4th term of the sequence 1, 4, 9, 16, … is:", options:["16","25","9","12"], correctAnswer:"16", explanation:"aₙ = n²; a₄ = 16." },
  { topic:"Algebra", year:2022, difficulty:"medium", question:"If 3^x = 1/27, then x equals:", options:["−3","3","−9","9"], correctAnswer:"−3", explanation:"1/27 = 3⁻³, so x = −3." },
  { topic:"Calculus", year:2022, difficulty:"easy", question:"The integral of e^(2x) is:", options:["e^(2x)/2 + C","2e^(2x) + C","e^(2x) + C","e^x + C"], correctAnswer:"e^(2x)/2 + C", explanation:"∫e^(2x)dx = e^(2x)/2 + C by substitution." },
  { topic:"Trigonometry", year:2022, difficulty:"medium", question:"cos(180° − θ) equals:", options:["−cosθ","cosθ","sinθ","−sinθ"], correctAnswer:"−cosθ", explanation:"cos(180°−θ) = −cosθ (second quadrant)." },
  { topic:"Geometry", year:2022, difficulty:"easy", question:"Number of diagonals of a pentagon:", options:["5","10","3","8"], correctAnswer:"5", explanation:"Diagonals = n(n−3)/2 = 5×2/2 = 5." },
  { topic:"Statistics", year:2022, difficulty:"easy", question:"Quartile deviation = (Q3 − Q1) / 2. If Q1=10, Q3=30, QD =", options:["10","20","5","15"], correctAnswer:"10", explanation:"QD = (30−10)/2 = 10." },
  { topic:"Sequences", year:2022, difficulty:"medium", question:"If the first term of a GP is 3 and the 4th term is 81, the common ratio is:", options:["3","9","√3","27"], correctAnswer:"3", explanation:"a₄ = ar³ = 3r³ = 81 → r³ = 27 → r = 3." },
  { topic:"Algebra", year:2021, difficulty:"easy", question:"The value of (2³)² is:", options:["64","32","16","12"], correctAnswer:"64", explanation:"(2³)² = 2⁶ = 64." },
  { topic:"Calculus", year:2021, difficulty:"hard", question:"If y = tan⁻¹(x), then dy/dx =", options:["1/(1+x²)","1/√(1−x²)","1/(1−x²)","−1/(1+x²)"], correctAnswer:"1/(1+x²)", explanation:"d/dx(tan⁻¹x) = 1/(1+x²)." },
  { topic:"Statistics", year:2021, difficulty:"hard", question:"Pearson's correlation coefficient r lies between:", options:["−1 and +1","0 and 1","−∞ and +∞","0 and ∞"], correctAnswer:"−1 and +1", explanation:"r ∈ [−1, +1]; r=±1 perfect correlation; r=0 no linear correlation." },
  { topic:"Trigonometry", year:2023, difficulty:"hard", question:"Value of sin(π/4 + π/6) is:", options:["(√6+√2)/4","(√6−√2)/4","√3/2","1/2"], correctAnswer:"(√6+√2)/4", explanation:"sin(45°+30°)=sin45cos30+cos45sin30=(√2/2)(√3/2)+(√2/2)(1/2)=(√6+√2)/4." },
];

const numbered = newMCQs.map((q, i) => ({ id: startId + i, ...q }));
const combined = [...existing, ...numbered];
writeFileSync(filePath, JSON.stringify(combined, null, 2), "utf8");
console.log(`ned-maths.json: ${existing.length} → ${combined.length} (added from 200: ${combined.length - 200})`);
