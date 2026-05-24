import { createFileRoute, Link, Outlet, useMatches } from "@tanstack/react-router";
import { PremiumGate } from "@/components/PremiumGate";
import { formulaSubjects } from "@/data/formulas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, ChevronRight, Sigma, Atom } from "lucide-react";

export const Route = createFileRoute("/formulas")({
  head: () => ({
    meta: [
      { title: "Formula Sheets — Math & Physics Revision" },
      { name: "description", content: "Clean, lightweight Mathematics and Physics formula sheets for intermediate and entry test revision." },
    ],
  }),
  component: () => (<PremiumGate><FormulasLayout /></PremiumGate>),
});

function FormulasLayout() {
  const matches = useMatches();
  const isChild = matches.some((m) => m.routeId !== "/formulas" && m.routeId.startsWith("/formulas"));
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-5xl px-6 py-5 flex items-center justify-between">
          <Link to="/formulas" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 text-white grid place-items-center">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <div className="font-bold tracking-tight">Formula Sheets</div>
              <div className="text-xs text-muted-foreground">Quick revision for entry tests</div>
            </div>
          </Link>
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">← Main site</Link>
        </div>
      </header>
      {isChild ? <Outlet /> : <FormulasHome />}
    </div>
  );
}

const ICONS = { math: Sigma, physics: Atom } as const;

function FormulasHome() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Pick a subject</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Topics load only when you open them — fast on any device.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {formulaSubjects.map((s) => {
          const Icon = ICONS[s.slug];
          const total = s.topics.reduce((n, t) => n + t.formulas.length, 0);
          return (
            <Link key={s.slug} to="/formulas/$subject" params={{ subject: s.slug }} className="group">
              <Card className="h-full transition-colors group-hover:border-sky-500">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center justify-between text-base">
                    <span className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-sky-600" />
                      {s.name}
                    </span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-sky-600" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground">{s.blurb}</p>
                  <div className="mt-2 flex gap-2">
                    <Badge variant="outline" className="text-xs">{s.topics.length} topics</Badge>
                    <Badge variant="outline" className="text-xs">{total} formulas</Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </main>
  );
}