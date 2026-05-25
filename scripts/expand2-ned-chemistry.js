import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
const __dirname = dirname(fileURLToPath(import.meta.url));
const filePath = join(__dirname, "../artifacts/quiz-app/src/data/ned-chemistry.json");
const existing = JSON.parse(readFileSync(filePath, "utf8"));
const startId = existing[existing.length - 1].id + 1;

const newMCQs = [
  // Chemical Bonding (expanded)
  { topic:"Chemical Bonding", year:2024, difficulty:"easy", question:"A covalent bond is formed by:", options:["Sharing of electron pairs","Transfer of electrons","Electrostatic attraction","Metallic attraction"], correctAnswer:"Sharing of electron pairs", explanation:"Covalent bond: atoms share one or more electron pairs." },
  { topic:"Chemical Bonding", year:2023, difficulty:"medium", question:"VSEPR theory predicts shape of BF₃ (3 bond pairs, 0 lone pairs) is:", options:["Trigonal planar","Tetrahedral","Linear","Bent"], correctAnswer:"Trigonal planar", explanation:"3 bonding pairs, 0 lone pairs → trigonal planar (bond angles 120°)." },
  { topic:"Chemical Bonding", year:2022, difficulty:"medium", question:"Water molecule (H₂O) is bent because of:", options:["2 lone pairs on oxygen","4 bonding pairs","Hydrogen bonding","Metallic bonds"], correctAnswer:"2 lone pairs on oxygen", explanation:"O has 2 bonding pairs + 2 lone pairs; VSEPR: lone pairs compress → bent shape." },
  { topic:"Chemical Bonding", year:2021, difficulty:"hard", question:"Electronegativity difference >1.7 generally produces:", options:["Ionic bond","Covalent bond","Metallic bond","Van der Waals"], correctAnswer:"Ionic bond", explanation:"Large ΔEN → electron completely transferred → ionic bond." },
  { topic:"Chemical Bonding", year:2020, difficulty:"easy", question:"Number of hydrogen bonds water can form:", options:["4","2","1","3"], correctAnswer:"4", explanation:"Each H₂O can form up to 4 H-bonds (2 donor H, 2 acceptor lone pairs on O)." },
  // Periodic Table (expanded)
  { topic:"Periodic Table", year:2024, difficulty:"medium", question:"Ionisation energy generally increases across a period because:", options:["Nuclear charge increases (Zeff↑)","Atomic radius increases","Electrons are farther from nucleus","Shielding increases significantly"], correctAnswer:"Nuclear charge increases (Zeff↑)", explanation:"Across period: more protons → stronger attraction → more energy to remove electron." },
  { topic:"Periodic Table", year:2023, difficulty:"medium", question:"Atomic radius generally decreases across a period because:", options:["Increasing nuclear charge pulls electrons closer","Electron shielding increases","More shells are added","Density increases"], correctAnswer:"Increasing nuclear charge pulls electrons closer", explanation:"More protons across period → stronger pull on same shell electrons → smaller radius." },
  { topic:"Periodic Table", year:2022, difficulty:"easy", question:"Non-metals are mostly found in which part of the periodic table?", options:["Top right","Bottom left","Centre","Far left"], correctAnswer:"Top right", explanation:"Non-metals occupy the top-right of the periodic table (except H)." },
  { topic:"Periodic Table", year:2021, difficulty:"hard", question:"Electron affinity is generally most negative for:", options:["Halogens (Group 17)","Alkali metals","Noble gases","Alkaline earth metals"], correctAnswer:"Halogens (Group 17)", explanation:"Halogens need one electron to complete octet → high affinity for electrons." },
  { topic:"Periodic Table", year:2020, difficulty:"medium", question:"Transition metals are characterised by:", options:["Partially filled d-orbitals","Fully filled d-orbitals","Empty d-orbitals","Only s-orbital filling"], correctAnswer:"Partially filled d-orbitals", explanation:"d-block elements have partially filled 3d (or nd) orbitals." },
  // Physical Chemistry (expanded)
  { topic:"Physical Chemistry", year:2024, difficulty:"easy", question:"pH of pure water at 25°C:", options:["7","0","14","1"], correctAnswer:"7", explanation:"[H⁺]=[OH⁻]=10⁻⁷ M → pH = −log(10⁻⁷) = 7 (neutral)." },
  { topic:"Physical Chemistry", year:2023, difficulty:"medium", question:"Buffer solution resists changes in:", options:["pH","Temperature","Volume","Pressure"], correctAnswer:"pH", explanation:"Buffer: weak acid + its conjugate base; absorbs added H⁺ or OH⁻." },
  { topic:"Physical Chemistry", year:2022, difficulty:"medium", question:"Graham's law: rate of diffusion ∝ 1/√M. Gas with M=4 diffuses ______ than M=16 gas:", options:["Twice as fast","4× as fast","Half as fast","Same speed"], correctAnswer:"Twice as fast", explanation:"Rate ∝ 1/√M; ratio = √16/√4 = 4/2 = 2." },
  { topic:"Physical Chemistry", year:2021, difficulty:"hard", question:"Van't Hoff factor i for MgCl₂ (fully dissociated):", options:["3","2","1","4"], correctAnswer:"3", explanation:"MgCl₂ → Mg²⁺ + 2Cl⁻; i = 3 particles." },
  { topic:"Physical Chemistry", year:2020, difficulty:"easy", question:"Boyle's law: at constant T, PV =", options:["Constant","Variable","Zero","T"], correctAnswer:"Constant", explanation:"Boyle: P₁V₁ = P₂V₂ = constant at fixed T." },
  // Organic Chemistry (expanded)
  { topic:"Organic Chemistry", year:2024, difficulty:"medium", question:"Alcohols can be classified as primary, secondary, or tertiary based on:", options:["Number of C atoms attached to the carbon bearing −OH","Number of −OH groups","Chain length","Presence of benzene ring"], correctAnswer:"Number of C atoms attached to the carbon bearing −OH", explanation:"1°: 1C; 2°: 2C; 3°: 3C attached to the C with −OH." },
  { topic:"Organic Chemistry", year:2023, difficulty:"easy", question:"Ethanol reacts with sodium to produce:", options:["Sodium ethoxide + H₂","Sodium ethanoate + H₂O","Diethyl ether","Ethene"], correctAnswer:"Sodium ethoxide + H₂", explanation:"2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑." },
  { topic:"Organic Chemistry", year:2022, difficulty:"hard", question:"Dehydration of alcohol with conc. H₂SO₄ at 170°C gives:", options:["Alkene","Alkane","Ether","Aldehyde"], correctAnswer:"Alkene", explanation:"High temperature (170°C): intramolecular dehydration → alkene (elimination)." },
  { topic:"Organic Chemistry", year:2021, difficulty:"medium", question:"The reaction of an aldehyde with Tollens' reagent gives:", options:["Silver mirror (Ag precipitate)","Blue precipitate","Yellow precipitate","No reaction"], correctAnswer:"Silver mirror (Ag precipitate)", explanation:"Tollens' test: aldehyde reduces [Ag(NH₃)₂]⁺ → Ag mirror." },
  { topic:"Organic Chemistry", year:2020, difficulty:"easy", question:"Nylon is a:", options:["Polyamide","Polyester","Polythene","Polypropylene"], correctAnswer:"Polyamide", explanation:"Nylon contains amide (−CONH−) linkages → polyamide." },
  // Stoichiometry (expanded)
  { topic:"Stoichiometry", year:2024, difficulty:"medium", question:"Limiting reagent is the reactant that:", options:["Is completely consumed first, limiting product yield","Is in excess","Has highest molecular mass","Reacts fastest"], correctAnswer:"Is completely consumed first, limiting product yield", explanation:"Limiting reagent: fully consumed; determines maximum product formed." },
  { topic:"Stoichiometry", year:2023, difficulty:"hard", question:"Number of molecules in 2 mol CO₂ (Nₐ = 6.02×10²³):", options:["1.204×10²⁴","6.02×10²³","3.01×10²³","6.02×10²⁴"], correctAnswer:"1.204×10²⁴", explanation:"Molecules = moles × Nₐ = 2 × 6.02×10²³ = 1.204×10²⁴." },
  { topic:"Stoichiometry", year:2022, difficulty:"easy", question:"Molar mass of H₂SO₄ (H=1, S=32, O=16):", options:["98 g/mol","34 g/mol","64 g/mol","80 g/mol"], correctAnswer:"98 g/mol", explanation:"2(1)+32+4(16) = 2+32+64 = 98 g/mol." },
  // Chemical Equilibrium (expanded)
  { topic:"Chemical Equilibrium", year:2024, difficulty:"medium", question:"Reaction quotient Q < Kc means the reaction proceeds:", options:["Forward (towards products)","Backward (towards reactants)","At equilibrium","Does not proceed"], correctAnswer:"Forward (towards products)", explanation:"Q < Kc: not enough products → reaction proceeds forward to reach equilibrium." },
  { topic:"Chemical Equilibrium", year:2023, difficulty:"hard", question:"In Haber process N₂+3H₂⇌2NH₃, increasing pressure favours:", options:["Forward reaction (fewer moles gas)","Reverse reaction","No change","Kc increases"], correctAnswer:"Forward reaction (fewer moles gas)", explanation:"Δn_gas = 2−4 = −2; higher pressure shifts to side with fewer gas moles → products." },
  // Hydrocarbons (expanded)
  { topic:"Hydrocarbons", year:2024, difficulty:"medium", question:"Alkynes have the general formula:", options:["CₙH₂ₙ₋₂","CₙH₂ₙ₊₂","CₙH₂ₙ","CₙHₙ"], correctAnswer:"CₙH₂ₙ₋₂", explanation:"Alkynes (one triple bond): CₙH₂ₙ₋₂." },
  { topic:"Hydrocarbons", year:2023, difficulty:"medium", question:"Combustion of methane (CH₄) in excess oxygen gives:", options:["CO₂ + H₂O","CO + H₂","C + H₂O","CH₃OH"], correctAnswer:"CO₂ + H₂O", explanation:"Complete combustion: CH₄ + 2O₂ → CO₂ + 2H₂O." },
  { topic:"Hydrocarbons", year:2022, difficulty:"hard", question:"Markovnikov's rule applies to addition of HX to alkenes. In propene+HBr:", options:["Br adds to more substituted C (C2)","Br adds to terminal C (C1)","Addition is random","H adds to C2"], correctAnswer:"Br adds to more substituted C (C2)", explanation:"Markovnikov: H adds to C with more H; Br (X) to C with fewer H → 2-bromopropane." },
  // Reaction Kinetics (expanded)
  { topic:"Reaction Kinetics", year:2024, difficulty:"medium", question:"A reaction has rate = k[A][B]. Order with respect to A:", options:["1","2","0","3"], correctAnswer:"1", explanation:"Power of [A] in rate law = 1 (first order in A)." },
  { topic:"Reaction Kinetics", year:2023, difficulty:"hard", question:"Doubling [A] quadruples the rate. Order with respect to A:", options:["2","1","0","3"], correctAnswer:"2", explanation:"Rate ∝ [A]ⁿ; doubling gives 2ⁿ×rate = 4 → n=2." },
  // Atomic Structure (expanded)
  { topic:"Atomic Structure", year:2024, difficulty:"medium", question:"Aufbau principle states electrons fill orbitals:", options:["In order of increasing energy","Randomly","Highest energy first","By alphabetical orbital name"], correctAnswer:"In order of increasing energy", explanation:"Aufbau: fill 1s→2s→2p→3s→3p→4s→3d… (lowest energy first)." },
  { topic:"Atomic Structure", year:2023, difficulty:"easy", question:"Hund's rule states electrons in degenerate orbitals:", options:["Occupy separately with parallel spins before pairing","Pair up immediately","Fill one orbital fully first","Alternate spin directions"], correctAnswer:"Occupy separately with parallel spins before pairing", explanation:"Hund's rule of maximum multiplicity: maximise unpaired electrons." },
  // Thermochemistry (expanded)
  { topic:"Thermochemistry", year:2024, difficulty:"easy", question:"Standard enthalpy of formation of an element in its standard state is:", options:["Zero","Positive","Negative","1 kJ/mol"], correctAnswer:"Zero", explanation:"ΔHf° of elements in standard state = 0 by convention." },
  { topic:"Thermochemistry", year:2023, difficulty:"medium", question:"The enthalpy change ΔH = Hproducts − Hreactants. For exothermic reaction:", options:["ΔH < 0","ΔH > 0","ΔH = 0","ΔH = ∞"], correctAnswer:"ΔH < 0", explanation:"Exothermic: products have lower enthalpy than reactants → ΔH negative." },
  { topic:"Thermochemistry", year:2022, difficulty:"hard", question:"Calorimetry: q = mcΔT. Mass=200g, c=4.18 J/(g·K), ΔT=5°C, q =", options:["4180 J","2000 J","838 J","20900 J"], correctAnswer:"4180 J", explanation:"q = 200×4.18×5 = 4180 J." },
];

const numbered = newMCQs.map((q, i) => ({ id: startId + i, ...q }));
const combined = [...existing, ...numbered];
writeFileSync(filePath, JSON.stringify(combined, null, 2), "utf8");
console.log(`ned-chemistry.json: ${existing.length} → ${combined.length} (added ${numbered.length})`);
