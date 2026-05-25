import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
const __dirname = dirname(fileURLToPath(import.meta.url));
const filePath = join(__dirname, "../artifacts/quiz-app/src/data/ned-physics.json");
const existing = JSON.parse(readFileSync(filePath, "utf8"));
const startId = existing[existing.length - 1].id + 1;

const newMCQs = [
  // Mechanics (final)
  { topic:"Mechanics", year:2024, difficulty:"hard", question:"Kepler's second law (equal areas): implies angular momentum of planet is:", options:["Conserved","Increasing","Decreasing","Zero"], correctAnswer:"Conserved", explanation:"Equal areas in equal times → no torque → L=Iω=constant (conserved)." },
  { topic:"Mechanics", year:2023, difficulty:"medium", question:"A block on a frictionless surface: if doubled in mass, acceleration with same force:", options:["Halves","Doubles","Unchanged","Quadruples"], correctAnswer:"Halves", explanation:"F=ma; same F, m→2m → a→F/(2m) = a/2." },
  { topic:"Mechanics", year:2022, difficulty:"easy", question:"The weight of a body on Moon is ______ of its Earth weight:", options:["1/6","1/3","6×","1/2"], correctAnswer:"1/6", explanation:"Moon's g ≈ g_Earth/6; W_moon = mg_moon ≈ W_earth/6." },
  { topic:"Mechanics", year:2021, difficulty:"medium", question:"Elastic collision conserves:", options:["Both KE and momentum","Only momentum","Only KE","Neither"], correctAnswer:"Both KE and momentum", explanation:"Elastic: no energy loss → KE conserved + momentum always conserved." },
  { topic:"Mechanics", year:2020, difficulty:"hard", question:"Dimensional formula of pressure [P]:", options:["ML⁻¹T⁻²","MLT⁻²","ML²T⁻²","ML⁻¹T⁻¹"], correctAnswer:"ML⁻¹T⁻²", explanation:"P=F/A; [F]=MLT⁻², [A]=L² → [P]=MLT⁻²/L²=ML⁻¹T⁻²." },
  { topic:"Mechanics", year:2019, difficulty:"easy", question:"Range of projectile: R = v²sin2θ/g. Maximum range when θ =", options:["45°","30°","60°","90°"], correctAnswer:"45°", explanation:"R_max when sin2θ=1 → 2θ=90° → θ=45°." },
  // Waves (final)
  { topic:"Waves", year:2024, difficulty:"hard", question:"Speed of light in glass with refractive index n=1.5:", options:["2×10⁸ m/s","3×10⁸ m/s","1.5×10⁸ m/s","4.5×10⁸ m/s"], correctAnswer:"2×10⁸ m/s", explanation:"v=c/n=3×10⁸/1.5=2×10⁸ m/s." },
  { topic:"Waves", year:2023, difficulty:"medium", question:"Loudness of sound is determined by:", options:["Amplitude","Frequency","Wavelength","Speed"], correctAnswer:"Amplitude", explanation:"Loudness ∝ intensity ∝ amplitude²; larger amplitude → louder sound." },
  { topic:"Waves", year:2022, difficulty:"medium", question:"Transverse wave can travel through:", options:["Solids and liquid surfaces","Only gases","Liquids only","Only vacuum"], correctAnswer:"Solids and liquid surfaces", explanation:"Transverse waves need shear elasticity → travel in solids; also on liquid surfaces." },
  { topic:"Waves", year:2021, difficulty:"easy", question:"The phenomenon when waves bend around obstacles is:", options:["Diffraction","Reflection","Refraction","Polarisation"], correctAnswer:"Diffraction", explanation:"Diffraction = bending of waves around corners/obstacles or through openings." },
  // SHM (final)
  { topic:"SHM", year:2024, difficulty:"hard", question:"For SHM: x = Acos(ωt+φ). Phase angle φ determines:", options:["Initial position and direction","Amplitude","Frequency","Period"], correctAnswer:"Initial position and direction", explanation:"Phase φ sets initial condition: x(0)=Acosφ, v(0)=−Aωsinφ." },
  { topic:"SHM", year:2023, difficulty:"medium", question:"Energy in SHM at amplitude A = 0 is purely:", options:["Kinetic","Potential","Both equal","Zero"], correctAnswer:"Kinetic", explanation:"At equilibrium (displacement=0): all PE→KE; max speed → max KE." },
  // Thermodynamics (final)
  { topic:"Thermodynamics", year:2024, difficulty:"hard", question:"A Carnot cycle consists of:", options:["2 isothermal + 2 adiabatic processes","4 isobaric processes","2 isochoric + 2 isothermal","4 isothermal processes"], correctAnswer:"2 isothermal + 2 adiabatic processes", explanation:"Carnot: isothermal expansion → adiabatic expansion → isothermal compression → adiabatic compression." },
  { topic:"Thermodynamics", year:2023, difficulty:"medium", question:"Zeroth law of thermodynamics defines:", options:["Temperature (thermal equilibrium)","Entropy","Internal energy","Work"], correctAnswer:"Temperature (thermal equilibrium)", explanation:"Zeroth law: if A in equilibrium with C, and B with C, then A with B → defines temperature." },
  { topic:"Thermodynamics", year:2022, difficulty:"medium", question:"Real gases deviate from ideal behaviour most at:", options:["High pressure and low temperature","Low pressure and high temperature","Standard conditions","Low pressure and low temperature"], correctAnswer:"High pressure and low temperature", explanation:"High P: intermolecular distances small (interactions matter); low T: molecules slow (attractive forces dominate)." },
  // Electromagnetism (final)
  { topic:"Electromagnetism", year:2024, difficulty:"medium", question:"AC generator produces EMF = E₀sin(ωt). RMS value of EMF:", options:["E₀/√2","E₀","E₀/2","E₀√2"], correctAnswer:"E₀/√2", explanation:"E_rms = E₀/√2 ≈ 0.707E₀." },
  { topic:"Electromagnetism", year:2023, difficulty:"easy", question:"In AC circuit, power factor = 1 when circuit is:", options:["Purely resistive","Purely inductive","Purely capacitive","LC in resonance"], correctAnswer:"Purely resistive", explanation:"Power factor = cosφ; φ=0 (resistive) → PF=1; inductance/capacitance → φ≠0 → PF<1." },
  { topic:"Electromagnetism", year:2022, difficulty:"hard", question:"Maxwell's equations unify ______ into a single theory:", options:["Electricity and magnetism","Gravity and electromagnetism","All four fundamental forces","Light and matter"], correctAnswer:"Electricity and magnetism", explanation:"Maxwell's 4 equations unified electric and magnetic fields into electromagnetism." },
  { topic:"Electromagnetism", year:2021, difficulty:"medium", question:"Hall effect occurs when current-carrying conductor is placed in:", options:["Magnetic field perpendicular to current","Electric field parallel to current","Gravitational field","Temperature gradient"], correctAnswer:"Magnetic field perpendicular to current", explanation:"Hall effect: charges deflect in ⊥ B field → transverse voltage (Hall voltage)." },
  // Optics (final)
  { topic:"Optics", year:2024, difficulty:"hard", question:"Resolving power of a telescope depends on:", options:["Aperture of objective lens","Magnification","Eyepiece focal length","Length of telescope"], correctAnswer:"Aperture of objective lens", explanation:"Resolving power ∝ D/λ; larger aperture → finer detail resolved." },
  { topic:"Optics", year:2023, difficulty:"medium", question:"Huygens' principle: every point on wavefront is a source of:", options:["Secondary wavelets","Interference","Polarised light","Reflected waves"], correctAnswer:"Secondary wavelets", explanation:"Huygens: each point on wavefront sends secondary spherical wavelets forward." },
  { topic:"Optics", year:2022, difficulty:"easy", question:"A convex lens with power +5D has focal length:", options:["20 cm","5 cm","50 cm","0.5 cm"], correctAnswer:"20 cm", explanation:"f = 1/P = 1/5 m = 0.2 m = 20 cm." },
  // Nuclear Physics (final)
  { topic:"Nuclear Physics", year:2024, difficulty:"hard", question:"Radioactive decay law: N = N₀e^(−λt). If λ=0.1 s⁻¹ and t=10s, N/N₀ =", options:["e⁻¹ ≈ 0.368","0.1","10","e⁻¹⁰"], correctAnswer:"e⁻¹ ≈ 0.368", explanation:"N/N₀ = e^(−0.1×10) = e⁻¹ ≈ 0.368." },
  { topic:"Nuclear Physics", year:2023, difficulty:"medium", question:"Chain reaction in nuclear fission is sustained by:", options:["Neutrons released in each fission","Alpha particles","Gamma rays","Protons"], correctAnswer:"Neutrons released in each fission", explanation:"Each fission releases 2-3 neutrons → trigger more fissions → chain reaction." },
  // Rotational Motion (final)
  { topic:"Rotational Motion", year:2024, difficulty:"medium", question:"Gyroscope maintains its orientation due to:", options:["Conservation of angular momentum","Gravity","Friction","Centripetal force"], correctAnswer:"Conservation of angular momentum", explanation:"Fast-spinning gyroscope resists orientation change; L conserved → axis stays fixed." },
  { topic:"Rotational Motion", year:2023, difficulty:"hard", question:"Moment of inertia of a thin rod about its end (length L, mass m):", options:["mL²/3","mL²/12","mL²","mL²/4"], correctAnswer:"mL²/3", explanation:"I_end = mL²/3; about centre = mL²/12." },
  // Fluid Dynamics (final)
  { topic:"Fluid Dynamics", year:2024, difficulty:"medium", question:"Capillarity (capillary action) is due to:", options:["Surface tension and adhesion","Gravity only","Viscosity","Pressure difference"], correctAnswer:"Surface tension and adhesion", explanation:"Capillary rise: adhesive forces (liquid-glass) overcome cohesive forces; surface tension pulls liquid up." },
  { topic:"Fluid Dynamics", year:2023, difficulty:"easy", question:"Pressure at depth h in liquid of density ρ: P =", options:["ρgh","ρg/h","gh/ρ","ρh/g"], correctAnswer:"ρgh", explanation:"Gauge pressure at depth h: P = ρgh (absolute: P₀+ρgh)." },
  // Modern Physics (final)
  { topic:"Modern Physics", year:2024, difficulty:"hard", question:"In special relativity, time dilation: t = t₀/√(1−v²/c²). Moving clock runs:", options:["Slower","Faster","At same rate","Backwards"], correctAnswer:"Slower", explanation:"t > t₀ for v>0: moving clock ticks slower (time dilation)." },
  { topic:"Modern Physics", year:2023, difficulty:"medium", question:"The uncertainty principle applies to which pair of variables?", options:["Position & momentum; Energy & time","Mass & velocity; Force & acceleration","Temperature & volume","Current & resistance"], correctAnswer:"Position & momentum; Energy & time", explanation:"Heisenberg: ΔxΔp≥ħ/2 and ΔEΔt≥ħ/2." },
  { topic:"Modern Physics", year:2022, difficulty:"easy", question:"Electron volt (eV) is a unit of:", options:["Energy","Charge","Voltage","Power"], correctAnswer:"Energy", explanation:"1 eV = energy gained by electron through 1V potential = 1.6×10⁻¹⁹ J." },
  // Mechanics (more final)
  { topic:"Mechanics", year:2024, difficulty:"easy", question:"Centre of mass of a system moves as if all mass is at that point and all external forces act there. This is:", options:["The centre of mass theorem","Newton's second law","Conservation of momentum","Work-energy theorem"], correctAnswer:"The centre of mass theorem", explanation:"CM theorem: F_ext = M_total × a_cm; system behaves as a point mass at CM." },
  { topic:"Mechanics", year:2023, difficulty:"medium", question:"Hooke's Law: F = −kx. If k=50 N/m and x=0.1 m, restoring force =", options:["5 N","0.5 N","50 N","500 N"], correctAnswer:"5 N", explanation:"|F| = kx = 50×0.1 = 5 N (restoring, hence −ve sign)." },
  { topic:"Mechanics", year:2022, difficulty:"medium", question:"Mechanical advantage of a lever = effort arm / load arm. If effort arm=60cm, load arm=20cm, MA =", options:["3","0.33","1/3","6"], correctAnswer:"3", explanation:"MA = 60/20 = 3; can lift 3× the effort force." },
  { topic:"Mechanics", year:2021, difficulty:"easy", question:"A scalar quantity has only:", options:["Magnitude","Magnitude and direction","Direction only","Both magnitude and direction"], correctAnswer:"Magnitude", explanation:"Scalars: magnitude only (e.g., mass, speed, temperature). Vectors: magnitude + direction." },
];

const numbered = newMCQs.map((q, i) => ({ id: startId + i, ...q }));
const combined = [...existing, ...numbered];
writeFileSync(filePath, JSON.stringify(combined, null, 2), "utf8");
console.log(`ned-physics.json: ${existing.length} → ${combined.length} (total added from 450: ${combined.length - 450})`);
