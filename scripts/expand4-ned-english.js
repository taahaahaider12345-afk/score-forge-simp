import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
const __dirname = dirname(fileURLToPath(import.meta.url));
const filePath = join(__dirname, "../artifacts/quiz-app/src/data/ned-english.json");
const existing = JSON.parse(readFileSync(filePath, "utf8"));
const startId = existing[existing.length - 1].id + 1;

const newMCQs = [
  // Grammar (final)
  { topic:"Grammar", year:2024, difficulty:"medium", question:"Identify the noun clause: 'What she said surprised me.'", options:["What she said (subject)","surprised me","she said","What she"], correctAnswer:"What she said (subject)", explanation:"'What she said' is a noun clause acting as the subject of the main verb 'surprised'." },
  { topic:"Grammar", year:2023, difficulty:"easy", question:"An adverb of frequency: 'She ______ arrives late.'", options:["always","here","quietly","fast"], correctAnswer:"always", explanation:"'Always' indicates how often → adverb of frequency." },
  { topic:"Grammar", year:2022, difficulty:"hard", question:"'Had she studied harder, she ______ passed.' Correct form:", options:["would have","will have","would","had"], correctAnswer:"would have", explanation:"Third conditional (unreal past): 'Had she…, she would have…'" },
  { topic:"Grammar", year:2021, difficulty:"medium", question:"Choose the correctly formed question tag: 'She can swim, ______?'", options:["can't she","can she","couldn't she","isn't she"], correctAnswer:"can't she", explanation:"Positive statement + negative tag: 'can swim' → 'can't she?'" },
  { topic:"Grammar", year:2020, difficulty:"easy", question:"The prefix 'mis-' means:", options:["Wrongly","Again","Before","Against"], correctAnswer:"Wrongly", explanation:"'Mis-': e.g. misunderstand, mislead, misuse — all mean doing something wrongly." },
  { topic:"Grammar", year:2019, difficulty:"hard", question:"'Hardly had the train departed ______ the passengers began to complain.'", options:["when","than","before","after"], correctAnswer:"when", explanation:"'Hardly had…when' is the correct construction (unlike 'no sooner…than')." },
  { topic:"Grammar", year:2018, difficulty:"medium", question:"Choose the sentence with correct parallelism:", options:["She likes singing, dancing, and to cook.","She likes to sing, to dance, and cooking.","She likes singing, dancing, and cooking.","She likes to sing, dance, and to cook."], correctAnswer:"She likes singing, dancing, and cooking.", explanation:"Parallel structure: same grammatical form in a series → all gerunds: singing, dancing, cooking." },
  // Vocabulary (final)
  { topic:"Vocabulary", year:2024, difficulty:"hard", question:"'Pellucid' means:", options:["Translucently clear","Extremely dark","Highly confused","Very thick"], correctAnswer:"Translucently clear", explanation:"Pellucid = easily understood or transparently clear (like pellucid water/prose)." },
  { topic:"Vocabulary", year:2023, difficulty:"medium", question:"'Inimical' means:", options:["Hostile; harmful","Very friendly","Deeply curious","Extremely helpful"], correctAnswer:"Hostile; harmful", explanation:"Inimical = tending to obstruct or harm; adverse, hostile." },
  { topic:"Vocabulary", year:2022, difficulty:"easy", question:"Antonym of 'verbose':", options:["Concise","Wordy","Lengthy","Elaborate"], correctAnswer:"Concise", explanation:"Verbose = using too many words; antonym = concise (brief and clear)." },
  { topic:"Vocabulary", year:2021, difficulty:"hard", question:"'Propitious' means:", options:["Giving or indicating a good chance of success","Bringing bad luck","Absolutely neutral","Extremely difficult"], correctAnswer:"Giving or indicating a good chance of success", explanation:"Propitious = favourable, auspicious." },
  { topic:"Vocabulary", year:2020, difficulty:"medium", question:"Synonym of 'paragon':", options:["Model of excellence","Ordinary example","A failure","An exception"], correctAnswer:"Model of excellence", explanation:"Paragon = a person or thing regarded as a perfect example of a quality." },
  { topic:"Vocabulary", year:2019, difficulty:"easy", question:"'Dearth' means:", options:["Scarcity","Abundance","Destruction","Improvement"], correctAnswer:"Scarcity", explanation:"Dearth = a scarcity or lack of something." },
  { topic:"Vocabulary", year:2018, difficulty:"hard", question:"'Ineffable' means:", options:["Too great to be expressed in words","Easily described","Ordinary","Frequently mentioned"], correctAnswer:"Too great to be expressed in words", explanation:"Ineffable = indescribable; too great, extreme, or beautiful to express." },
  // Sentence Completion (final)
  { topic:"Sentence Completion", year:2024, difficulty:"hard", question:"The author's writing was praised for its ______ — not a single word was wasted.", options:["economy","verbosity","complexity","ornamentation"], correctAnswer:"economy", explanation:"Economy of language = saying much with few words (opposite of verbosity)." },
  { topic:"Sentence Completion", year:2023, difficulty:"medium", question:"The company's ______ growth impressed analysts who had expected a modest year.", options:["meteoric","sluggish","gradual","negligible"], correctAnswer:"meteoric", explanation:"Impressing analysts who expected modest growth = meteoric (suddenly rapid) growth." },
  { topic:"Sentence Completion", year:2022, difficulty:"easy", question:"The old bridge was ______, and engineers warned it could collapse at any time.", options:["dilapidated","sturdy","reinforced","modern"], correctAnswer:"dilapidated", explanation:"About to collapse → dilapidated (in a state of disrepair)." },
  { topic:"Sentence Completion", year:2021, difficulty:"medium", question:"Despite ______ opposition, the reformers succeeded in passing the new legislation.", options:["fierce","mild","occasional","brief"], correctAnswer:"fierce", explanation:"'Despite' implies difficulty was overcome; fierce opposition makes the success notable." },
  // Error Detection (final)
  { topic:"Error Detection", year:2024, difficulty:"hard", question:"Find the error: 'The team of researchers are working on a breakthrough.'", options:["The team","of researchers","are → is","working on a breakthrough"], correctAnswer:"are → is", explanation:"'Team' = collective noun (singular unit) → singular verb 'is'." },
  { topic:"Error Detection", year:2023, difficulty:"medium", question:"Find the error: 'He denied to have stolen the money.'", options:["He denied","to have stolen → stealing","the money","have"], correctAnswer:"to have stolen → stealing", explanation:"'Deny' is followed by gerund: 'denied stealing', not infinitive." },
  { topic:"Error Detection", year:2022, difficulty:"easy", question:"Find the error: 'Its a beautiful day outside.'", options:["Its → It's","a beautiful","day","outside"], correctAnswer:"Its → It's", explanation:"'It's' = 'it is'; 'its' = possessive. 'It is a beautiful day' → It's." },
  // Analogies (final)
  { topic:"Analogies", year:2024, difficulty:"hard", question:"Epistemology : Knowledge :: Ontology : ____", options:["Existence/Being","Language","Mathematics","Ethics"], correctAnswer:"Existence/Being", explanation:"Epistemology = study of knowledge; ontology = study of existence/being." },
  { topic:"Analogies", year:2023, difficulty:"medium", question:"Miser : Money :: Recluse : ____", options:["Society","Books","Nature","Work"], correctAnswer:"Society", explanation:"A miser hoards money and avoids spending; a recluse avoids/shuns society." },
  { topic:"Analogies", year:2022, difficulty:"easy", question:"Compass : Direction :: Thermometer : ____", options:["Temperature","Heat","Weather","Time"], correctAnswer:"Temperature", explanation:"A compass measures direction; a thermometer measures temperature." },
  { topic:"Analogies", year:2021, difficulty:"medium", question:"Fawn : Deer :: Cygnet : ____", options:["Swan","Eagle","Goose","Duck"], correctAnswer:"Swan", explanation:"A fawn is a young deer; a cygnet is a young swan." },
  { topic:"Analogies", year:2020, difficulty:"hard", question:"Pyrrhic : Victory :: Faustian : ____", options:["Bargain","Defeat","Discovery","Journey"], correctAnswer:"Bargain", explanation:"Pyrrhic victory = won at too great a cost; Faustian bargain = success gained by unacceptable means." },
  // Sentence Correction (final)
  { topic:"Sentence Correction", year:2024, difficulty:"medium", question:"Choose the correct sentence:", options:["Whom do you think will win?","Who do you think will win?","Who do you think will wins?","Whom will win, do you think?"], correctAnswer:"Who do you think will win?", explanation:"'Who' is subject of 'will win' (not object); 'do you think' is a parenthetical." },
  { topic:"Sentence Correction", year:2023, difficulty:"hard", question:"Choose the correct sentence:", options:["No sooner did he sit than the phone rang.","No sooner he sat than the phone rang.","No sooner had he sat when the phone rang.","No sooner did he sat than the phone rang."], correctAnswer:"No sooner did he sit than the phone rang.", explanation:"'No sooner…than' with simple past inversion: 'No sooner did he sit than…'" },
  { topic:"Sentence Correction", year:2022, difficulty:"easy", question:"Choose the correct spelling:", options:["Necessary","Neccessary","Necesary","Necessairy"], correctAnswer:"Necessary", explanation:"One 'c', two 's': necessary. Mnemonic: one collar, two socks." },
  { topic:"Sentence Correction", year:2021, difficulty:"medium", question:"Identify the correct use of 'fewer/less': ", options:["There are fewer students today.","There is less students today.","There are less people enrolled.","There is fewer water left."], correctAnswer:"There are fewer students today.", explanation:"'Fewer' = countable (students); 'less' = uncountable (water, time)." },
  // Grammar (more final)
  { topic:"Grammar", year:2024, difficulty:"easy", question:"'The meeting starts at 9 AM.' This uses simple present to express:", options:["Scheduled future event","Habitual action","Current action","Historical fact"], correctAnswer:"Scheduled future event", explanation:"Simple present can express future scheduled/timetabled events." },
  { topic:"Grammar", year:2023, difficulty:"medium", question:"A word that modifies an adjective or another adverb is itself a/an:", options:["Adverb","Adjective","Preposition","Conjunction"], correctAnswer:"Adverb", explanation:"Adverbs modify verbs, adjectives, AND other adverbs: 'very quickly' (very modifies quickly)." },
  // Vocabulary (more final)
  { topic:"Vocabulary", year:2024, difficulty:"medium", question:"Antonym of 'acrimonious':", options:["Amicable","Bitter","Hostile","Sarcastic"], correctAnswer:"Amicable", explanation:"Acrimonious = angry and bitter (of a dispute); antonym = amicable (friendly)." },
  { topic:"Vocabulary", year:2023, difficulty:"easy", question:"'Plethora' means:", options:["An excessive amount","A small quantity","A balanced amount","An organised collection"], correctAnswer:"An excessive amount", explanation:"Plethora = a very large amount; an excess of something." },
  // Sentence Completion (more final)
  { topic:"Sentence Completion", year:2024, difficulty:"medium", question:"The critic's review was so ______ that the playwright reconsidered the entire script.", options:["scathing","complimentary","brief","predictable"], correctAnswer:"scathing", explanation:"Reconsidering the entire script suggests the review was devastatingly critical (scathing)." },
  // Error Detection (more final)
  { topic:"Error Detection", year:2024, difficulty:"medium", question:"Find the error: 'She is more better at maths than science.'", options:["She is","more better → better","at maths","than science"], correctAnswer:"more better → better", explanation:"Double comparative error: 'more better' is incorrect; 'better' alone is sufficient." },
];

const numbered = newMCQs.map((q, i) => ({ id: startId + i, ...q }));
const combined = [...existing, ...numbered];
writeFileSync(filePath, JSON.stringify(combined, null, 2), "utf8");
console.log(`ned-english.json: ${existing.length} → ${combined.length} (total added from 450: ${combined.length - 450})`);
