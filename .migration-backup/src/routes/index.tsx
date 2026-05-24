import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getRationale } from "@/lib/rationale.functions";
import questionsData from "@/data/questions.json";
import { MathText } from "@/components/MathText";
import { PremiumGate } from "@/components/PremiumGate";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, BookOpen, Calculator, Atom, Languages, Trophy, RotateCcw, ChevronLeft, ChevronRight, Lightbulb, Loader2 } from "lucide-react";

type Question = {
  id: number;
  subject: string;
  topic: string;
  question: string;
  options: Record<string, string>;
  answer: string;
};

const ALL: Question[] = questionsData as Question[];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aptitude Test Quiz — 900 MCQs" },
      { name: "description", content: "Premium aptitude test prep: Mathematics, Physics, English. 900 MCQs with instant feedback." },
    ],
  }),
  component: IndexPage,
});

function IndexPage() {
  return (
    <PremiumGate>
      <QuizApp />
    </PremiumGate>
  );
}

function MemberBar() {
  const { user, profile, isAdmin, signOut } = useAuth();
  if (!user) return null;
  return (
    <div className="flex items-center justify-between gap-2 mb-4 text-xs">
      <div className="text-muted-foreground truncate">
        Signed in as <span className="font-medium text-foreground">{profile?.full_name || user.email}</span>
      </div>
      <div className="flex gap-2">
        {isAdmin && (
          <Link to="/admin" className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1 font-medium text-rose-700 hover:bg-rose-100">
            Admin
          </Link>
        )}
        <button onClick={() => signOut()} className="rounded-full border border-slate-200 bg-white px-3 py-1 font-medium text-slate-700 hover:bg-slate-100">
          Logout
        </button>
      </div>
    </div>
  );
}

type Subject = "Mathematics" | "Physics" | "English";

const SUBJECT_META: Record<Subject, { icon: typeof Calculator; color: string; gradient: string }> = {
  Mathematics: { icon: Calculator, color: "text-blue-600", gradient: "from-blue-500 to-cyan-500" },
  Physics: { icon: Atom, color: "text-violet-600", gradient: "from-violet-500 to-fuchsia-500" },
  English: { icon: Languages, color: "text-emerald-600", gradient: "from-emerald-500 to-teal-500" },
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function QuizApp() {
  const [stage, setStage] = useState<"home" | "quiz" | "results">("home");
  const [subject, setSubject] = useState<Subject | "All">("Mathematics");
  const [count, setCount] = useState(20);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [rationales, setRationales] = useState<Record<number, string>>({});
  const [rationaleLoading, setRationaleLoading] = useState<Record<number, boolean>>({});
  const fetchRationaleFn = useServerFn(getRationale);

  // Load cached rationales from localStorage once
  useEffect(() => {
    try {
      const raw = localStorage.getItem("qbank-rationales");
      if (raw) setRationales(JSON.parse(raw));
    } catch {}
  }, []);

  const ensureRationale = async (qq: Question) => {
    if (rationales[qq.id] || rationaleLoading[qq.id]) return;
    setRationaleLoading((s) => ({ ...s, [qq.id]: true }));
    try {
      const { rationale } = await fetchRationaleFn({
        data: {
          subject: qq.subject,
          topic: qq.topic,
          question: qq.question,
          options: qq.options,
          answer: qq.answer,
        },
      });
      setRationales((prev) => {
        const next = { ...prev, [qq.id]: rationale };
        try {
          localStorage.setItem("qbank-rationales", JSON.stringify(next));
        } catch {}
        return next;
      });
    } catch (e) {
      setRationales((prev) => ({
        ...prev,
        [qq.id]: "Could not load explanation. Please try again.",
      }));
    } finally {
      setRationaleLoading((s) => ({ ...s, [qq.id]: false }));
    }
  };

  const subjectCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    ALL.forEach((q) => (counts[q.subject] = (counts[q.subject] || 0) + 1));
    return counts;
  }, []);

  const start = () => {
    const pool = subject === "All" ? ALL : ALL.filter((q) => q.subject === subject);
    const picked = shuffle(pool).slice(0, Math.min(count, pool.length));
    setQuestions(picked);
    setIdx(0);
    setAnswers({});
    setRevealed({});
    setStage("quiz");
  };

  const reset = () => {
    setStage("home");
    setQuestions([]);
    setIdx(0);
    setAnswers({});
    setRevealed({});
  };

  if (stage === "home") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <MemberBar />
          <div className="flex justify-end gap-2 mb-4">
            <Link
              to="/tricks"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 hover:bg-amber-100 transition-colors"
            >
              Math Short Tricks →
            </Link>
            <Link
              to="/fast"
              className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 hover:bg-indigo-100 transition-colors"
            >
              FAST Entry Test Prep →
            </Link>
            <Link
              to="/formulas"
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700 hover:bg-sky-100 transition-colors"
            >
              Formula Sheets →
            </Link>
          </div>
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">900 MCQs · Exam Standard</Badge>
            <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
              Aptitude Test Prep
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Practice IBA / NUST / SAT-style questions across Mathematics, Physics, and English with instant feedback and explanations.
            </p>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Choose a subject</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {(["Mathematics", "Physics", "English"] as Subject[]).map((s) => {
                  const meta = SUBJECT_META[s];
                  const Icon = meta.icon;
                  const active = subject === s;
                  return (
                    <button
                      key={s}
                      onClick={() => setSubject(s)}
                      className={`group relative overflow-hidden rounded-xl border-2 p-5 text-left transition-all hover:shadow-md ${
                        active ? "border-primary bg-primary/5" : "border-border bg-card"
                      }`}
                    >
                      <div className={`inline-flex p-2 rounded-lg bg-gradient-to-br ${meta.gradient} text-white mb-3`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="font-semibold">{s}</div>
                      <div className="text-xs text-muted-foreground mt-1">{subjectCounts[s] || 0} questions</div>
                    </button>
                  );
                })}
                <button
                  onClick={() => setSubject("All")}
                  className={`group relative overflow-hidden rounded-xl border-2 p-5 text-left transition-all hover:shadow-md ${
                    subject === "All" ? "border-primary bg-primary/5" : "border-border bg-card"
                  }`}
                >
                  <div className="inline-flex p-2 rounded-lg bg-gradient-to-br from-slate-700 to-slate-900 text-white mb-3">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div className="font-semibold">Mixed</div>
                  <div className="text-xs text-muted-foreground mt-1">{ALL.length} questions</div>
                </button>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Number of questions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {[10, 20, 30, 50, 100].map((n) => (
                  <Button
                    key={n}
                    variant={count === n ? "default" : "outline"}
                    onClick={() => setCount(n)}
                  >
                    {n}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center">
            <Button size="lg" onClick={start} className="px-12">
              Start Quiz
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === "results") {
    const total = questions.length;
    const correct = questions.filter((q) => answers[q.id] === q.answer).length;
    const pct = Math.round((correct / total) * 100);
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <div className="mx-auto max-w-3xl px-6 py-12">
          <Card className="mb-6">
            <CardContent className="pt-8 text-center">
              <Trophy className="h-16 w-16 mx-auto text-amber-500 mb-4" />
              <h2 className="text-3xl font-bold">Quiz Complete</h2>
              <div className="mt-6 text-6xl font-bold bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                {correct}/{total}
              </div>
              <div className="text-lg text-muted-foreground mt-2">{pct}% correct</div>
              <div className="mt-6 flex gap-3 justify-center">
                <Button onClick={reset} variant="outline"><RotateCcw className="h-4 w-4" /> New Quiz</Button>
                <Button onClick={() => { setStage("quiz"); setIdx(0); }}>Review Answers</Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Breakdown</h3>
            {questions.map((q, i) => {
              const ok = answers[q.id] === q.answer;
              return (
                <div key={q.id} className="flex items-start gap-3 p-3 rounded-lg border bg-card">
                  {ok ? <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" /> : <XCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />}
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-muted-foreground">Q{i + 1} · {q.topic}</div>
                    <div className="text-sm truncate"><MathText text={q.question} /></div>
                  </div>
                  <Badge variant={ok ? "default" : "destructive"}>{answers[q.id] || "—"} / {q.answer}</Badge>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // quiz stage
  const q = questions[idx];
  const selected = answers[q.id];
  const isRevealed = revealed[q.id];
  const meta = SUBJECT_META[q.subject as Subject] ?? SUBJECT_META.Mathematics;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="mx-auto max-w-3xl px-6 py-10">
        <div className="flex items-center justify-between mb-4">
          <Button variant="ghost" size="sm" onClick={reset}>← Exit</Button>
          <div className="text-sm text-muted-foreground">Question {idx + 1} of {questions.length}</div>
        </div>
        <Progress value={((idx + 1) / questions.length) * 100} className="mb-6" />

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Badge className={`bg-gradient-to-br ${meta.gradient} text-white border-0`}>{q.subject}</Badge>
              <Badge variant="outline">{q.topic}</Badge>
            </div>
            <CardTitle className="text-xl leading-relaxed mt-3">
              <MathText text={q.question} />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={selected || ""}
              onValueChange={(v) => {
                if (isRevealed) return;
                setAnswers((a) => ({ ...a, [q.id]: v }));
              }}
              className="gap-2"
            >
              {(["A", "B", "C", "D"] as const).map((opt) => {
                const isCorrect = opt === q.answer;
                const isPicked = selected === opt;
                let cls = "border-border hover:bg-accent";
                if (isRevealed) {
                  if (isCorrect) cls = "border-emerald-500 bg-emerald-50";
                  else if (isPicked) cls = "border-rose-500 bg-rose-50";
                  else cls = "border-border opacity-60";
                } else if (isPicked) {
                  cls = "border-primary bg-primary/5";
                }
                return (
                  <Label
                    key={opt}
                    htmlFor={`opt-${q.id}-${opt}`}
                    className={`flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${cls}`}
                  >
                    <RadioGroupItem id={`opt-${q.id}-${opt}`} value={opt} className="mt-1" disabled={isRevealed} />
                    <span className="font-semibold mr-1">{opt}.</span>
                    <span className="flex-1 font-normal"><MathText text={q.options[opt] || ""} /></span>
                    {isRevealed && isCorrect && <CheckCircle2 className="h-5 w-5 text-emerald-600" />}
                    {isRevealed && isPicked && !isCorrect && <XCircle className="h-5 w-5 text-rose-600" />}
                  </Label>
                );
              })}
            </RadioGroup>

            {isRevealed && (
              <div className={`mt-4 p-3 rounded-lg text-sm ${selected === q.answer ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}`}>
                {selected === q.answer ? "Correct!" : `Correct answer: ${q.answer}`}
              </div>
            )}

            {isRevealed && (
              <div className="mt-3 p-4 rounded-lg border border-amber-200 bg-amber-50/60">
                <div className="flex items-center gap-2 mb-2 text-amber-900 font-semibold text-sm">
                  <Lightbulb className="h-4 w-4" />
                  Explanation
                </div>
                {rationaleLoading[q.id] && !rationales[q.id] ? (
                  <div className="flex items-center gap-2 text-sm text-amber-900/70">
                    <Loader2 className="h-4 w-4 animate-spin" /> Generating explanation…
                  </div>
                ) : rationales[q.id] ? (
                  <div className="text-sm leading-relaxed text-amber-950">
                    <MathText text={rationales[q.id]} />
                  </div>
                ) : (
                  <div className="text-sm text-amber-900/70">Preparing…</div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="mt-6 flex items-center justify-between gap-3">
          <Button variant="outline" onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0}>
            <ChevronLeft className="h-4 w-4" /> Previous
          </Button>
          {!isRevealed ? (
            <Button
              onClick={() => {
                setRevealed((r) => ({ ...r, [q.id]: true }));
                ensureRationale(q);
              }}
              disabled={!selected}
            >
              Check Answer
            </Button>
          ) : idx < questions.length - 1 ? (
            <Button onClick={() => setIdx((i) => i + 1)}>
              Next <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={() => setStage("results")}>Finish</Button>
          )}
        </div>
      </div>
    </div>
  );
}
