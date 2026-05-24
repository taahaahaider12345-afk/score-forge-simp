import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PremiumGate } from "@/components/PremiumGate";
import { useEffect, useMemo, useState } from "react";
import { getSubject, type FormulaTopic, type Formula, type FormulaSubject } from "@/data/formulas";
import { MathText } from "@/components/MathText";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Star, Copy, Check, Search, Filter } from "lucide-react";

export const Route = createFileRoute("/formulas/$subject")({
  loader: ({ params }) => {
    const subject = getSubject(params.subject);
    if (!subject) throw notFound();
    return { subject };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.subject.name ?? "Formulas"} Formula Sheet` },
      { name: "description", content: `${loaderData?.subject.name} formulas for quick revision and MCQ solving.` },
    ],
  }),
  component: () => (<PremiumGate><SubjectPage /></PremiumGate>),
});

const BOOKMARK_KEY = "formula-bookmarks";

function useBookmarks() {
  const [bm, setBm] = useState<Set<string>>(new Set());
  useEffect(() => {
    try {
      const raw = localStorage.getItem(BOOKMARK_KEY);
      if (raw) setBm(new Set(JSON.parse(raw)));
    } catch {}
  }, []);
  const toggle = (key: string) => {
    setBm((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      try {
        localStorage.setItem(BOOKMARK_KEY, JSON.stringify([...next]));
      } catch {}
      return next;
    });
  };
  return { bm, toggle };
}

function stripLatex(s: string) {
  return s.replace(/\$+/g, "").replace(/\\[a-zA-Z]+/g, "").replace(/[{}]/g, "");
}

function SubjectPage() {
  const { subject } = Route.useLoaderData() as { subject: FormulaSubject };
  const [query, setQuery] = useState("");
  const [onlyImportant, setOnlyImportant] = useState(false);
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);
  const { bm, toggle } = useBookmarks();

  const q = query.trim().toLowerCase();

  const filtered: FormulaTopic[] = useMemo(() => {
    return subject.topics
      .map((t) => ({
        ...t,
        formulas: t.formulas.filter((f) => {
          if (onlyImportant && !f.important) return false;
          if (onlyBookmarks && !bm.has(`${subject.slug}/${t.slug}/${f.id}`)) return false;
          if (!q) return true;
          const hay = `${f.title} ${stripLatex(f.expr)} ${f.note ?? ""}`.toLowerCase();
          return hay.includes(q);
        }),
      }))
      .filter((t) => t.formulas.length > 0);
  }, [subject, q, onlyImportant, onlyBookmarks, bm]);

  const total = subject.topics.reduce((n, t) => n + t.formulas.length, 0);
  const shown = filtered.reduce((n, t) => n + t.formulas.length, 0);

  return (
    <main className="mx-auto max-w-5xl px-6 py-8">
      <div className="mb-2">
        <Link to="/formulas" className="text-xs text-muted-foreground hover:text-foreground">
          ← All subjects
        </Link>
      </div>
      <div className="mb-5">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{subject.name} Formula Sheet</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {shown} of {total} formulas · {filtered.length}/{subject.topics.length} topics
        </p>
      </div>

      <div className="sticky top-0 z-10 -mx-6 px-6 py-3 bg-white/90 backdrop-blur border-b mb-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search formulas, e.g. quadratic, sine, ohm"
              className="pl-9"
            />
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              size="sm"
              variant={onlyImportant ? "default" : "outline"}
              onClick={() => setOnlyImportant((v) => !v)}
            >
              <Filter className="h-3.5 w-3.5" /> Most important
            </Button>
            <Button
              type="button"
              size="sm"
              variant={onlyBookmarks ? "default" : "outline"}
              onClick={() => setOnlyBookmarks((v) => !v)}
            >
              <Star className="h-3.5 w-3.5" /> Bookmarks
            </Button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-sm text-muted-foreground py-10 text-center">No formulas match your filters.</div>
      ) : (
        <Accordion type="multiple" defaultValue={q || onlyBookmarks || onlyImportant ? filtered.map((t) => t.slug) : []} className="space-y-2">
          {filtered.map((t) => (
            <AccordionItem key={t.slug} value={t.slug} className="border rounded-lg bg-white px-4">
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{t.name}</span>
                  <Badge variant="outline" className="text-[10px]">{t.formulas.length}</Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid sm:grid-cols-2 gap-3 pt-1">
                  {t.formulas.map((f) => (
                    <FormulaCard
                      key={f.id}
                      f={f}
                      bookmarked={bm.has(`${subject.slug}/${t.slug}/${f.id}`)}
                      onToggle={() => toggle(`${subject.slug}/${t.slug}/${f.id}`)}
                    />
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </main>
  );
}

function FormulaCard({ f, bookmarked, onToggle }: { f: Formula; bookmarked: boolean; onToggle: () => void }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(f.expr.replace(/\$+/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {}
  };
  return (
    <div className="rounded-lg border bg-slate-50/60 p-3 flex flex-col gap-1.5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <div className="text-xs font-semibold text-slate-700">{f.title}</div>
          {f.important && (
            <Badge className="text-[10px] bg-amber-500 hover:bg-amber-500">Important</Badge>
          )}
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={onToggle}
            aria-label="Bookmark"
            className={`p-1 rounded hover:bg-slate-200 ${bookmarked ? "text-amber-500" : "text-slate-400"}`}
          >
            <Star className="h-3.5 w-3.5" fill={bookmarked ? "currentColor" : "none"} />
          </button>
          <button
            onClick={copy}
            aria-label="Copy"
            className="p-1 rounded hover:bg-slate-200 text-slate-500"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
      <div className="text-sm bg-white border rounded px-2 py-1.5 overflow-x-auto">
        <MathText text={f.expr} />
      </div>
      {f.note && <div className="text-[11px] text-muted-foreground">{f.note}</div>}
    </div>
  );
}