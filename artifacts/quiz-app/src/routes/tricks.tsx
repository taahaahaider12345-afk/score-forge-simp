import { createFileRoute, Link, Outlet, useMatches } from "@tanstack/react-router";
import { PremiumGate } from "@/components/PremiumGate";
import { trickTopics } from "@/data/mathTricks";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/tricks")({
  head: () => ({
    meta: [
      { title: "Math Short Tricks — Entry Test Prep" },
      { name: "description", content: "Lightweight short tricks for entry test math MCQs: algebra, calculus, trig, geometry and more." },
    ],
  }),
  component: () => (<PremiumGate><TricksLayout /></PremiumGate>),
});

function TricksLayout() {
  const matches = useMatches();
  const isChild = matches.some((m) => m.routeId !== "/tricks" && m.routeId.startsWith("/tricks"));
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-5xl px-6 py-5 flex items-center justify-between">
          <Link to="/tricks" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 text-white grid place-items-center">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <div className="font-bold tracking-tight">Math Short Tricks</div>
              <div className="text-xs text-muted-foreground">Solve MCQs faster in entry tests</div>
            </div>
          </Link>
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">← Main site</Link>
        </div>
      </header>
      {isChild ? <Outlet /> : <TricksHome />}
    </div>
  );
}

function TricksHome() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Pick a topic</h1>
        <p className="text-sm text-muted-foreground mt-1">Tricks load only when you open a topic — fast on any device.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {trickTopics.map((t) => (
          <Link key={t.slug} to="/tricks/$topic" params={{ topic: t.slug }} className="group">
            <Card className="h-full transition-colors group-hover:border-amber-500">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center justify-between text-base">
                  <span>{t.name}</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-amber-600" />
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground">{t.blurb}</p>
                <div className="mt-2 flex gap-2">
                  <Badge variant="outline" className="text-xs">{t.tricks.length} tricks</Badge>
                  <Badge variant="outline" className="text-xs">{t.quiz.length} MCQs</Badge>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}