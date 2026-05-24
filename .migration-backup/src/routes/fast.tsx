import { createFileRoute, Link, Outlet, useMatches } from "@tanstack/react-router";
import { PremiumGate } from "@/components/PremiumGate";
import { fastCategories } from "@/data/fastQuestions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/fast")({
  head: () => ({
    meta: [
      { title: "FAST Entry Test Prep — Quizzes" },
      { name: "description", content: "Lightweight FAST University entry test preparation: Basic Maths, Advanced Maths, IQ & Analytical Reasoning." },
    ],
  }),
  component: () => (<PremiumGate><FastLayout /></PremiumGate>),
});

function FastLayout() {
  const matches = useMatches();
  const isChild = matches.some((m) => m.routeId !== "/fast" && m.routeId.startsWith("/fast"));

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-5xl px-6 py-5 flex items-center justify-between">
          <Link to="/fast" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-indigo-600 to-blue-700 text-white grid place-items-center font-bold">
              F
            </div>
            <div>
              <div className="font-bold tracking-tight">FAST Entry Test Prep</div>
              <div className="text-xs text-muted-foreground">National University of Computer & Emerging Sciences</div>
            </div>
          </Link>
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">← Main site</Link>
        </div>
      </header>
      {isChild ? <Outlet /> : <FastHome />}
    </div>
  );
}

function FastHome() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <div className="rounded-2xl bg-gradient-to-br from-indigo-600 via-blue-700 to-slate-900 text-white p-8 mb-8 shadow-md">
        <div className="flex items-center gap-3 mb-3">
          <GraduationCap className="h-6 w-6" />
          <Badge variant="secondary" className="bg-white/15 text-white border-0">FAST-NUCES</Badge>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">FAST University Entry Test Preparation</h1>
        <p className="mt-2 text-white/80 max-w-2xl">
          Practice quizzes built around past FAST entry test patterns. +1 for correct, −0.25 for wrong, 0 for unattempted.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {fastCategories.map((cat) => (
          <Link
            key={cat.slug}
            to="/fast/$category"
            params={{ category: cat.slug }}
            className="group"
          >
            <Card className="h-full transition-all group-hover:border-indigo-500 group-hover:shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{cat.name}</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-indigo-600 transition-colors" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{cat.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {cat.topics.map((t) => (
                    <Badge key={t.slug} variant="outline" className="text-xs">{t.name}</Badge>
                  ))}
                </div>
                <div className="mt-3 text-xs text-muted-foreground">
                  {cat.topics.reduce((s, t) => s + t.questions.length, 0)} questions
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}