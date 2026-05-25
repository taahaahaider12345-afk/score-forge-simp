import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
const __dirname = dirname(fileURLToPath(import.meta.url));
const filePath = join(__dirname, "../artifacts/quiz-app/src/data/ned-english.json");
const existing = JSON.parse(readFileSync(filePath, "utf8"));
const startId = existing[existing.length - 1].id + 1;

const newMCQs = [
  // Grammar (expanded)
  { topic:"Grammar", year:2024, difficulty:"easy", question:"Choose the plural of 'criterion':", options:["Criteria","Criterions","Criterion","Criterias"], correctAnswer:"Criteria", explanation:"Criterion (Greek origin): plural = criteria." },
  { topic:"Grammar", year:2023, difficulty:"medium", question:"'She speaks English fluently.' The underlined word is a/an:", options:["Adverb","Adjective","Noun","Preposition"], correctAnswer:"Adverb", explanation:"'Fluently' modifies the verb 'speaks' → adverb." },
  { topic:"Grammar", year:2022, difficulty:"hard", question:"Choose the correct conditional: 'If I ______ a millionaire, I would donate to charity.'", options:["were","am","would be","will be"], correctAnswer:"were", explanation:"Second conditional (hypothetical present): 'If I were… I would…'" },
  { topic:"Grammar", year:2021, difficulty:"medium", question:"'The book ______ I bought is very interesting.' Correct relative pronoun:", options:["that","who","whom","whose"], correctAnswer:"that", explanation:"'That' (or 'which') refers to things (non-person antecedent 'book')." },
  { topic:"Grammar", year:2020, difficulty:"easy", question:"Identify the preposition: 'She sat beside the window.'", options:["beside","sat","She","window"], correctAnswer:"beside", explanation:"'Beside' shows position/relation → preposition." },
  { topic:"Grammar", year:2019, difficulty:"medium", question:"Which sentence is in passive voice?", options:["The cake was eaten by the children.","The children ate the cake.","Children love cake.","She baked a cake."], correctAnswer:"The cake was eaten by the children.", explanation:"Passive: object becomes subject; 'was eaten' = past passive." },
  { topic:"Grammar", year:2018, difficulty:"hard", question:"'No sooner ______ she left than it began to rain.' Correct form:", options:["had","has","did","was"], correctAnswer:"had", explanation:"'No sooner had + subject + past participle' → 'No sooner had she left…'" },
  // Vocabulary (expanded)
  { topic:"Vocabulary", year:2024, difficulty:"medium", question:"'Ameliorate' means:", options:["Make better","Make worse","Ignore","Destroy"], correctAnswer:"Make better", explanation:"Ameliorate = improve a bad situation." },
  { topic:"Vocabulary", year:2023, difficulty:"hard", question:"'Perspicacious' means:", options:["Having a ready insight; shrewd","Transparent","Pessimistic","Talkative"], correctAnswer:"Having a ready insight; shrewd", explanation:"Perspicacious = having a clear understanding; perceptive and astute." },
  { topic:"Vocabulary", year:2022, difficulty:"easy", question:"Synonym of 'arduous':", options:["Difficult","Easy","Enjoyable","Quick"], correctAnswer:"Difficult", explanation:"Arduous = involving a lot of effort; difficult and tiring." },
  { topic:"Vocabulary", year:2021, difficulty:"medium", question:"'Recalcitrant' describes someone who is:", options:["Stubbornly uncooperative","Very helpful","Extremely shy","Highly organised"], correctAnswer:"Stubbornly uncooperative", explanation:"Recalcitrant = uncooperative; resisting authority or control." },
  { topic:"Vocabulary", year:2020, difficulty:"hard", question:"'Tautology' means:", options:["Unnecessary repetition of the same idea","Logical contradiction","Brief statement","Complex argument"], correctAnswer:"Unnecessary repetition of the same idea", explanation:"E.g., 'free gift' — a gift is by definition free; both words mean the same." },
  { topic:"Vocabulary", year:2019, difficulty:"medium", question:"Antonym of 'laconic':", options:["Verbose","Brief","Silent","Concise"], correctAnswer:"Verbose", explanation:"Laconic = brief in speech; antonym = verbose (using too many words)." },
  { topic:"Vocabulary", year:2018, difficulty:"easy", question:"Synonym of 'ponder':", options:["Think deeply","Ignore","Decide quickly","Forget"], correctAnswer:"Think deeply", explanation:"Ponder = think about something carefully." },
  // Sentence Completion (expanded)
  { topic:"Sentence Completion", year:2024, difficulty:"easy", question:"The scientist was ______ about her discovery, sharing it with everyone.", options:["enthusiastic","reluctant","indifferent","hesitant"], correctAnswer:"enthusiastic", explanation:"Sharing with everyone shows enthusiasm." },
  { topic:"Sentence Completion", year:2023, difficulty:"medium", question:"His ______ use of data strengthened his argument considerably.", options:["judicious","careless","random","excessive"], correctAnswer:"judicious", explanation:"Data that strengthens argument is used judiciously (with good judgement)." },
  { topic:"Sentence Completion", year:2022, difficulty:"hard", question:"The treaty was seen as ______, granting neither side what it had sought.", options:["inconclusive","definitive","decisive","binding"], correctAnswer:"inconclusive", explanation:"If neither side gets what it sought, the treaty is inconclusive." },
  { topic:"Sentence Completion", year:2021, difficulty:"medium", question:"The politician's speech was ______, full of empty promises and little substance.", options:["hollow","sincere","profound","moving"], correctAnswer:"hollow", explanation:"Empty promises → hollow (lacking real significance)." },
  { topic:"Sentence Completion", year:2020, difficulty:"easy", question:"The charity raised ______ amounts of money to build a new hospital.", options:["substantial","trivial","negligible","minimal"], correctAnswer:"substantial", explanation:"Enough to build a hospital = substantial amount." },
  // Error Detection (expanded)
  { topic:"Error Detection", year:2024, difficulty:"easy", question:"Find the error: 'Everyone have their own opinion.'", options:["Everyone","have → has","their","own opinion"], correctAnswer:"have → has", explanation:"'Everyone' = singular → 'has'." },
  { topic:"Error Detection", year:2023, difficulty:"medium", question:"Find the error: 'He is more smarter than his brother.'", options:["He is","more → delete 'more'","smarter","his brother"], correctAnswer:"more → delete 'more'", explanation:"'Smarter' already comparative; 'more smarter' is double comparative (incorrect)." },
  { topic:"Error Detection", year:2022, difficulty:"hard", question:"Find the error: 'The committee have reached their decision.'", options:["The committee","have → has","reached","their → its"], correctAnswer:"have → has", explanation:"In formal usage, 'committee' is treated as singular → 'has reached its decision'." },
  { topic:"Error Detection", year:2021, difficulty:"medium", question:"Find the error: 'I could not help but wonder that what he meant.'", options:["could not","help but wonder","that what → what","he meant"], correctAnswer:"that what → what", explanation:"'Wonder what he meant' — 'that' is redundant here." },
  // Analogies (expanded)
  { topic:"Analogies", year:2024, difficulty:"medium", question:"Painter : Canvas :: Sculptor : ____", options:["Marble","Paint","Brush","Gallery"], correctAnswer:"Marble", explanation:"A painter works on canvas; a sculptor works in marble (or clay)." },
  { topic:"Analogies", year:2023, difficulty:"hard", question:"Mendacious : Truth :: Perfidious : ____", options:["Loyalty","Dishonesty","Cruelty","Anger"], correctAnswer:"Loyalty", explanation:"Mendacious = lacking truth; perfidious = lacking loyalty (treacherous)." },
  { topic:"Analogies", year:2022, difficulty:"medium", question:"Opaque : Light :: Deaf : ____", options:["Sound","Sight","Touch","Smell"], correctAnswer:"Sound", explanation:"Opaque does not let light through; deaf cannot perceive sound." },
  { topic:"Analogies", year:2021, difficulty:"easy", question:"Chapter : Book :: Act : ____", options:["Play","Scene","Character","Stage"], correctAnswer:"Play", explanation:"A chapter is a division of a book; an act is a division of a play." },
  { topic:"Analogies", year:2020, difficulty:"hard", question:"Taciturn : Words :: Parsimonious : ____", options:["Money","Food","Time","Work"], correctAnswer:"Money", explanation:"Taciturn = sparing with words; parsimonious = sparing with money (miserly)." },
  { topic:"Analogies", year:2019, difficulty:"medium", question:"Marathon : Running :: Regatta : ____", options:["Boat racing","Swimming","Cycling","Wrestling"], correctAnswer:"Boat racing", explanation:"Marathon is a long-distance running race; regatta is a boat/rowing race event." },
  // Sentence Correction (expanded)
  { topic:"Sentence Correction", year:2024, difficulty:"medium", question:"Select the correct sentence:", options:["He played good in the match.","He played well in the match.","He played goodly in the match.","He did play good in the match."], correctAnswer:"He played well in the match.", explanation:"'Well' is the adverb form (modifies verb 'played'); 'good' is adjective." },
  { topic:"Sentence Correction", year:2023, difficulty:"hard", question:"Choose the sentence with correct agreement:", options:["A number of students was absent.","The number of students was small.","A number of students were absent.","Both B and C are correct."], correctAnswer:"Both B and C are correct.", explanation:"'The number' = singular ('was'); 'A number of' = plural ('were absent')." },
  { topic:"Sentence Correction", year:2022, difficulty:"medium", question:"Choose the correct sentence:", options:["Between you and I, this is wrong.","Between you and me, this is wrong.","Between you and me, this wrong.","Between you and I, this wrong."], correctAnswer:"Between you and me, this is wrong.", explanation:"Preposition 'between' takes object pronoun → 'me', not 'I'." },
  { topic:"Sentence Correction", year:2021, difficulty:"easy", question:"Which is correct?", options:["Its raining outside.","It's raining outside.","Its' raining outside.","It rain outside."], correctAnswer:"It's raining outside.", explanation:"'It's' = 'it is' (contraction); 'its' = possessive." },
  // Reading Comprehension vocabulary in context
  { topic:"Vocabulary", year:2024, difficulty:"medium", question:"'Pragmatic' means:", options:["Dealing with things practically","Idealistic","Theoretical","Pessimistic"], correctAnswer:"Dealing with things practically", explanation:"Pragmatic = dealing with problems in a practical way rather than theoretically." },
  { topic:"Vocabulary", year:2023, difficulty:"hard", question:"'Inveterate' means:", options:["Having a habit too long established to change","Newly formed","Temporary","Flexible"], correctAnswer:"Having a habit too long established to change", explanation:"Inveterate = having a habit or activity for a long time, deeply ingrained." },
];

const numbered = newMCQs.map((q, i) => ({ id: startId + i, ...q }));
const combined = [...existing, ...numbered];
writeFileSync(filePath, JSON.stringify(combined, null, 2), "utf8");
console.log(`ned-english.json: ${existing.length} → ${combined.length} (added ${numbered.length})`);
