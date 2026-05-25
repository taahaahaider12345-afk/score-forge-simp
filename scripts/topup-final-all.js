import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
const __dirname = dirname(fileURLToPath(import.meta.url));

const data = {
  "ned-maths.json": [
    { topic:"Algebra", year:2024, difficulty:"medium", question:"If log₃(81) = x, then x =", options:["4","3","9","27"], correctAnswer:"4", explanation:"3⁴ = 81 → log₃(81) = 4." },
  ],
  "ned-physics.json": [
    { topic:"Mechanics", year:2024, difficulty:"easy", question:"The SI unit of angular velocity is:", options:["rad/s","m/s","rev/min","Hz"], correctAnswer:"rad/s", explanation:"Angular velocity ω = dθ/dt; SI unit = radian per second (rad/s)." },
    { topic:"Thermodynamics", year:2024, difficulty:"easy", question:"The process of heat transfer through direct molecular contact is:", options:["Conduction","Convection","Radiation","Evaporation"], correctAnswer:"Conduction", explanation:"Conduction: heat transfers through material via molecular collisions (no bulk movement)." },
    { topic:"Waves", year:2024, difficulty:"medium", question:"Which type of wave cannot travel in vacuum?", options:["Sound","Light","X-rays","Gamma rays"], correctAnswer:"Sound", explanation:"Sound requires a medium (mechanical wave); EM waves (light, X-ray, γ) travel through vacuum." },
    { topic:"Optics", year:2024, difficulty:"easy", question:"The image formed by a plane mirror is:", options:["Virtual, erect, same size","Real, inverted, magnified","Virtual, inverted, diminished","Real, erect, same size"], correctAnswer:"Virtual, erect, same size", explanation:"Plane mirror: image is virtual (behind mirror), upright, same size as object." },
    { topic:"Modern Physics", year:2024, difficulty:"medium", question:"Which of these has the highest energy per photon?", options:["Gamma rays","Microwaves","Infrared","Visible light"], correctAnswer:"Gamma rays", explanation:"E=hf; gamma rays have highest frequency → highest energy per photon." },
    { topic:"Electromagnetism", year:2024, difficulty:"easy", question:"The device that converts mechanical energy into electrical energy is:", options:["Generator","Motor","Transformer","Capacitor"], correctAnswer:"Generator", explanation:"AC generator: rotating coil in magnetic field → EMF → electrical energy from mechanical energy." },
  ],
  "ned-chemistry.json": [
    { topic:"Physical Chemistry", year:2024, difficulty:"easy", question:"Which gas law combines Boyle's and Charles' laws?", options:["Ideal gas law (PV=nRT)","Dalton's law","Henry's law","Graham's law"], correctAnswer:"Ideal gas law (PV=nRT)", explanation:"PV=nRT unifies Boyle (P∝1/V at const T) and Charles (V∝T at const P)." },
    { topic:"Stoichiometry", year:2024, difficulty:"easy", question:"Molecular formula of glucose is:", options:["C₆H₁₂O₆","C₆H₁₀O₅","C₁₂H₂₂O₁₁","CH₂O"], correctAnswer:"C₆H₁₂O₆", explanation:"Glucose (a monosaccharide): C₆H₁₂O₆; empirical formula is CH₂O." },
    { topic:"Organic Chemistry", year:2024, difficulty:"medium", question:"Which functional group is present in carboxylic acids?", options:["−COOH","−OH","−CHO","−CO−"], correctAnswer:"−COOH", explanation:"Carboxyl group (−COOH) = carbonyl (C=O) + hydroxyl (−OH) on same carbon." },
    { topic:"Periodic Table", year:2024, difficulty:"easy", question:"Which of these is the most electronegative element?", options:["Fluorine (F)","Oxygen (O)","Chlorine (Cl)","Nitrogen (N)"], correctAnswer:"Fluorine (F)", explanation:"F has the highest electronegativity (3.98 on Pauling scale)." },
    { topic:"Chemical Bonding", year:2024, difficulty:"easy", question:"NaCl is held together by:", options:["Ionic bonds","Covalent bonds","Metallic bonds","Hydrogen bonds"], correctAnswer:"Ionic bonds", explanation:"Na⁺ and Cl⁻ are held by electrostatic attraction (ionic bond)." },
    { topic:"Atomic Structure", year:2024, difficulty:"easy", question:"The nucleus of an atom consists of:", options:["Protons and neutrons","Protons and electrons","Neutrons and electrons","Only protons"], correctAnswer:"Protons and neutrons", explanation:"Nucleus: protons (+ve) + neutrons (neutral). Electrons orbit outside." },
    { topic:"Thermochemistry", year:2024, difficulty:"easy", question:"When a system absorbs heat from surroundings, q is:", options:["Positive (endothermic)","Negative (exothermic)","Zero","Infinite"], correctAnswer:"Positive (endothermic)", explanation:"System gains heat → q>0 (endothermic). System releases heat → q<0 (exothermic)." },
    { topic:"Chemical Equilibrium", year:2024, difficulty:"easy", question:"In the equilibrium: N₂(g) + O₂(g) ⇌ 2NO(g), Kc = [NO]² / [N₂][O₂]. If Kc is very small:", options:["Reactants are favoured","Products are favoured","Equal amounts","No reaction occurs at all"], correctAnswer:"Reactants are favoured", explanation:"Very small Kc (Kc<<1) → equilibrium lies far to the left → mostly reactants." },
    { topic:"Hydrocarbons", year:2024, difficulty:"easy", question:"Which of the following is an unsaturated hydrocarbon?", options:["Ethene (C₂H₄)","Ethane (C₂H₆)","Methane (CH₄)","Propane (C₃H₈)"], correctAnswer:"Ethene (C₂H₄)", explanation:"Unsaturated: contains C=C double bond. Ethene (CH₂=CH₂) is the simplest alkene." },
    { topic:"Reaction Kinetics", year:2024, difficulty:"easy", question:"Which factor does NOT affect the rate of a chemical reaction?", options:["Colour of reactants","Temperature","Concentration","Catalyst"], correctAnswer:"Colour of reactants", explanation:"Colour is a physical property that does not affect the rate of a chemical reaction." },
  ],
  "ned-english.json": [
    { topic:"Vocabulary", year:2024, difficulty:"easy", question:"Synonym of 'candid':", options:["Frank","Secretive","Deceptive","Confused"], correctAnswer:"Frank", explanation:"Candid = truthful and straightforward; frank." },
    { topic:"Grammar", year:2024, difficulty:"easy", question:"'She ______ for the exam when the results came out.' Correct form:", options:["was studying","studied","has studied","is studying"], correctAnswer:"was studying", explanation:"Past continuous: ongoing action interrupted by another event ('when results came out')." },
    { topic:"Analogies", year:2024, difficulty:"easy", question:"Cub : Bear :: Foal : ____", options:["Horse","Cow","Sheep","Lion"], correctAnswer:"Horse", explanation:"A cub is a young bear; a foal is a young horse." },
    { topic:"Sentence Completion", year:2024, difficulty:"easy", question:"The ______ student answered every question correctly, earning the highest marks.", options:["brilliant","confused","hesitant","careless"], correctAnswer:"brilliant", explanation:"Answering all correctly and earning highest marks = brilliant student." },
    { topic:"Error Detection", year:2024, difficulty:"easy", question:"Find the error: 'Please give me an advise on this matter.'", options:["Please","give me","an advise → some advice","this matter"], correctAnswer:"an advise → some advice", explanation:"'Advice' is uncountable → 'some advice' (not 'an advise')." },
    { topic:"Grammar", year:2024, difficulty:"medium", question:"The word 'although' is a:", options:["Subordinating conjunction","Coordinating conjunction","Preposition","Adverb"], correctAnswer:"Subordinating conjunction", explanation:"'Although' introduces a subordinate/dependent clause → subordinating conjunction." },
  ],
};

for (const [filename, newMCQs] of Object.entries(data)) {
  const filePath = join(__dirname, "../artifacts/quiz-app/src/data/" + filename);
  const existing = JSON.parse(readFileSync(filePath, "utf8"));
  const startId = existing[existing.length - 1].id + 1;
  const numbered = newMCQs.map((q, i) => ({ id: startId + i, ...q }));
  const combined = [...existing, ...numbered];
  writeFileSync(filePath, JSON.stringify(combined, null, 2), "utf8");
  const sub = filename.replace("ned-","").replace(".json","");
  const starts = {maths:451,physics:450,chemistry:450,english:450};
  console.log(sub.padEnd(12), combined.length, `(+${combined.length - starts[sub]} new of 150 target)`);
}
