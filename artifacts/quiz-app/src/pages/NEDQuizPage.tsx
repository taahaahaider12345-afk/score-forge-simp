import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams, useLocation } from "wouter";
import { PremiumGate } from "@/components/PremiumGate";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  CheckCircle2, XCircle, ChevronLeft, ChevronRight, Trophy,
  RotateCcw, Clock, BookOpen, List, AlertTriangle,
} from "lucide-react";

import mathsRaw from "@/data/ned-maths.json";
import physicsRaw from "@/data/ned-physics.json";
import chemistryRaw from "@/data/ned-chemistry.json";
import englishRaw from "@/data/ned-english.json";

type RawQuestion = {
  id: number;
  topic: string;
  year: number;
  difficulty: "easy" | "medium" | "hard";
  question: string;
  options: string[];
  correctAnswer: string;
  explanation?: string;
};

type ShuffledQuestion = RawQuestion & {
  shuffledOptions: string[];
};

const DATA: Record<string, RawQuestion[]> = {
  maths: mathsRaw as RawQuestion[],
  physics: physicsRaw as RawQuestion[],
  chemistry: chemistryRaw as RawQuestion[],
  english: englishRaw as RawQuestion[],
};

const SUBJECT_META: Record<string, { name: string; color: string; gradient: string }> = {
  maths: { name: "Mathematics", color: "text-blue-600", gradient: "from-blue-600 to-cyan-600" },
  physics: { name: "Physics", color: "text-violet-600", gradient: "from-violet-600 to-fuchsia-600" },
  chemistry: { name: "Chemistry", color: "text-emerald-600", gradient: "from-emerald-600 to-teal-600" },
  english: { name: "English", color: "text-amber-600", gradient: "from-amber-500 to-orange-600" },
};

type Mode = "select" | "practice" | "past-papers";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function prepareQuestions(raw: RawQuestion[]): ShuffledQuestion[] {
  return shuffle(raw).map((q) => ({
    ...q,
    shuffledOptions: shuffle(q.options),
  }));
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function DifficultyBadge({ d }: { d: string }) {
  const cls = d === "easy" ? "bg-emerald-100 text-emerald-700" : d === "medium" ? "bg-amber-100 text-amber-700" : "bg-rose-100 text-rose-700";
  return <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${cls}`}>{d}</span>;
}

function ModeSelector({ subject, onSelect }: { subject: string; onSelect: (m: Mode) => void }) {
  const meta = SUBJECT_META[subject] ?? { name: subject, color: "text-slate-600", gradient: "from-slate-600 to-slate-800" };
  const allQ = DATA[subject] ?? [];
  const topics = [...new Set(allQ.map((q) => q.topic))];
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-3xl px-6 py-5 flex items-center justify-between">
          <a href="/ned" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">← NED Subjects</a>
          <span className="font-semibold">{meta.name}</span>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-10">
        <div className={`rounded-2xl bg-gradient-to-br ${meta.gradient} text-white p-7 mb-8 shadow-md`}>
          <Badge variant="secondary" className="bg-white/15 text-white border-0 mb-3">NED Entry Test · {allQ.length} MCQs</Badge>
          <h1 className="text-3xl font-bold">{meta.name}</h1>
          <p className="mt-1 text-white/80 text-sm">Select a mode to start practising</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <button onClick={() => onSelect("practice")} className="group text-left">
            <Card className="h-full transition-all group-hover:border-slate-400 group-hover:shadow-md">
              <CardHeader>
                <div className="flex items-center gap-2 mb-1">
                  <div className="h-9 w-9 rounded-lg bg-slate-900 text-white grid place-items-center"><List className="h-4 w-4" /></div>
                  <CardTitle>Practice Mode</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-1">
                <p>All 40 questions, fully shuffled with shuffled options.</p>
                <p>Instant feedback + explanations after each answer.</p>
                <p>Timer runs in background. Submit when done.</p>
              </CardContent>
            </Card>
          </button>
          <button onClick={() => onSelect("past-papers")} className="group text-left">
            <Card className="h-full transition-all group-hover:border-slate-400 group-hover:shadow-md">
              <CardHeader>
                <div className="flex items-center gap-2 mb-1">
                  <div className="h-9 w-9 rounded-lg bg-slate-900 text-white grid place-items-center"><BookOpen className="h-4 w-4" /></div>
                  <CardTitle>Past Paper Mode</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-1">
                <p>Filter questions by topic or year for targeted practice.</p>
                <p>Questions are tagged and displayed with year/difficulty.</p>
                <p>Weak-topic detection shown in results.</p>
              </CardContent>
            </Card>
          </button>
        </div>
        <div className="rounded-xl border bg-slate-50 p-5">
          <h3 className="text-sm font-semibold mb-2">Topics covered</h3>
          <div className="flex flex-wrap gap-2">
            {topics.map((t) => <Badge key={t} variant="outline">{t}</Badge>)}
          </div>
        </div>
      </main>
    </div>
  );
}

function PastPaperFilter({
  subject,
  onStart,
}: {
  subject: string;
  onStart: (questions: ShuffledQuestion[]) => void;
}) {
  const allQ = DATA[subject] ?? [];
  const topics = useMemo(() => ["All", ...new Set(allQ.map((q) => q.topic))], [allQ]);
  const years = useMemo(() => ["All", ...new Set(allQ.map((q) => String(q.year))).values()].sort((a, b) => a === "All" ? -1 : b === "All" ? 1 : Number(b) - Number(a)), [allQ]);
  const diffs = ["All", "easy", "medium", "hard"];
  const [topic, setTopic] = useState("All");
  const [year, setYear] = useState("All");
  const [diff, setDiff] = useState("All");

  const filtered = useMemo(() => {
    return allQ.filter((q) =>
      (topic === "All" || q.topic === topic) &&
      (year === "All" || String(q.year) === year) &&
      (diff === "All" || q.difficulty === diff)
    );
  }, [allQ, topic, year, diff]);

  const start = () => {
    if (filtered.length === 0) return;
    onStart(filtered.map((q) => ({ ...q, shuffledOptions: shuffle(q.options) })));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-3xl px-6 py-5 flex items-center justify-between">
          <a href={`/ned/${subject}`} className="text-sm text-muted-foreground hover:text-foreground">← Back</a>
          <span className="font-semibold">Past Paper Mode</span>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-10 space-y-6">
        <Card>
          <CardHeader><CardTitle>Filter Questions</CardTitle></CardHeader>
          <CardContent className="space-y-5">
            <div>
              <p className="text-sm font-medium mb-2">Topic</p>
              <div className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <Button key={t} size="sm" variant={topic === t ? "default" : "outline"} onClick={() => setTopic(t)}>{t}</Button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium mb-2">Year</p>
              <div className="flex flex-wrap gap-2">
                {years.map((y) => (
                  <Button key={y} size="sm" variant={year === y ? "default" : "outline"} onClick={() => setYear(y)}>{y}</Button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium mb-2">Difficulty</p>
              <div className="flex flex-wrap gap-2">
                {diffs.map((d) => (
                  <Button key={d} size="sm" variant={diff === d ? "default" : "outline"} onClick={() => setDiff(d)}>{d}</Button>
                ))}
              </div>
            </div>
            <div className="pt-2 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{filtered.length} question{filtered.length !== 1 ? "s" : ""} match your filters</span>
              <Button onClick={start} disabled={filtered.length === 0}>Start Quiz</Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

function QuizEngine({
  questions,
  subject,
  mode,
  onReset,
}: {
  questions: ShuffledQuestion[];
  subject: string;
  mode: Mode;
  onReset: () => void;
}) {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  useEffect(() => {
    if (submitted && timerRef.current) clearInterval(timerRef.current);
  }, [submitted]);

  const q = questions[idx];

  const handleSelect = useCallback((opt: string) => {
    if (revealed[q.id]) return;
    setAnswers((a) => ({ ...a, [q.id]: opt }));
    setRevealed((r) => ({ ...r, [q.id]: true }));
  }, [q.id, revealed]);

  const correct = useMemo(() => questions.filter((q) => answers[q.id] === q.correctAnswer).length, [questions, answers]);
  const wrong = useMemo(() => questions.filter((q) => answers[q.id] && answers[q.id] !== q.correctAnswer).length, [questions, answers]);
  const skipped = questions.length - Object.keys(answers).length;
  const pct = Math.round((correct / questions.length) * 100);

  const weakTopics = useMemo(() => {
    if (!submitted) return [];
    const topicMap: Record<string, { correct: number; total: number }> = {};
    questions.forEach((q) => {
      if (!topicMap[q.topic]) topicMap[q.topic] = { correct: 0, total: 0 };
      topicMap[q.topic].total++;
      if (answers[q.id] === q.correctAnswer) topicMap[q.topic].correct++;
    });
    return Object.entries(topicMap)
      .map(([topic, stats]) => ({ topic, ...stats, pct: Math.round((stats.correct / stats.total) * 100) }))
      .sort((a, b) => a.pct - b.pct);
  }, [submitted, questions, answers]);

  const meta = SUBJECT_META[subject] ?? { name: subject, color: "text-slate-600", gradient: "from-slate-700 to-slate-900" };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <header className="border-b bg-white">
          <div className="mx-auto max-w-3xl px-6 py-5 flex items-center justify-between">
            <span className="font-semibold">{meta.name} — Results</span>
            <Button size="sm" variant="outline" onClick={onReset}><RotateCcw className="h-4 w-4 mr-1" />Try Again</Button>
          </div>
        </header>
        <main className="mx-auto max-w-3xl px-6 py-8 space-y-6">
          <Card>
            <CardContent className="pt-8 text-center">
              <Trophy className="h-14 w-14 mx-auto text-amber-500 mb-4" />
              <div className={`text-6xl font-bold bg-gradient-to-r ${meta.gradient} bg-clip-text text-transparent`}>{correct}/{questions.length}</div>
              <div className="text-muted-foreground mt-1">{pct}% correct · {formatTime(elapsed)} total time</div>
              <div className="mt-4 flex justify-center gap-6 text-sm">
                <span className="text-emerald-600 font-medium">✓ {correct} Correct</span>
                <span className="text-rose-600 font-medium">✗ {wrong} Wrong</span>
                <span className="text-slate-500">— {skipped} Skipped</span>
              </div>
            </CardContent>
          </Card>

          {weakTopics.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  Topic-wise Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {weakTopics.map((t) => (
                    <div key={t.topic}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className={t.pct < 50 ? "font-medium text-rose-600" : ""}>{t.topic}</span>
                        <span className="text-muted-foreground">{t.correct}/{t.total} ({t.pct}%)</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${t.pct >= 70 ? "bg-emerald-500" : t.pct >= 40 ? "bg-amber-400" : "bg-rose-500"}`}
                          style={{ width: `${t.pct}%` }}
                        />
                      </div>
                      {t.pct < 50 && (
                        <p className="text-xs text-rose-600 mt-0.5">⚠ Needs improvement</p>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <div className="space-y-3">
            <h3 className="font-semibold">Full Review</h3>
            {questions.map((q, i) => {
              const userAns = answers[q.id];
              const ok = userAns === q.correctAnswer;
              return (
                <Card key={q.id} className={ok ? "border-emerald-200" : userAns ? "border-rose-200" : "border-slate-200"}>
                  <CardContent className="pt-4 space-y-2">
                    <div className="flex items-start gap-2">
                      {ok ? <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" /> : userAns ? <XCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" /> : <div className="h-5 w-5 rounded-full border-2 border-slate-300 shrink-0 mt-0.5" />}
                      <div className="flex-1">
                        <div className="flex flex-wrap gap-1.5 mb-1">
                          <Badge variant="outline" className="text-xs">{q.topic}</Badge>
                          <DifficultyBadge d={q.difficulty} />
                          <Badge variant="outline" className="text-xs">{q.year}</Badge>
                          <span className="text-xs text-muted-foreground">Q{i + 1}</span>
                        </div>
                        <p className="text-sm font-medium">{q.question}</p>
                        <div className="mt-1 text-xs space-y-0.5">
                          {userAns && userAns !== q.correctAnswer && <p className="text-rose-600">Your answer: {userAns}</p>}
                          {!ok && <p className="text-emerald-600">Correct answer: {q.correctAnswer}</p>}
                          {!userAns && <p className="text-slate-400">Skipped</p>}
                        </div>
                        {q.explanation && (
                          <p className="mt-2 text-xs text-amber-900 bg-amber-50 rounded p-2">{q.explanation}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </main>
      </div>
    );
  }

  const progress = ((idx + 1) / questions.length) * 100;
  const isRevealed = !!revealed[q.id];
  const selected = answers[q.id];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b bg-white sticky top-0 z-10">
        <div className="mx-auto max-w-3xl px-6 py-3 flex items-center justify-between gap-4">
          <Button variant="ghost" size="sm" onClick={onReset}>← Exit</Button>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{formatTime(elapsed)}</span>
            <span>Q {idx + 1}/{questions.length}</span>
          </div>
          <Button size="sm" onClick={() => setSubmitted(true)}>Submit</Button>
        </div>
        <Progress value={progress} className="h-1 rounded-none" />
      </header>

      <main className="mx-auto max-w-3xl px-6 py-8">
        <Card>
          <CardHeader>
            <div className="flex flex-wrap gap-1.5 mb-2">
              <Badge variant="outline">{q.topic}</Badge>
              <DifficultyBadge d={q.difficulty} />
              {mode === "past-papers" && <Badge variant="secondary">{q.year}</Badge>}
            </div>
            <CardTitle className="text-xl leading-relaxed">{q.question}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {q.shuffledOptions.map((opt) => {
              const isCorrect = opt === q.correctAnswer;
              const isPicked = selected === opt;
              let cls = "border-border hover:bg-accent cursor-pointer";
              if (isRevealed) {
                if (isCorrect) cls = "border-emerald-500 bg-emerald-50 cursor-default";
                else if (isPicked) cls = "border-rose-500 bg-rose-50 cursor-default";
                else cls = "border-border opacity-50 cursor-default";
              } else if (isPicked) {
                cls = "border-primary bg-primary/5";
              }
              return (
                <button
                  key={opt}
                  onClick={() => handleSelect(opt)}
                  className={`w-full text-left flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${cls}`}
                  disabled={isRevealed}
                >
                  <span className="flex-1 text-sm">{opt}</span>
                  {isRevealed && isCorrect && <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />}
                  {isRevealed && isPicked && !isCorrect && <XCircle className="h-5 w-5 text-rose-600 shrink-0" />}
                </button>
              );
            })}

            {isRevealed && (
              <div className={`mt-2 rounded-lg p-3 text-sm font-medium ${selected === q.correctAnswer ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}`}>
                {selected === q.correctAnswer ? "✓ Correct!" : `✗ Incorrect — Correct: ${q.correctAnswer}`}
              </div>
            )}

            {isRevealed && q.explanation && (
              <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
                <span className="font-semibold">Explanation: </span>{q.explanation}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="mt-6 flex items-center justify-between">
          <Button variant="outline" onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0}>
            <ChevronLeft className="h-4 w-4 mr-1" />Previous
          </Button>
          <span className="text-xs text-muted-foreground">
            {Object.keys(answers).length}/{questions.length} answered
          </span>
          {idx < questions.length - 1 ? (
            <Button onClick={() => setIdx((i) => i + 1)}>
              Next<ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          ) : (
            <Button onClick={() => setSubmitted(true)}>
              Finish & Submit
            </Button>
          )}
        </div>
      </main>
    </div>
  );
}

export default function NEDQuizPage() {
  const params = useParams<{ subject: string }>();
  const subject = params.subject?.toLowerCase() ?? "";
  const [, navigate] = useLocation();
  const [mode, setMode] = useState<Mode>("select");
  const [questions, setQuestions] = useState<ShuffledQuestion[]>([]);

  if (!DATA[subject]) {
    return (
      <PremiumGate>
        <div className="min-h-screen grid place-items-center">
          <div className="text-center">
            <p className="text-muted-foreground">Subject not found.</p>
            <Button className="mt-4" onClick={() => navigate("/ned")}>← Back to NED</Button>
          </div>
        </div>
      </PremiumGate>
    );
  }

  const handleModeSelect = (m: Mode) => {
    if (m === "practice") {
      setQuestions(prepareQuestions(DATA[subject]));
    }
    setMode(m);
  };

  const handlePastPaperStart = (qs: ShuffledQuestion[]) => {
    setQuestions(qs);
    setMode("practice");
  };

  const handleReset = () => {
    setMode("select");
    setQuestions([]);
  };

  return (
    <PremiumGate>
      {mode === "select" && <ModeSelector subject={subject} onSelect={handleModeSelect} />}
      {mode === "past-papers" && <PastPaperFilter subject={subject} onStart={handlePastPaperStart} />}
      {mode === "practice" && questions.length > 0 && (
        <QuizEngine questions={questions} subject={subject} mode={mode} onReset={handleReset} />
      )}
    </PremiumGate>
  );
}
