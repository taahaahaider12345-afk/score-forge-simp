import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
const __dirname = dirname(fileURLToPath(import.meta.url));
const filePath = join(__dirname, "../artifacts/quiz-app/src/data/ned-physics.json");
const existing = JSON.parse(readFileSync(filePath, "utf8"));
const startId = existing[existing.length - 1].id + 1;

const newMCQs = [
  // Mechanics (expanded)
  { topic:"Mechanics", year:2024, difficulty:"medium", question:"Newton's second law: F = ma. If F=20 N, m=4 kg, a =", options:["5 m/s²","80 m/s²","0.2 m/s²","16 m/s²"], correctAnswer:"5 m/s²", explanation:"a = F/m = 20/4 = 5 m/s²." },
  { topic:"Mechanics", year:2023, difficulty:"medium", question:"Work-energy theorem states that net work done on a body equals:", options:["Change in kinetic energy","Change in potential energy","Total energy","Change in momentum"], correctAnswer:"Change in kinetic energy", explanation:"W_net = ΔKE = ½mv²f − ½mv²i." },
  { topic:"Mechanics", year:2022, difficulty:"hard", question:"Impulse = F×t = change in:", options:["Momentum","Velocity","Kinetic energy","Acceleration"], correctAnswer:"Momentum", explanation:"Impulse-momentum theorem: J = FΔt = Δp = mΔv." },
  { topic:"Mechanics", year:2021, difficulty:"medium", question:"A projectile has maximum range when launched at:", options:["45°","30°","60°","90°"], correctAnswer:"45°", explanation:"Range R = v²sin2θ/g; maximum when sin2θ=1 → 2θ=90° → θ=45°." },
  { topic:"Mechanics", year:2020, difficulty:"easy", question:"Centre of gravity of uniform rectangular lamina is at its:", options:["Geometric centre","Corner","Edge","Diagonal only"], correctAnswer:"Geometric centre", explanation:"For uniform shapes, CG = geometric centroid = intersection of diagonals." },
  { topic:"Mechanics", year:2019, difficulty:"hard", question:"Escape velocity from Earth's surface: v = √(2gR). If R=6400km, g=9.8 m/s², v ≈", options:["11.2 km/s","9.8 km/s","6.4 km/s","7.9 km/s"], correctAnswer:"11.2 km/s", explanation:"v = √(2×9.8×6.4×10⁶) ≈ 11,200 m/s = 11.2 km/s." },
  { topic:"Mechanics", year:2018, difficulty:"medium", question:"Power = Work/time = Force × velocity. Unit of power:", options:["Watt","Joule","Newton","Pascal"], correctAnswer:"Watt", explanation:"Power unit = J/s = Watt (W)." },
  // Waves (expanded)
  { topic:"Waves", year:2024, difficulty:"medium", question:"Speed of sound in air at 0°C is approximately:", options:["331 m/s","300 m/s","340 m/s","3×10⁸ m/s"], correctAnswer:"331 m/s", explanation:"Speed of sound in air at 0°C ≈ 331 m/s (increases with temperature)." },
  { topic:"Waves", year:2023, difficulty:"medium", question:"The Doppler effect: when source approaches observer, perceived frequency:", options:["Increases","Decreases","Stays same","Becomes zero"], correctAnswer:"Increases", explanation:"Approaching source compresses sound waves → shorter λ → higher f." },
  { topic:"Waves", year:2022, difficulty:"hard", question:"Beats are produced when two waves have:", options:["Slightly different frequencies","Same frequency","Same amplitude","Different speeds"], correctAnswer:"Slightly different frequencies", explanation:"Beats: superposition of two close frequencies → periodic amplitude variation." },
  { topic:"Waves", year:2021, difficulty:"easy", question:"Wavelength is defined as:", options:["Distance between two successive crests","Height of a crest","Number of crests per second","Speed × frequency"], correctAnswer:"Distance between two successive crests", explanation:"λ = distance between two consecutive points in phase (crest to crest)." },
  { topic:"Waves", year:2020, difficulty:"medium", question:"In a stationary (standing) wave, nodes are points of:", options:["Zero displacement","Maximum displacement","Maximum pressure","Minimum speed"], correctAnswer:"Zero displacement", explanation:"Nodes: points where destructive interference gives zero amplitude." },
  // SHM (expanded)
  { topic:"SHM", year:2024, difficulty:"medium", question:"For spring-mass system, T = 2π√(m/k). If k quadruples, T:", options:["Halves","Doubles","Stays same","Quadruples"], correctAnswer:"Halves", explanation:"T ∝ 1/√k; k→4k → T → T/2." },
  { topic:"SHM", year:2023, difficulty:"hard", question:"In SHM, potential energy at displacement x from equilibrium:", options:["(1/2)kx²","kx","(1/2)mv²","kx²"], correctAnswer:"(1/2)kx²", explanation:"PE = (1/2)kx² (analogous to spring PE)." },
  { topic:"SHM", year:2022, difficulty:"medium", question:"Phase difference between displacement and acceleration in SHM:", options:["180° (π rad)","90°","0°","270°"], correctAnswer:"180° (π rad)", explanation:"a = −ω²x; acceleration opposes displacement → 180° phase difference." },
  // Thermodynamics (extended)
  { topic:"Thermodynamics", year:2024, difficulty:"easy", question:"Conduction of heat is best in:", options:["Metals","Wood","Glass","Vacuum"], correctAnswer:"Metals", explanation:"Metals have free electrons that efficiently transfer thermal energy." },
  { topic:"Thermodynamics", year:2023, difficulty:"medium", question:"Absolute zero (0 K) in Celsius is:", options:["−273.15°C","0°C","273°C","−100°C"], correctAnswer:"−273.15°C", explanation:"K = °C + 273.15; 0 K = −273.15°C." },
  { topic:"Thermodynamics", year:2022, difficulty:"hard", question:"For a gas: PV = nRT. If T doubles and V halves, P becomes:", options:["4P₀","2P₀","P₀","P₀/4"], correctAnswer:"4P₀", explanation:"P = nRT/V; T→2T and V→V/2 → P→4P." },
  { topic:"Thermodynamics", year:2021, difficulty:"medium", question:"Internal energy of an ideal gas depends on:", options:["Temperature only","Pressure only","Volume only","Both pressure and volume"], correctAnswer:"Temperature only", explanation:"For ideal gas, U = (f/2)nRT; depends only on T." },
  // Electromagnetism (extended)
  { topic:"Electromagnetism", year:2024, difficulty:"easy", question:"Ohm's Law: V = IR. If V=12V and R=4Ω, I =", options:["3 A","48 A","8 A","0.33 A"], correctAnswer:"3 A", explanation:"I = V/R = 12/4 = 3 A." },
  { topic:"Electromagnetism", year:2023, difficulty:"medium", question:"Electric field E between parallel plates: E = V/d. If V=100V, d=0.02m, E =", options:["5000 V/m","2 V/m","200 V/m","50 V/m"], correctAnswer:"5000 V/m", explanation:"E = 100/0.02 = 5000 V/m." },
  { topic:"Electromagnetism", year:2022, difficulty:"medium", question:"Coulomb's law: F = kq₁q₂/r². If r doubles, F becomes:", options:["F/4","F/2","2F","4F"], correctAnswer:"F/4", explanation:"F ∝ 1/r²; r→2r → F→F/4." },
  { topic:"Electromagnetism", year:2021, difficulty:"hard", question:"Self-inductance: EMF = −L(dI/dt). SI unit of inductance:", options:["Henry (H)","Weber","Farad","Tesla"], correctAnswer:"Henry (H)", explanation:"1 H = 1 V·s/A (SI unit of inductance)." },
  { topic:"Electromagnetism", year:2020, difficulty:"easy", question:"When resistance increases in a circuit (V constant), current:", options:["Decreases","Increases","Stays same","Becomes zero"], correctAnswer:"Decreases", explanation:"I = V/R; if R↑ and V is constant, I↓." },
  // Optics (expanded)
  { topic:"Optics", year:2024, difficulty:"easy", question:"Light travels fastest in:", options:["Vacuum","Water","Glass","Diamond"], correctAnswer:"Vacuum", explanation:"c = 3×10⁸ m/s in vacuum; slows in all other media." },
  { topic:"Optics", year:2023, difficulty:"medium", question:"Magnification by a mirror = −v/u. If v=30, u=−15, m =", options:["−2","2","0.5","−0.5"], correctAnswer:"−2", explanation:"m = −v/u = −30/(−15) = −2 (real, inverted, magnified)." },
  { topic:"Optics", year:2022, difficulty:"hard", question:"A ray passing through centre of curvature of a spherical mirror:", options:["Reflects back on itself","Reflects parallel to principal axis","Refracts","Is absorbed"], correctAnswer:"Reflects back on itself", explanation:"Normal at C passes through centre → ray hits mirror at 90° → reflects back." },
  { topic:"Optics", year:2021, difficulty:"medium", question:"Polarisation proves that light is:", options:["Transverse wave","Longitudinal wave","Particle","Sound"], correctAnswer:"Transverse wave", explanation:"Only transverse waves can be polarised (longitudinal waves cannot)." },
  // Nuclear Physics (expanded)
  { topic:"Nuclear Physics", year:2024, difficulty:"medium", question:"Mass number A = protons + neutrons. For ²³⁸₉₂U, number of neutrons:", options:["146","92","238","184"], correctAnswer:"146", explanation:"N = A − Z = 238 − 92 = 146." },
  { topic:"Nuclear Physics", year:2023, difficulty:"medium", question:"Beta-minus decay: a neutron converts to:", options:["Proton + electron + antineutrino","Proton + positron","Alpha particle","Gamma ray only"], correctAnswer:"Proton + electron + antineutrino", explanation:"β⁻ decay: n → p + e⁻ + ν̄ₑ; atomic number increases by 1." },
  { topic:"Nuclear Physics", year:2022, difficulty:"hard", question:"Nuclear fusion releases more energy per nucleon than fission because:", options:["Lighter nuclei gain more binding energy per nucleon when fused","Heavier nuclei are more radioactive","Fusion uses more material","Fission is not efficient"], correctAnswer:"Lighter nuclei gain more binding energy per nucleon when fused", explanation:"Moving from H/He toward Fe on BE/nucleon curve releases large energy via fusion." },
  // Rotational Motion (more)
  { topic:"Rotational Motion", year:2024, difficulty:"medium", question:"Angular acceleration α = Δω/Δt. If ω changes from 4 to 10 rad/s in 3 s, α =", options:["2 rad/s²","3.33 rad/s²","14 rad/s²","6 rad/s²"], correctAnswer:"2 rad/s²", explanation:"α = (10−4)/3 = 6/3 = 2 rad/s²." },
  { topic:"Rotational Motion", year:2023, difficulty:"easy", question:"A spinning ice skater pulls in arms to spin faster. This demonstrates:", options:["Conservation of angular momentum","Newton's 3rd law","Conservation of linear momentum","Friction reduction"], correctAnswer:"Conservation of angular momentum", explanation:"I decreases → ω increases to keep L = Iω constant." },
  // Fluid Dynamics (more)
  { topic:"Fluid Dynamics", year:2024, difficulty:"medium", question:"Terminal velocity is reached when:", options:["Drag force = weight","Drag force > weight","Drag force < weight","Acceleration = maximum"], correctAnswer:"Drag force = weight", explanation:"At terminal velocity: net force = 0; drag + buoyancy = weight." },
  { topic:"Fluid Dynamics", year:2023, difficulty:"hard", question:"Torricelli's theorem: speed of fluid from hole at depth h is:", options:["√(2gh)","√(gh)","2gh","gh"], correctAnswer:"√(2gh)", explanation:"Applying Bernoulli: v = √(2gh) (like free fall from height h)." },
];

const numbered = newMCQs.map((q, i) => ({ id: startId + i, ...q }));
const combined = [...existing, ...numbered];
writeFileSync(filePath, JSON.stringify(combined, null, 2), "utf8");
console.log(`ned-physics.json: ${existing.length} → ${combined.length} (added ${numbered.length})`);
