import { PremiumGate } from "@/components/PremiumGate";
import { ScoreForgeHeader } from "@/components/ScoreForgeHeader";
import { trickTopics } from "@/data/mathTricks";
import { Zap, ChevronRight } from "lucide-react";

export default function TricksPage() {
  return (
    <PremiumGate>
      <div className="sf-star-bg min-h-screen">
        <ScoreForgeHeader sectionLabel="Math Short Tricks" />
        <main className="mx-auto max-w-5xl px-6 py-10">
          <div className="rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 via-orange-600/05 to-transparent p-8 mb-8">
            <div className="flex items-center gap-3 mb-3">
              <Zap className="h-5 w-5 text-[#D4AF37]" />
              <span className="sf-pillar-badge">Problem Solving</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-[oklch(0.92_0.008_255)]">
              Math Short Tricks
            </h1>
            <p className="mt-1 text-sm text-[oklch(0.55_0.030_258)]">
              Solve MCQs faster in entry tests. Pick a topic to begin.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trickTopics.map((t) => (
              <a key={t.slug} href={`/tricks/${t.slug}`} className="sf-card group p-5 block hover:border-amber-500/60">
                <div className="flex items-start justify-between mb-2">
                  <div className="font-bold text-sm text-[oklch(0.92_0.008_255)] tracking-wide">{t.name}</div>
                  <ChevronRight className="h-4 w-4 text-[oklch(0.55_0.030_258)] group-hover:text-[#D4AF37] transition-colors shrink-0" />
                </div>
                <p className="text-xs text-[oklch(0.55_0.030_258)] leading-relaxed">{t.blurb}</p>
              </a>
            ))}
          </div>
        </main>
      </div>
    </PremiumGate>
  );
}
