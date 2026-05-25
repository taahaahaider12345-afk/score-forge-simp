import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
const __dirname = dirname(fileURLToPath(import.meta.url));
const filePath = join(__dirname, "../artifacts/quiz-app/src/data/ned-chemistry.json");
const existing = JSON.parse(readFileSync(filePath, "utf8"));
const startId = existing[existing.length - 1].id + 1;

const newMCQs = [
  // Periodic Table (final)
  { topic:"Periodic Table", year:2024, difficulty:"hard", question:"Why does F have a lower electron affinity than Cl despite higher electronegativity?", options:["Small size of F: electron-electron repulsion in 2p","Higher nuclear charge","More shielding in F","Lower ionisation energy"], correctAnswer:"Small size of F: electron-electron repulsion in 2p", explanation:"F is smaller; adding electron to compact 2p creates more repulsion → less energy released vs Cl." },
  { topic:"Periodic Table", year:2023, difficulty:"medium", question:"Anomalous behaviour of Li (compared to Group 1) resembles which element?", options:["Mg","Na","Be","K"], correctAnswer:"Mg", explanation:"Diagonal relationship: Li resembles Mg in properties (covalent character, hard, small ionic radius)." },
  { topic:"Periodic Table", year:2022, difficulty:"easy", question:"The lanthanide contraction causes elements below period 5 in same group to have:", options:["Similar atomic radius to period 5 elements","Larger radius","Different properties","Greater reactivity"], correctAnswer:"Similar atomic radius to period 5 elements", explanation:"4f electrons (lanthanides) poorly shield → Zeff increases → 5d and 6d have ~same size as 4d." },
  // Chemical Bonding (final)
  { topic:"Chemical Bonding", year:2024, difficulty:"medium", question:"Coordinate (dative) bond is formed when:", options:["Both electrons come from one atom","Both electrons from different atoms","Electrons are transferred","No electrons shared"], correctAnswer:"Both electrons come from one atom", explanation:"Dative/coordinate bond: one atom donates both electrons of the shared pair." },
  { topic:"Chemical Bonding", year:2023, difficulty:"hard", question:"Bond order of O₂ by MO theory:", options:["2","1","3","4"], correctAnswer:"2", explanation:"MO: (σ1s)²(σ*1s)²(σ2s)²(σ*2s)²(σ2p)²(π2p)⁴(π*2p)²; BO=(8−4)/2=2." },
  { topic:"Chemical Bonding", year:2022, difficulty:"medium", question:"Van der Waals forces are weakest for:", options:["Small non-polar molecules","Large polar molecules","Ionic compounds","Hydrogen-bonded compounds"], correctAnswer:"Small non-polar molecules", explanation:"Dispersion forces ∝ size/polarisability; small non-polar molecules have fewest electrons → weakest VdW." },
  // Physical Chemistry (final)
  { topic:"Physical Chemistry", year:2024, difficulty:"hard", question:"Clausius-Clapeyron equation relates vapour pressure to:", options:["Temperature (enthalpy of vaporisation)","Concentration","Reaction rate","Entropy"], correctAnswer:"Temperature (enthalpy of vaporisation)", explanation:"lnP = −ΔHvap/RT + C; links P and T through ΔHvap." },
  { topic:"Physical Chemistry", year:2023, difficulty:"medium", question:"Isotonic solutions have the same:", options:["Osmotic pressure","Density","Molarity","Colour"], correctAnswer:"Osmotic pressure", explanation:"Isotonic: equal osmotic pressure → no net osmosis between solutions." },
  { topic:"Physical Chemistry", year:2022, difficulty:"easy", question:"Effusion is the escape of gas through:", options:["A tiny hole (pinhole)","A large opening","A membrane","Cracks in a container"], correctAnswer:"A tiny hole (pinhole)", explanation:"Effusion (Graham's law): gas escapes through a pinhole into vacuum." },
  // Organic Chemistry (final)
  { topic:"Organic Chemistry", year:2024, difficulty:"hard", question:"E2 elimination reaction requires:", options:["Anti-periplanar H and leaving group","Syn arrangement","Tertiary carbocation","No base"], correctAnswer:"Anti-periplanar H and leaving group", explanation:"E2: concerted anti-elimination; H and LG must be anti-periplanar (180°) for orbital overlap." },
  { topic:"Organic Chemistry", year:2023, difficulty:"medium", question:"SN1 reaction is favoured by:", options:["Tertiary substrate + weak nucleophile + polar protic solvent","Primary substrate + strong base","Secondary substrate + strong Nu","High concentration of Nu"], correctAnswer:"Tertiary substrate + weak nucleophile + polar protic solvent", explanation:"SN1: 3° carbocation stable; polar protic solvents stabilise ionic intermediates; Nu strength unimportant." },
  { topic:"Organic Chemistry", year:2022, difficulty:"medium", question:"Grignard reagent (RMgX) acts as:", options:["Carbanion (nucleophile)","Electrophile","Oxidising agent","Acid catalyst"], correctAnswer:"Carbanion (nucleophile)", explanation:"R in RMgX is δ⁻ (carbon bound to electropositive Mg) → acts as carbanion nucleophile." },
  { topic:"Organic Chemistry", year:2021, difficulty:"easy", question:"Which of the following is a ketone?", options:["Propanone (CH₃COCH₃)","Ethanal (CH₃CHO)","Methanoic acid","Ethanol"], correctAnswer:"Propanone (CH₃COCH₃)", explanation:"Ketone: carbonyl group (C=O) flanked by two carbon groups → propanone." },
  // Hydrocarbons (final)
  { topic:"Hydrocarbons", year:2024, difficulty:"easy", question:"LPG (liquefied petroleum gas) is mainly:", options:["Propane and butane","Methane","Ethane","Pentane"], correctAnswer:"Propane and butane", explanation:"LPG = liquefied propane (C₃H₈) and butane (C₄H₁₀) mixture." },
  { topic:"Hydrocarbons", year:2023, difficulty:"hard", question:"Ozonolysis of alkenes followed by reductive workup gives:", options:["Aldehydes and ketones","Carboxylic acids","Alcohols","Esters"], correctAnswer:"Aldehydes and ketones", explanation:"Reductive ozonolysis (Zn/H₂O): C=C cleaved → aldehydes from CH₂, ketones from CR₂." },
  { topic:"Hydrocarbons", year:2022, difficulty:"medium", question:"Friedel-Crafts alkylation of benzene uses:", options:["RCl and AlCl₃","R-OH","NaOH","H₂SO₄ alone"], correctAnswer:"RCl and AlCl₃", explanation:"Friedel-Crafts: alkyl halide (RX) + Lewis acid (AlCl₃) generates carbocation → EAS." },
  // Stoichiometry (final)
  { topic:"Stoichiometry", year:2024, difficulty:"medium", question:"Mass fraction of Na in NaCl (Na=23, Cl=35.5):", options:["39.3%","60.7%","23%","35.5%"], correctAnswer:"39.3%", explanation:"Mass fraction = 23/(23+35.5) × 100 = 23/58.5 × 100 ≈ 39.3%." },
  { topic:"Stoichiometry", year:2023, difficulty:"easy", question:"Percentage composition of H in H₂O (H=1, O=16):", options:["11.1%","88.9%","5.6%","22.2%"], correctAnswer:"11.1%", explanation:"% H = 2×1/18 × 100 = 11.1%." },
  // Chemical Equilibrium (final)
  { topic:"Chemical Equilibrium", year:2024, difficulty:"hard", question:"Buffer capacity is maximum when:", options:["pH = pKa ([acid]=[conjugate base])","pH = 0","Only acid is present","Only base is present"], correctAnswer:"pH = pKa ([acid]=[conjugate base])", explanation:"Buffer is most effective at pH=pKa; equal concentrations of acid and conjugate base." },
  { topic:"Chemical Equilibrium", year:2023, difficulty:"medium", question:"Common ion effect suppresses ionisation because:", options:["Adding a common ion shifts equilibrium to reactants","It raises temperature","It is a catalyst","It removes the weak acid"], correctAnswer:"Adding a common ion shifts equilibrium to reactants", explanation:"Le Chatelier: adding product (common ion) → equilibrium shifts left → less ionisation." },
  // Reaction Kinetics (final)
  { topic:"Reaction Kinetics", year:2024, difficulty:"hard", question:"Half-life of zeroth order reaction: t₁/₂ =", options:["[A]₀/(2k)","0.693/k","1/(k[A]₀)","2k/[A]₀"], correctAnswer:"[A]₀/(2k)", explanation:"For zeroth order: [A] = [A]₀ − kt; t₁/₂ = [A]₀/(2k)." },
  { topic:"Reaction Kinetics", year:2023, difficulty:"medium", question:"Molecularity of a reaction is:", options:["Number of molecules in rate-determining step","Order of reaction","Number of products","Rate × concentration"], correctAnswer:"Number of molecules in rate-determining step", explanation:"Molecularity: number of molecules/atoms colliding in the rate-determining elementary step." },
  // Atomic Structure (final)
  { topic:"Atomic Structure", year:2024, difficulty:"hard", question:"Photoelectric effect: Einstein proposed E_photon = work function + KE_electron. If KE=0:", options:["f = f₀ (threshold frequency)","f > f₀","Intensity increases","Electrons absorbed"], correctAnswer:"f = f₀ (threshold frequency)", explanation:"At threshold: hf₀ = φ (work function); KE=0; min frequency to eject electrons." },
  { topic:"Atomic Structure", year:2023, difficulty:"medium", question:"Emission spectrum of hydrogen has series in UV called:", options:["Lyman series","Balmer series","Paschen series","Brackett series"], correctAnswer:"Lyman series", explanation:"Lyman series: transitions to n=1 → UV photons emitted." },
  // Electrochemistry (final)
  { topic:"Electrochemistry", year:2024, difficulty:"easy", question:"Nickel-cadmium (Ni-Cd) battery is rechargeable because:", options:["The redox reactions are reversible","It uses acid electrolyte","It has high EMF","Cadmium is noble"], correctAnswer:"The redox reactions are reversible", explanation:"Secondary/rechargeable cells: electrode reactions can be reversed by applying external current." },
  { topic:"Electrochemistry", year:2023, difficulty:"medium", question:"Electrolytic refining purifies metals at the:", options:["Cathode (pure metal deposits)","Anode","Electrolyte","Salt bridge"], correctAnswer:"Cathode (pure metal deposits)", explanation:"Impure metal anode dissolves; pure metal deposits at cathode." },
  // Thermochemistry (final)
  { topic:"Thermochemistry", year:2024, difficulty:"hard", question:"For a reaction, ΔG = ΔH − TΔS. At equilibrium ΔG =", options:["0","ΔH","−TΔS","RT"], correctAnswer:"0", explanation:"Equilibrium: ΔG=0; system has minimum Gibbs energy; ΔH=TΔS." },
  { topic:"Thermochemistry", year:2023, difficulty:"medium", question:"Enthalpy of neutralisation of strong acid and strong base is always:", options:["−57.3 kJ/mol (approximately)","Variable","Positive","Zero"], correctAnswer:"−57.3 kJ/mol (approximately)", explanation:"Strong acid + strong base: H⁺(aq)+OH⁻(aq)→H₂O; ΔH≈−57.3 kJ/mol always." },
  // Hydrocarbons (more final)
  { topic:"Hydrocarbons", year:2024, difficulty:"medium", question:"Halogenation of methane CH₄ + Cl₂ → CH₃Cl + HCl is initiated by:", options:["UV light (homolytic cleavage of Cl₂)","AlCl₃","Br₂","H₂SO₄"], correctAnswer:"UV light (homolytic cleavage of Cl₂)", explanation:"hν → Cl•+Cl• (radicals); free radical chain mechanism begins." },
  // Organic Chemistry (more final)
  { topic:"Organic Chemistry", year:2024, difficulty:"medium", question:"Benedict's test is positive (brick-red precipitate) for:", options:["Reducing sugars (e.g. glucose)","Non-reducing sugars (sucrose)","Starch","Proteins"], correctAnswer:"Reducing sugars (e.g. glucose)", explanation:"Benedict's: Cu²⁺ reduced to Cu₂O by aldehyde/α-hydroxy ketone → red precipitate." },
  // Physical Chemistry (more final)
  { topic:"Physical Chemistry", year:2024, difficulty:"medium", question:"Charle's law: at constant pressure, V ∝ T. If T increases from 300K to 600K, V:", options:["Doubles","Halves","Stays same","Triples"], correctAnswer:"Doubles", explanation:"V/T = constant; T→2T → V→2V." },
  { topic:"Physical Chemistry", year:2023, difficulty:"easy", question:"Avogadro's law: at same T and P, equal volumes of gases contain:", options:["Equal number of molecules","Equal masses","Same moles only if same gas","Different numbers"], correctAnswer:"Equal number of molecules", explanation:"Avogadro: equal V at same T,P → same n (moles) → same N (molecules)." },
  // Reaction Kinetics (more final)
  { topic:"Reaction Kinetics", year:2024, difficulty:"easy", question:"Catalyst increases rate by:", options:["Lowering activation energy","Increasing reactant concentration","Raising temperature","Changing equilibrium position"], correctAnswer:"Lowering activation energy", explanation:"Catalyst provides alternative pathway with lower Ea → more successful collisions." },
  { topic:"Reaction Kinetics", year:2023, difficulty:"medium", question:"In rate law r = k[A]^m[B]^n, total order of reaction:", options:["m+n","mn","m/n","m−n"], correctAnswer:"m+n", explanation:"Overall order = sum of all exponents in the rate law." },
];

const numbered = newMCQs.map((q, i) => ({ id: startId + i, ...q }));
const combined = [...existing, ...numbered];
writeFileSync(filePath, JSON.stringify(combined, null, 2), "utf8");
console.log(`ned-chemistry.json: ${existing.length} → ${combined.length} (total added from 450: ${combined.length - 450})`);
