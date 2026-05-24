import { useEffect, useMemo, useState } from "react";
import { useParams } from "wouter";
import { PremiumGate } from "@/components/PremiumGate";
import { ScoreForgeHeader } from "@/components/ScoreForgeHeader";
import { getSubject, type FormulaTopic, type Formula, type FormulaSubject } from "@/data/formulas";
import { MathText } from "@/components/MathText";
import { Input } from "@/components/ui/input";
import { Star, Copy, Check, Search, Filter, FileText, Sigma } from "lucide-react";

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
      if (next.has(key)) next.delete(key); else next.add(key);
      try { localStorage.setItem(BOOKMARK_KEY, JSON.stringify([...next])); } catch {}
      return next;
    });
  };
  return { bm, toggle };
}

function stripLatex(s: string) {
  return s.replace(/\$+/g, "").replace(/\\[a-zA-Z]+/g, "").replace(/[{}]/g, "");
}

function FormulaCard({ f, bookmarked, onToggle, subjectSlug, topicSlug }: {
  f: Formula; bookmarked: boolean; onToggle: () => void;
  subjectSlug: string; topicSlug: string;
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(f.expr.replace(/\$+/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {}
  };
  return (
    <div className="rounded-xl border border-[oklch(0.22_0.022_258)] bg-[oklch(0.09_0.018_255)] p-3 flex flex-col gap-2">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-semibold text-[oklch(0.92_0.008_255)]">{f.title}</span>
          {f.important && (
            <span className="inline-flex items-center rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 px-2 py-0.5 text-[9px] font-bold text-[#D4AF37] tracking-widest uppercase">
              ★ Key
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={onToggle}
            aria-label="Bookmark"
            className={`p-1 rounded transition-colors ${bookmarked ? "text-[#D4AF37]" : "text-[oklch(0.40_0.020_258)] hover:text-[#D4AF37]/70"}`}
          >
            <Star className="h-3.5 w-3.5" fill={bookmarked ? "currentColor" : "none"} />
          </button>
          <button
            onClick={copy}
            aria-label="Copy"
            className="p-1 rounded text-[oklch(0.40_0.020_258)] hover:text-[oklch(0.70_0.020_258)] transition-colors"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Formula expression — dark container so math always readable */}
      <div className="rounded-lg border border-[#D4AF37]/15 bg-[oklch(0.07_0.018_255)] px-3 py-2 overflow-x-auto text-sm text-[oklch(0.92_0.008_255)] font-mono">
        <MathText text={f.expr} />
      </div>

      {f.note && (
        <p className="text-[11px] text-[oklch(0.55_0.030_258)] leading-relaxed">{f.note}</p>
      )}
    </div>
  );
}

function AccordionSection({ topic, subject, bm, toggle, defaultOpen }: {
  topic: FormulaTopic; subject: FormulaSubject;
  bm: Set<string>; toggle: (k: string) => void;
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border border-[oklch(0.22_0.022_258)] overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-[oklch(0.13_0.022_258)] transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="font-semibold text-sm text-[oklch(0.92_0.008_255)]">{topic.name}</span>
          <span className="text-[10px] border border-[oklch(0.22_0.022_258)] text-[oklch(0.55_0.030_258)] rounded-full px-2 py-0.5">
            {topic.formulas.length}
          </span>
        </div>
        <span className={`text-[#D4AF37]/60 text-sm transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
      </button>
      {open && (
        <div className="grid sm:grid-cols-2 gap-3 px-5 pb-5 pt-1">
          {topic.formulas.map((f) => (
            <FormulaCard
              key={f.id}
              f={f}
              bookmarked={bm.has(`${subject.slug}/${topic.slug}/${f.id}`)}
              onToggle={() => toggle(`${subject.slug}/${topic.slug}/${f.id}`)}
              subjectSlug={subject.slug}
              topicSlug={topic.slug}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function SubjectContent({ subject }: { subject: FormulaSubject }) {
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

  const shown = filtered.reduce((n, t) => n + t.formulas.length, 0);
  const total = subject.topics.reduce((n, t) => n + t.formulas.length, 0);

  return (
    <main className="mx-auto max-w-5xl px-6 py-8">
      <div className="mb-2">
        <a href="/formulas" className="text-xs text-[oklch(0.55_0.030_258)] hover:text-[#D4AF37] transition-colors">
          ← All subjects
        </a>
      </div>
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[oklch(0.92_0.008_255)]">
          {subject.name} Formula Sheet
        </h1>
        <p className="text-sm text-[oklch(0.55_0.030_258)] mt-1">
          {shown} of {total} formulas · {filtered.length}/{subject.topics.length} topics
        </p>
      </div>

      {/* Sticky toolbar */}
      <div className="sticky top-0 z-10 sf-glass-nav -mx-6 px-6 py-3 mb-5">
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-[oklch(0.40_0.020_258)]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search formulas…"
              className="w-full rounded-lg border border-[oklch(0.22_0.022_258)] bg-[oklch(0.09_0.018_255)] pl-9 pr-3 py-2 text-sm text-[oklch(0.92_0.008_255)] placeholder:text-[oklch(0.35_0.020_258)] focus:border-[#D4AF37]/50 focus:outline-none transition-colors"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setOnlyImportant((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium border transition-all ${
                onlyImportant
                  ? "border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]"
                  : "border-[oklch(0.22_0.022_258)] text-[oklch(0.55_0.030_258)] hover:border-[#D4AF37]/40"
              }`}
            >
              <Filter className="h-3.5 w-3.5" /> Key formulas
            </button>
            <button
              onClick={() => setOnlyBookmarks((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium border transition-all ${
                onlyBookmarks
                  ? "border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]"
                  : "border-[oklch(0.22_0.022_258)] text-[oklch(0.55_0.030_258)] hover:border-[#D4AF37]/40"
              }`}
            >
              <Star className="h-3.5 w-3.5" /> Bookmarks
            </button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-sm text-[oklch(0.55_0.030_258)] py-12 text-center">
          No formulas match your filters.
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((t, i) => (
            <AccordionSection
              key={t.slug}
              topic={t}
              subject={subject}
              bm={bm}
              toggle={toggle}
              defaultOpen={i === 0 || !!(q || onlyBookmarks || onlyImportant)}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default function FormulasSubjectPage() {
  const params = useParams<{ subject: string }>();
  const subject = getSubject(params.subject);

  if (!subject) {
    return (
      <div className="sf-star-bg min-h-screen grid place-items-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[oklch(0.92_0.008_255)]">Subject not found</h1>
          <a href="/formulas" className="text-[#D4AF37] hover:underline text-sm mt-2 inline-block">
            ← All subjects
          </a>
        </div>
      </div>
    );
  }

  return (
    <PremiumGate>
      <div className="sf-star-bg min-h-screen">
        <ScoreForgeHeader sectionLabel="Formula Sheets" />
        <SubjectContent subject={subject} />
      </div>
    </PremiumGate>
  );
}
