import { useParams } from "wouter";
import { PremiumGate } from "@/components/PremiumGate";
import { useMemo, useState } from "react";
import { getFastCategory, type FastQuestion, type FastCategory } from "@/data/fastQuestions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, ChevronLeft, ChevronRight, Trophy, RotateCcw } from "lucide-react";

type AllQ = FastQuestion & { topicName: string; uid: string };

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function CategoryContent({ category }: { category: FastCategory }) {
  const allQuestions: AllQ[] = useMemo(
    () => category.topics.flatMap((t) => t.questions.map((q: any) => ({ ...q, topicName: t.name, uid: `${t.slug}-${q.id}` }))),
    [category],
  );

  const [topicSlug, setTopicSlug] = useState<string>("all");
  const [stage, setStage] = useState<"setup" | "quiz" | "results">("setup");
  const [questions, setQuestions] = useState<AllQ[]>([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const start = () => {
    const pool = topicSlug === "all"
      ? allQuestions
      : allQuestions.filter((q) => q.topicName === category.topics.find((t: any) => t.slug === topicSlug)?.name);
    setQuestions(shuffle(pool));
    setIdx(0);
    setAnswers({});
    setStage("quiz");
  };

  if (stage === "setup") {
    return (
      <main className="mx-auto max-w-3xl px-6 py-10">
        <a href="/fast" className="text-sm text-muted-foreground hover:text-foreground">← All categories</a>
        <h1 className="text-3xl font-bold tracking-tight mt-3">{category.name}</h1>
        <p className="text-muted-foreground mt-1">{category.description}</p>
        <Card className="mt-6">
          <CardHeader><CardTitle>Pick a topic</CardTitle></CardHeader>
          <CardContent className="grid gap-2">
            <button onClick={() => setTopicSlug("all")} className={`text-left rounded-lg border p-3 transition-colors ${topicSlug === "all" ? "border-indigo-500 bg-indigo-50" : "hover:bg-accent"}`}>
              <div className="font-medium">All topics</div>
              <div className="text-xs text-muted-foreground">{allQuestions.length} questions</div>
            </button>
            {category.topics.length > 1 && category.topics.map((t: any) => (
              <button key={t.slug} onClick={() => setTopicSlug(t.slug)} className={`text-left rounded-lg border p-3 transition-colors ${topicSlug === t.slug ? "border-indigo-500 bg-indigo-50" : "hover:bg-accent"}`}>
                <div className="font-medium">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.questions.length} questions</div>
              </button>
            ))}
          </CardContent>
        </Card>
        <div className="mt-6 rounded-lg bg-slate-100 p-4 text-sm text-slate-700">
          <strong>Scoring:</strong> +1 correct · −0.25 wrong · 0 unattempted
        </div>
        <Button onClick={start} className="mt-6 w-full" size="lg">Start Quiz</Button>
      </main>
    );
  }

  if (stage === "results") {
    let correct = 0, wrong = 0, blank = 0;
    questions.forEach((q) => {
      const a = answers[q.uid];
      if (a === undefined) blank++;
      else if (a === q.answer) correct++;
      else wrong++;
    });
    const score = correct - wrong * 0.25;
    const max = questions.length;
    const pct = Math.max(0, Math.round((score / max) * 100));
    return (
      <main className="mx-auto max-w-3xl px-6 py-10">
        <Card>
          <CardContent className="pt-8 text-center">
            <Trophy className="h-14 w-14 mx-auto text-amber-500 mb-3" />
            <h2 className="text-2xl font-bold">Quiz Complete</h2>
            <div className="mt-4 text-5xl font-bold text-indigo-700">{score.toFixed(2)}</div>
            <div className="text-sm text-muted-foreground">out of {max} ({pct}%)</div>
            <div className="mt-5 grid grid-cols-3 gap-2 max-w-sm mx-auto text-sm">
              <div className="rounded-lg bg-emerald-50 p-3"><div className="font-bold text-emerald-700">{correct}</div><div className="text-xs">Correct</div></div>
              <div className="rounded-lg bg-rose-50 p-3"><div className="font-bold text-rose-700">{wrong}</div><div className="text-xs">Wrong</div></div>
              <div className="rounded-lg bg-slate-100 p-3"><div className="font-bold text-slate-700">{blank}</div><div className="text-xs">Blank</div></div>
            </div>
            <div className="mt-6 flex gap-2 justify-center">
              <Button variant="outline" onClick={() => setStage("setup")}><RotateCcw className="h-4 w-4 mr-1" />Retake</Button>
              <Button asChild><a href="/fast">Other categories</a></Button>
            </div>
          </CardContent>
        </Card>
        <div className="mt-6 space-y-2">
          {questions.map((q, i) => {
            const a = answers[q.uid];
            const ok = a === q.answer;
            const skipped = a === undefined;
            return (
              <div key={q.uid} className="rounded-lg border bg-white p-3 flex gap-3 items-start">
                {skipped ? <span className="h-5 w-5 rounded-full border-2 border-slate-300 shrink-0 mt-0.5" /> : ok ? <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" /> : <XCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />}
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-muted-foreground">Q{i + 1} · {q.topicName}</div>
                  <div className="text-sm">{q.question}</div>
                  <div className="text-xs mt-1 text-muted-foreground">
                    Correct: <span className="font-semibold text-emerald-700">{String.fromCharCode(65 + q.answer)}. {q.options[q.answer]}</span>
                    {!skipped && !ok && <> · Your answer: <span className="text-rose-700">{String.fromCharCode(65 + a)}</span></>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    );
  }

  const q = questions[idx];
  const selected = answers[q.uid];

  return (
    <main className="mx-auto max-w-3xl px-6 py-8">
      <div className="flex items-center justify-between mb-3">
        <button onClick={() => setStage("setup")} className="text-sm text-muted-foreground hover:text-foreground">← Exit</button>
        <div className="text-sm text-muted-foreground">{idx + 1} / {questions.length}</div>
      </div>
      <Progress value={((idx + 1) / questions.length) * 100} className="mb-5" />
      <Card>
        <CardHeader>
          <Badge variant="outline" className="self-start">{q.topicName}</Badge>
          <CardTitle className="text-lg leading-relaxed mt-2">{q.question}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2">
          {q.options.map((opt: string, i: number) => {
            const picked = selected === i;
            return (
              <button
                key={i}
                onClick={() => setAnswers((a) => { const next = { ...a }; if (next[q.uid] === i) delete next[q.uid]; else next[q.uid] = i; return next; })}
                className={`text-left flex items-start gap-3 rounded-lg border-2 p-3 transition-colors ${picked ? "border-indigo-500 bg-indigo-50" : "border-border hover:bg-accent"}`}
              >
                <span className="font-semibold">{String.fromCharCode(65 + i)}.</span>
                <span className="flex-1">{opt}</span>
              </button>
            );
          })}
          <div className="text-xs text-muted-foreground mt-1">Tap an option again to clear (counts as unattempted, 0 marks).</div>
        </CardContent>
      </Card>
      <div className="mt-5 flex items-center justify-between gap-3">
        <Button variant="outline" onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0}>
          <ChevronLeft className="h-4 w-4" /> Previous
        </Button>
        {idx < questions.length - 1 ? (
          <Button onClick={() => setIdx((i) => i + 1)}>Next <ChevronRight className="h-4 w-4" /></Button>
        ) : (
          <Button onClick={() => setStage("results")}>Finish</Button>
        )}
      </div>
    </main>
  );
}

export default function FastCategoryPage() {
  const params = useParams<{ category: string }>();
  const cat = getFastCategory(params.category);
  if (!cat) {
    return (
      <div className="min-h-screen grid place-items-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Category not found</h1>
          <a href="/fast" className="text-indigo-600 underline mt-3 inline-block">Back to FAST prep</a>
        </div>
      </div>
    );
  }
  return (
    <PremiumGate>
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <header className="border-b bg-white">
          <div className="mx-auto max-w-5xl px-6 py-5 flex items-center justify-between">
            <a href="/fast" className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-indigo-600 to-blue-700 text-white grid place-items-center font-bold">F</div>
              <div>
                <div className="font-bold tracking-tight">FAST Entry Test Prep</div>
                <div className="text-xs text-muted-foreground">National University of Computer & Emerging Sciences</div>
              </div>
            </a>
            <a href="/" className="text-sm text-muted-foreground hover:text-foreground">← Main site</a>
          </div>
        </header>
        <CategoryContent category={cat} />
      </div>
    </PremiumGate>
  );
}
