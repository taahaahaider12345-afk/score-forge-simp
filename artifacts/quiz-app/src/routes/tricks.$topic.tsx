import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PremiumGate } from "@/components/PremiumGate";
import { useState } from "react";
import { trickTopicsBySlug } from "@/data/mathTricks";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";

export const Route = createFileRoute("/tricks/$topic")({
  component: () => (<PremiumGate><TopicPage /></PremiumGate>),
  notFoundComponent: () => (
    <main className="mx-auto max-w-3xl px-6 py-12 text-center">
      <h1 className="text-2xl font-bold">Topic not found</h1>
      <Link to="/tricks" className="text-amber-600 hover:underline text-sm">← Back to topics</Link>
    </main>
  ),
});

function TopicPage() {
  const { topic: slug } = Route.useParams();
  const topic = trickTopicsBySlug[slug];
  if (!topic) throw notFound();

  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = topic.quiz.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0);

  const reset = () => { setAnswers({}); setSubmitted(false); };

  return (
    <main className="mx-auto max-w-3xl px-6 py-8">
      <div className="mb-6">
        <Link to="/tricks" className="text-xs text-muted-foreground hover:text-foreground">← All topics</Link>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-2">{topic.name}</h1>
        <p className="text-sm text-muted-foreground mt-1">{topic.blurb}</p>
      </div>

      <Card className="mb-6">
        <CardHeader className="pb-2"><CardTitle className="text-lg">Short tricks</CardTitle></CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {topic.tricks.map((t, i) => (
              <AccordionItem key={i} value={`t-${i}`}>
                <AccordionTrigger className="text-left">
                  <span className="font-medium">{i + 1}. {t.title}</span>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm leading-relaxed">{t.explanation}</p>
                  <div className="mt-2 rounded-md bg-slate-50 border px-3 py-2 text-sm">
                    <span className="font-semibold text-slate-700">Example: </span>{t.example}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2 flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Quick quiz · {topic.quiz.length} MCQs</CardTitle>
          {submitted && (
            <Badge className="bg-amber-100 text-amber-900 border-amber-200">{score}/{topic.quiz.length}</Badge>
          )}
        </CardHeader>
        <CardContent className="space-y-5">
          {topic.quiz.map((q, i) => {
            const picked = answers[i];
            return (
              <div key={i} className="border rounded-lg p-3">
                <div className="text-sm font-medium mb-2">Q{i + 1}. {q.q}</div>
                <div className="grid sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oi) => {
                    const isPicked = picked === oi;
                    const isCorrect = oi === q.answer;
                    let cls = "border-border hover:bg-accent";
                    if (submitted) {
                      if (isCorrect) cls = "border-emerald-500 bg-emerald-50";
                      else if (isPicked) cls = "border-rose-500 bg-rose-50";
                      else cls = "border-border opacity-70";
                    } else if (isPicked) cls = "border-amber-500 bg-amber-50";
                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((a) => ({ ...a, [i]: oi }))}
                        className={`text-left text-sm rounded-md border px-3 py-2 transition-colors flex items-start gap-2 ${cls}`}
                      >
                        <span className="font-semibold">{String.fromCharCode(65 + oi)}.</span>
                        <span className="flex-1">{opt}</span>
                        {submitted && isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />}
                        {submitted && isPicked && !isCorrect && <XCircle className="h-4 w-4 text-rose-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <div className="mt-2 text-xs text-slate-700 bg-slate-50 border rounded-md px-3 py-2">
                    <span className="font-semibold">Solution: </span>{q.solution}
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex gap-2 pt-2">
            {!submitted ? (
              <Button
                onClick={() => setSubmitted(true)}
                disabled={Object.keys(answers).length < topic.quiz.length}
                className="bg-amber-600 hover:bg-amber-700"
              >
                Submit
              </Button>
            ) : (
              <Button onClick={reset} variant="outline">
                <RotateCcw className="h-4 w-4" /> Retry
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </main>
  );
}