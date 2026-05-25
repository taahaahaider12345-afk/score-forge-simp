import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
const __dirname = dirname(fileURLToPath(import.meta.url));
const filePath = join(__dirname, "../artifacts/quiz-app/src/data/ned-physics.json");
const existing = JSON.parse(readFileSync(filePath, "utf8"));
const startId = existing[existing.length - 1].id + 1;

const newMCQs = [
  // Mechanics (more)
  { topic:"Mechanics", year:2024, difficulty:"easy", question:"A body at rest has net force acting on it equal to:", options:["Zero","Maximum","Minimum (non-zero)","Equal to weight only"], correctAnswer:"Zero", explanation:"Newton's first law: no net force → no acceleration → rest (or uniform motion)." },
  { topic:"Mechanics", year:2023, difficulty:"medium", question:"Gravitational potential energy at height h: PE =", options:["mgh","mv²","mgh²","mg/h"], correctAnswer:"mgh", explanation:"PE = mgh (mass × g × height above reference)." },
  { topic:"Mechanics", year:2022, difficulty:"hard", question:"Coefficient of static friction μs relates to maximum static friction by:", options:["fs_max = μs × N","fs_max = μs + N","fs_max = N/μs","fs_max = μs²N"], correctAnswer:"fs_max = μs × N", explanation:"Maximum static friction = μs × normal force." },
  { topic:"Mechanics", year:2021, difficulty:"medium", question:"Velocity of a body after falling freely for 3 s (g = 10 m/s²):", options:["30 m/s","15 m/s","45 m/s","10 m/s"], correctAnswer:"30 m/s", explanation:"v = u + at = 0 + 10×3 = 30 m/s." },
  { topic:"Mechanics", year:2020, difficulty:"medium", question:"Newton's third law: for every action there is:", options:["Equal and opposite reaction","Unequal reaction","Delayed reaction","No reaction"], correctAnswer:"Equal and opposite reaction", explanation:"Action-reaction pairs are equal in magnitude, opposite in direction." },
  { topic:"Mechanics", year:2019, difficulty:"hard", question:"Satellite in circular orbit: centripetal force provided by:", options:["Gravitational force","Normal force","Friction","Tension"], correctAnswer:"Gravitational force", explanation:"For orbit: gravity = centripetal force: GMm/r² = mv²/r." },
  { topic:"Mechanics", year:2018, difficulty:"easy", question:"Unit of momentum:", options:["kg·m/s","kg·m/s²","N·s/m","J/m"], correctAnswer:"kg·m/s", explanation:"p = mv; units = kg × m/s = kg·m/s (also = N·s)." },
  // Waves (more)
  { topic:"Waves", year:2024, difficulty:"medium", question:"Resonance occurs when natural frequency equals:", options:["Driving frequency","Double the driving frequency","Half the driving frequency","Zero"], correctAnswer:"Driving frequency", explanation:"Resonance: external driving frequency = natural frequency → maximum amplitude." },
  { topic:"Waves", year:2023, difficulty:"hard", question:"In a pipe open at both ends, the fundamental mode has:", options:["One antinode in middle, nodes at ends","One node in middle","Two full wavelengths","No standing wave"], correctAnswer:"One antinode in middle, nodes at ends", explanation:"Open pipe: antinodes at both ends; L = λ/2 for fundamental." },
  { topic:"Waves", year:2022, difficulty:"easy", question:"Frequency of a wave is measured in:", options:["Hertz (Hz)","Metres","Seconds","Joules"], correctAnswer:"Hertz (Hz)", explanation:"Frequency = cycles per second = Hertz." },
  { topic:"Waves", year:2021, difficulty:"medium", question:"Intensity of sound is measured in:", options:["Decibels (dB)","Hertz","Watts/m² only","Newtons"], correctAnswer:"Decibels (dB)", explanation:"Sound intensity level is measured on logarithmic scale in decibels." },
  // SHM (more)
  { topic:"SHM", year:2024, difficulty:"easy", question:"In SHM, velocity is maximum at:", options:["Equilibrium position","Extreme positions","Midway between extremes and equilibrium","Any random point"], correctAnswer:"Equilibrium position", explanation:"All PE converts to KE at equilibrium → maximum speed." },
  { topic:"SHM", year:2023, difficulty:"medium", question:"Total energy in SHM with amplitude A, spring constant k:", options:["(1/2)kA²","kA²","(1/4)kA²","2kA²"], correctAnswer:"(1/2)kA²", explanation:"Total E = (1/2)kA² (always constant; oscillates between KE and PE)." },
  // Thermodynamics (more)
  { topic:"Thermodynamics", year:2024, difficulty:"medium", question:"Work done by gas expanding at constant pressure: W =", options:["PΔV","ΔV/P","P/V","PV"], correctAnswer:"PΔV", explanation:"W = PΔV for isobaric (constant pressure) process." },
  { topic:"Thermodynamics", year:2023, difficulty:"hard", question:"For ideal gas: Cp − Cv =", options:["R","Nₐ","kB","0"], correctAnswer:"R", explanation:"Mayer's relation: Cp − Cv = R (ideal gas)." },
  { topic:"Thermodynamics", year:2022, difficulty:"medium", question:"Thermal expansion: ΔL = αLΔT. If α=2×10⁻⁵/°C, L=1m, ΔT=100°C, ΔL =", options:["0.002 m","0.02 m","0.2 m","0.0002 m"], correctAnswer:"0.002 m", explanation:"ΔL = 2×10⁻⁵ × 1 × 100 = 2×10⁻³ = 0.002 m." },
  // Electromagnetism (more)
  { topic:"Electromagnetism", year:2024, difficulty:"medium", question:"Energy stored in a capacitor: E =", options:["(1/2)CV²","CV²","CV","(1/2)CV"], correctAnswer:"(1/2)CV²", explanation:"Energy stored in capacitor = ½CV² = Q²/(2C)." },
  { topic:"Electromagnetism", year:2023, difficulty:"easy", question:"Kirchhoff's current law (KCL) states: sum of currents entering a node =", options:["Sum of currents leaving","Zero","Sum of voltages","Maximum current"], correctAnswer:"Sum of currents leaving", explanation:"KCL: conservation of charge at a junction; Σ currents in = Σ currents out." },
  { topic:"Electromagnetism", year:2022, difficulty:"hard", question:"Time constant of RC circuit τ =", options:["RC","R/C","C/R","R+C"], correctAnswer:"RC", explanation:"τ = RC; time for capacitor to charge to ~63% of final voltage." },
  { topic:"Electromagnetism", year:2021, difficulty:"medium", question:"Magnetic field at centre of circular current loop: B = μ₀I/(2r). If I doubles:", options:["B doubles","B halves","B stays same","B quadruples"], correctAnswer:"B doubles", explanation:"B ∝ I; doubling I → B doubles." },
  { topic:"Electromagnetism", year:2020, difficulty:"easy", question:"Transformers work on the principle of:", options:["Mutual induction","Self-induction","Static electricity","Ohm's law"], correctAnswer:"Mutual induction", explanation:"Changing flux in primary coil induces EMF in secondary via mutual induction." },
  // Optics (more)
  { topic:"Optics", year:2024, difficulty:"easy", question:"A concave lens always forms a ______ image:", options:["Virtual, erect, diminished","Real, inverted, magnified","Real, erect, magnified","Virtual, inverted, diminished"], correctAnswer:"Virtual, erect, diminished", explanation:"Concave (diverging) lens: always virtual, erect, diminished regardless of object position." },
  { topic:"Optics", year:2023, difficulty:"medium", question:"Snell's law: n₁sinθ₁ = n₂sinθ₂. If n₁=1, n₂=1.5, θ₁=30°, sinθ₂ =", options:["1/3","2/3","1/2","3/4"], correctAnswer:"1/3", explanation:"sinθ₂ = n₁sinθ₁/n₂ = 1×0.5/1.5 = 1/3." },
  { topic:"Optics", year:2022, difficulty:"hard", question:"Diffraction is most pronounced when slit width is:", options:["Comparable to wavelength","Much larger than wavelength","Much smaller than wavelength","Exactly 1 m"], correctAnswer:"Comparable to wavelength", explanation:"Diffraction (bending around edges) is maximum when gap ≈ wavelength." },
  { topic:"Optics", year:2021, difficulty:"easy", question:"Dispersion of light by prism separates it because different colours have:", options:["Different refractive indices in glass","Same speed in glass","Same wavelength","Same frequency"], correctAnswer:"Different refractive indices in glass", explanation:"Each colour has different speed in glass (different n) → different refraction angle." },
  // Nuclear Physics (more)
  { topic:"Nuclear Physics", year:2024, difficulty:"easy", question:"Radioactive decay is a ______ process:", options:["Random/probabilistic","Deterministic","Chemical","Predictable for single atom"], correctAnswer:"Random/probabilistic", explanation:"Decay of individual atoms is random; only large samples show statistical regularity." },
  { topic:"Nuclear Physics", year:2023, difficulty:"medium", question:"After 2 half-lives, fraction of radioactive material remaining:", options:["1/4","1/2","3/4","1/8"], correctAnswer:"1/4", explanation:"After n half-lives: fraction = (1/2)ⁿ = (1/2)² = 1/4." },
  { topic:"Nuclear Physics", year:2022, difficulty:"medium", question:"Nuclear fusion is the energy source of:", options:["Stars (Sun)","Nuclear reactors","Hydroelectric plants","Batteries"], correctAnswer:"Stars (Sun)", explanation:"Stars fuse H → He releasing enormous energy via E=mc²." },
  // Rotational Motion (more)
  { topic:"Rotational Motion", year:2024, difficulty:"hard", question:"A disc (I=mr²/2) and a ring (I=mr²) of same m,r roll down the same incline. Which arrives first?", options:["Disc (lower I, faster acceleration)","Ring","Both simultaneously","Depends on angle"], correctAnswer:"Disc (lower I, faster acceleration)", explanation:"Lower moment of inertia → less rotational energy → more translational → faster." },
  { topic:"Rotational Motion", year:2023, difficulty:"medium", question:"Work done by torque τ through angle θ:", options:["τ×θ","τ/θ","τ²θ","τ+θ"], correctAnswer:"τ×θ", explanation:"Rotational work W = τθ (analogous to W=Fd for linear)." },
  // Fluid Dynamics (more)
  { topic:"Fluid Dynamics", year:2024, difficulty:"medium", question:"Reynolds number distinguishes:", options:["Laminar from turbulent flow","Fast from slow fluids","Dense from light fluids","Hot from cold fluids"], correctAnswer:"Laminar from turbulent flow", explanation:"Low Re (<2000): laminar; high Re (>4000): turbulent." },
  { topic:"Fluid Dynamics", year:2023, difficulty:"easy", question:"Upthrust (buoyant force) acts in the ______ direction:", options:["Upward","Downward","Horizontal","Radial"], correctAnswer:"Upward", explanation:"Buoyant force opposes gravity → always acts upward." },
  // Electromagnetism (more)
  { topic:"Electromagnetism", year:2024, difficulty:"hard", question:"Displacement current was introduced by Maxwell to fix Ampere's law in:", options:["Changing electric fields (capacitor charging)","Steady currents","Magnetic monopoles","DC circuits only"], correctAnswer:"Changing electric fields (capacitor charging)", explanation:"Maxwell: displacement current Id = ε₀×dΦE/dt; needed inside capacitor gap." },
  { topic:"Electromagnetism", year:2023, difficulty:"medium", question:"The range of X-rays in the EM spectrum (wavelength):", options:["0.01–10 nm","400–700 nm","1 mm–1 m","0.1–100 μm"], correctAnswer:"0.01–10 nm", explanation:"X-rays: wavelength ~0.01–10 nm (shorter than UV, longer than gamma)." },
  { topic:"Electromagnetism", year:2022, difficulty:"medium", question:"Solenoid with n turns/m, current I, produces field B =", options:["μ₀nI","nI/μ₀","μ₀n/I","nI²μ₀"], correctAnswer:"μ₀nI", explanation:"B = μ₀nI inside solenoid (n = turns per unit length)." },
];

const numbered = newMCQs.map((q, i) => ({ id: startId + i, ...q }));
const combined = [...existing, ...numbered];
writeFileSync(filePath, JSON.stringify(combined, null, 2), "utf8");
console.log(`ned-physics.json: ${existing.length} → ${combined.length} (added ${numbered.length})`);
