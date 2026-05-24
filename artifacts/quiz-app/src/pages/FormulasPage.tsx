import { PremiumGate } from "@/components/PremiumGate";
import { ScoreForgeHeader } from "@/components/ScoreForgeHeader";
import { formulaSubjects } from "@/data/formulas";
import { FileText, ChevronRight, Sigma, Atom } from "lucide-react";

const ICONS = { math: Sigma, physics: Atom } as const;

export default function FormulasPage() {
  return (
    <PremiumGate>
      <div className="sf-star-bg min-h-screen">
        <ScoreForgeHeader sectionLabel="Formula Sheets" />
        <main className="mx-auto max-w-5xl px-6 py-10">
          <div className="rounded-2xl border border-sky-500/20 bg-gradient-to-br from-sky-500/10 via-indigo-600/05 to-transparent p-8 mb-8">
            <div className="flex items-center gap-3 mb-3">
              <FileText className="h-5 w-5 text-[#D4AF37]" />
              <span className="sf-pillar-badge">Quick Revision</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-[oklch(0.92_0.008_255)]">
              Formula Sheets
            </h1>
            <p className="mt-1 text-sm text-[oklch(0.55_0.030_258)]">
              Quick revision for entry tests. Topics load on demand for fast performance.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {formulaSubjects.map((s) => {
              const Icon = ICONS[s.slug as keyof typeof ICONS] ?? FileText;
              const topicCount = s.topics.length;
              return (
                <a key={s.slug} href={`/formulas/${s.slug}`} className="sf-card group p-6 block hover:border-sky-500/60">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Icon className="h-5 w-5 text-sky-400" />
                      <div className="font-bold text-[oklch(0.92_0.008_255)] tracking-wide">{s.name}</div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[oklch(0.55_0.030_258)] group-hover:text-[#D4AF37] transition-colors" />
                  </div>
                  <p className="text-xs text-[oklch(0.55_0.030_258)] leading-relaxed mb-3">{s.blurb}</p>
                  <span className="text-[10px] border border-[oklch(0.22_0.022_258)] text-[oklch(0.55_0.030_258)] rounded-full px-2 py-0.5">
                    {topicCount} topics
                  </span>
                </a>
              );
            })}
          </div>
        </main>
      </div>
    </PremiumGate>
  );
}
