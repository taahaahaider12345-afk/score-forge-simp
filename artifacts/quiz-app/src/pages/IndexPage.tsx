import { useEffect, useMemo, useState } from "react";
import { useClerk } from "@clerk/react";
import { useLocation } from "wouter";
import questionsData from "@/data/questions.json";
import { MathText } from "@/components/MathText";
import { PremiumGate } from "@/components/PremiumGate";
import { ScoreForgeHeader } from "@/components/ScoreForgeHeader";
import { useAuth } from "@/hooks/useAuth";
import { useApiFetch } from "@/hooks/useApiFetch";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2, XCircle, BookOpen, Calculator, Atom, Languages,
  Trophy, RotateCcw, ChevronLeft, ChevronRight, Lightbulb, Loader2,
  GraduationCap, Zap, FileText,
} from "lucide-react";
import nedLogo from "/ned-logo.jpg";

type Question = {
  id: number;
  subject: string;
  topic: string;
  question: string;
  options: Record<string, string>;
  answer: string;
};

const ALL: Question[] = questionsData as Question[];
type Subject = "Mathematics" | "Physics" | "English";

const SUBJECT_META: Record<Subject, { icon: typeof Calculator; gradient: string }> = {
  Mathematics: { icon: Calculator, gradient: "from-blue-500 to-cyan-500" },
  Physics: { icon: Atom, gradient: "from-violet-500 to-fuchsia-500" },
  English: { icon: Languages, gradient: "from-emerald-500 to-teal-500" },
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const SECTIONS = [
  {
    href: "/fast",
    icon: GraduationCap,
    logo: null as string | null,
    label: "FAST Entry Test",
    sub: "FAST-NUCES",
    gradient: "from-indigo-500 to-blue-600",
    border: "hover:border-indigo-500/60",
  },
  {
    href: "/ned",
    icon: GraduationCap,
    logo: nedLogo as string | null,
    label: "NED Entry Test",
    sub: "NED-UET Karachi",
    gradient: "from-rose-500 to-orange-500",
    border: "hover:border-rose-500/60",
  },
  {
    href: "/tricks",
    icon: Zap,
    logo: null as string | null,
    label: "Math Short Tricks",
    sub: "Solve faster",
    gradient: "from-amber-500 to-orange-500",
    border: "hover:border-amber-500/60",
  },
  {
    href: "/formulas",
    icon: FileText,
    logo: null as string | null,
    label: "Formula Sheets",
    sub: "Quick revision",
    gradient: "from-sky-500 to-indigo-500",
    border: "hover:border-sky-500/60",
  },
];

function QuizApp() {
  const apiFetch = useApiFetch();
  const [stage, setStage] = useState<"home" | "quiz" | "results">("home");
  const [subject, setSubject] = useState<Subject | "All">("Mathematics");
  const [count, setCount] = useState(20);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [rationales, setRationales] = useState<Record<number, string>>({});
  const [rationaleLoading, setRationaleLoading] = useState<Record<number, boolean>>({});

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
      const res = await apiFetch("/api/rationale", {
        method: "POST",
        body: JSON.stringify({ subject: qq.subject, topic: qq.topic, question: qq.question, options: qq.options, answer: qq.answer }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json() as { rationale: string };
      setRationales((prev) => {
        const next = { ...prev, [qq.id]: data.rationale };
        try { localStorage.setItem("qbank-rationales", JSON.stringify(next)); } catch {}
        return next;
      });
    } catch {
      setRationales((prev) => ({ ...prev, [qq.id]: "Could not load explanation." }));
    } finally {
      setRationaleLoading((s) => ({ ...s, [qq.id]: false }));
    }
  };

  const start = () => {
    const pool = subject === "All" ? ALL : ALL.filter((q) => q.subject === subject);
    setQuestions(shuffle(pool).slice(0, Math.min(count, pool.length)));
    setIdx(0); setAnswers({}); setRevealed({}); setStage("quiz");
  };

  const reset = () => { setStage("home"); setQuestions([]); setIdx(0); setAnswers({}); setRevealed({}); };

  if (stage === "home") {
    return (
      <div className="sf-star-bg min-h-screen">
        <ScoreForgeHeader />
        <main className="mx-auto max-w-5xl px-6 py-10">
          {/* Hero */}
          <div className="text-center mb-12">
            <div className="flex justify-center gap-3 mb-6 flex-wrap">
              {["Critical Thinking", "Problem Solving", "Quantitative Reasoning"].map((p) => (
                <span key={p} className="sf-pillar-badge">{p}</span>
              ))}
            </div>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight sf-gold-gradient leading-tight">
              Aptitude Test Prep
            </h1>
            <p className="mt-4 text-sm text-[oklch(0.55_0.030_258)] max-w-xl mx-auto leading-relaxed tracking-wide">
              IBA · NED · FAST · SAT-style MCQs across Mathematics, Physics, and English with instant feedback and AI-powered explanations.
            </p>
          </div>

          {/* Section links */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
            {SECTIONS.map((s) => {
              const Icon = s.icon;
              return (
                <a key={s.href} href={s.href} className={`sf-card group flex flex-col items-start gap-2 p-4 ${s.border}`}>
                  {s.logo ? (
                    <img src={s.logo} alt="NED Logo" className="h-9 w-9 rounded-lg object-cover" />
                  ) : (
                    <div className={`inline-flex p-2 rounded-lg bg-gradient-to-br ${s.gradient} text-white`}>
                      <Icon className="h-4 w-4" />
                    </div>
                  )}
                  <div>
                    <div className="text-xs font-bold text-[oklch(0.92_0.008_255)] tracking-wide">{s.label}</div>
                    <div className="text-[10px] text-[oklch(0.55_0.030_258)] mt-0.5 tracking-wide">{s.sub}</div>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
            <span className="text-[10px] text-[#D4AF37]/50 tracking-[0.2em] uppercase">Practice Quiz</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
          </div>

          {/* Subject selector */}
          <div className="sf-card p-6 mb-4">
            <p className="text-xs text-[#D4AF37]/60 uppercase tracking-[0.15em] font-semibold mb-4">Select Subject</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {(["Mathematics", "Physics", "English"] as Subject[]).map((s) => {
                const meta = SUBJECT_META[s];
                const Icon = meta.icon;
                const active = subject === s;
                return (
                  <button
                    key={s}
                    onClick={() => setSubject(s)}
                    className={`relative overflow-hidden rounded-xl border-2 p-4 text-left transition-all ${
                      active ? "border-[#D4AF37] bg-[#D4AF37]/08" : "border-[oklch(0.22_0.022_258)] hover:border-[#D4AF37]/50"
                    }`}
                  >
                    <div className={`inline-flex p-1.5 rounded-lg bg-gradient-to-br ${meta.gradient} text-white mb-2`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="text-sm font-semibold text-[oklch(0.92_0.008_255)]">{s}</div>
                  </button>
                );
              })}
              <button
                onClick={() => setSubject("All")}
                className={`relative overflow-hidden rounded-xl border-2 p-4 text-left transition-all ${
                  subject === "All" ? "border-[#D4AF37] bg-[#D4AF37]/08" : "border-[oklch(0.22_0.022_258)] hover:border-[#D4AF37]/50"
                }`}
              >
                <div className="inline-flex p-1.5 rounded-lg bg-gradient-to-br from-slate-600 to-slate-800 text-white mb-2">
                  <BookOpen className="h-4 w-4" />
                </div>
                <div className="text-sm font-semibold text-[oklch(0.92_0.008_255)]">Mixed</div>
              </button>
            </div>
          </div>

          {/* Count selector */}
          <div className="sf-card p-6 mb-6">
            <p className="text-xs text-[#D4AF37]/60 uppercase tracking-[0.15em] font-semibold mb-4">Number of Questions</p>
            <div className="flex flex-wrap gap-2">
              {[10, 20, 30, 50, 100].map((n) => (
                <button
                  key={n}
                  onClick={() => setCount(n)}
                  className={`rounded-lg border px-4 py-2 text-sm font-medium transition-all ${
                    count === n
                      ? "border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]"
                      : "border-[oklch(0.22_0.022_258)] text-[oklch(0.55_0.030_258)] hover:border-[#D4AF37]/40 hover:text-[#D4AF37]/70"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <button onClick={start} className="sf-btn-gold rounded-xl px-12 py-3 text-sm tracking-widest uppercase">
              Start Quiz
            </button>
          </div>
        </main>
      </div>
    );
  }

  if (stage === "results") {
    const total = questions.length;
    const correct = questions.filter((q) => answers[q.id] === q.answer).length;
    const pct = Math.round((correct / total) * 100);
    return (
      <div className="sf-star-bg min-h-screen">
        <ScoreForgeHeader />
        <div className="mx-auto max-w-3xl px-6 py-12">
          <div className="sf-card p-8 text-center mb-6">
            <Trophy className="h-14 w-14 mx-auto text-[#D4AF37] mb-4" />
            <div className="sf-gold-gradient text-6xl font-black">{correct}/{total}</div>
            <div className="text-[oklch(0.55_0.030_258)] mt-2 text-sm">{pct}% correct</div>
            <div className="mt-6 flex gap-3 justify-center">
              <button onClick={reset} className="flex items-center gap-2 rounded-lg border border-[#D4AF37]/30 px-4 py-2 text-sm text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors">
                <RotateCcw className="h-3.5 w-3.5" />New Quiz
              </button>
              <button onClick={() => { setStage("quiz"); setIdx(0); }} className="sf-btn-gold rounded-lg px-5 py-2 text-sm">
                Review Answers
              </button>
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#D4AF37]/70 uppercase tracking-widest mb-3">Breakdown</h3>
            {questions.map((q, i) => {
              const ok = answers[q.id] === q.answer;
              return (
                <div key={q.id} className={`sf-card p-3 flex items-start gap-3 !border-l-2 ${ok ? "!border-l-emerald-500/60" : "!border-l-rose-500/60"}`}>
                  {ok
                    ? <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    : <XCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />}
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] text-[oklch(0.55_0.030_258)] mb-0.5">Q{i + 1} · {q.topic}</div>
                    <div className="text-xs truncate text-[oklch(0.92_0.008_255)]"><MathText text={q.question} /></div>
                  </div>
                  <span className={`text-xs font-mono shrink-0 ${ok ? "text-emerald-400" : "text-rose-400"}`}>
                    {answers[q.id] || "—"}/{q.answer}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const q = questions[idx];
  const selected = answers[q.id];
  const isRevealed = revealed[q.id];

  return (
    <div className="sf-star-bg min-h-screen">
      <ScoreForgeHeader />
      <div className="mx-auto max-w-3xl px-6 py-8">
        {/* Progress */}
        <div className="flex items-center justify-between mb-2 text-xs text-[oklch(0.55_0.030_258)]">
          <button onClick={reset} className="hover:text-[#D4AF37] transition-colors">← Exit</button>
          <span>Question {idx + 1} of {questions.length}</span>
        </div>
        <Progress value={((idx + 1) / questions.length) * 100} className="mb-6 h-1 bg-[oklch(0.22_0.022_258)] [&>div]:bg-[#D4AF37]" />

        {/* Question card */}
        <div className="sf-card p-6 mb-4">
          <div className="flex flex-wrap gap-2 mb-3">
            <Badge variant="outline" className="border-[oklch(0.22_0.022_258)] text-[oklch(0.55_0.030_258)] text-[10px]">{q.subject}</Badge>
            <Badge variant="outline" className="border-[oklch(0.22_0.022_258)] text-[oklch(0.55_0.030_258)] text-[10px]">{q.topic}</Badge>
          </div>
          <h2 className="text-base font-semibold text-[oklch(0.92_0.008_255)] leading-relaxed">
            <MathText text={q.question} />
          </h2>

          <RadioGroup
            value={selected || ""}
            onValueChange={(v) => { if (isRevealed) return; setAnswers((a) => ({ ...a, [q.id]: v })); }}
            className="mt-5 gap-2"
          >
            {(["A", "B", "C", "D"] as const).map((opt) => {
              const isCorrect = opt === q.answer;
              const isPicked = selected === opt;
              let cls = "border-[oklch(0.22_0.022_258)] hover:border-[#D4AF37]/40 cursor-pointer";
              if (isRevealed) {
                if (isCorrect) cls = "border-emerald-500/70 bg-emerald-500/08 cursor-default";
                else if (isPicked) cls = "border-rose-500/70 bg-rose-500/08 cursor-default";
                else cls = "border-[oklch(0.18_0.022_258)] opacity-40 cursor-default";
              } else if (isPicked) {
                cls = "border-[#D4AF37] bg-[#D4AF37]/08";
              }
              return (
                <Label
                  key={opt}
                  htmlFor={`opt-${q.id}-${opt}`}
                  className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-all ${cls}`}
                >
                  <RadioGroupItem id={`opt-${q.id}-${opt}`} value={opt} className="mt-0.5" disabled={isRevealed} />
                  <span className="text-[#D4AF37]/60 font-bold mr-1 text-sm">{opt}.</span>
                  <span className="flex-1 font-normal text-sm text-[oklch(0.92_0.008_255)]">
                    <MathText text={q.options[opt] || ""} />
                  </span>
                  {isRevealed && isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />}
                  {isRevealed && isPicked && !isCorrect && <XCircle className="h-4 w-4 text-rose-400 shrink-0" />}
                </Label>
              );
            })}
          </RadioGroup>

          {isRevealed && (
            <div className={`mt-4 rounded-lg p-3 text-sm font-medium ${selected === q.answer ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"}`}>
              {selected === q.answer ? "✓ Correct!" : `Correct answer: ${q.answer}`}
            </div>
          )}

          {isRevealed && (
            <div className="mt-3 rounded-lg border border-[#D4AF37]/20 bg-[#D4AF37]/05 p-4">
              <div className="flex items-center gap-2 mb-2 text-[#D4AF37] text-xs font-semibold tracking-widest uppercase">
                <Lightbulb className="h-3.5 w-3.5" />Explanation
              </div>
              {rationaleLoading[q.id] && !rationales[q.id] ? (
                <div className="flex items-center gap-2 text-sm text-[oklch(0.55_0.030_258)]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />Generating…
                </div>
              ) : rationales[q.id] ? (
                <div className="text-sm leading-relaxed text-[oklch(0.75_0.020_258)]">
                  <MathText text={rationales[q.id]} />
                </div>
              ) : (
                <div className="text-sm text-[oklch(0.55_0.030_258)]">Preparing…</div>
              )}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            disabled={idx === 0}
            className="flex items-center gap-1.5 rounded-lg border border-[oklch(0.22_0.022_258)] px-4 py-2 text-sm text-[oklch(0.55_0.030_258)] hover:border-[#D4AF37]/40 hover:text-[#D4AF37]/70 disabled:opacity-30 transition-all"
          >
            <ChevronLeft className="h-4 w-4" />Previous
          </button>
          {!isRevealed ? (
            <button
              onClick={() => { setRevealed((r) => ({ ...r, [q.id]: true })); ensureRationale(q); }}
              disabled={!selected}
              className="sf-btn-gold rounded-lg px-6 py-2 text-sm disabled:opacity-40"
            >
              Check Answer
            </button>
          ) : idx < questions.length - 1 ? (
            <button onClick={() => setIdx((i) => i + 1)} className="sf-btn-gold rounded-lg px-6 py-2 text-sm">
              Next <ChevronRight className="h-4 w-4 inline ml-1" />
            </button>
          ) : (
            <button onClick={() => setStage("results")} className="sf-btn-gold rounded-lg px-6 py-2 text-sm">
              Finish
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function IndexPage() {
  return (
    <PremiumGate>
      <QuizApp />
    </PremiumGate>
  );
}
