import { PremiumGate } from "@/components/PremiumGate";
import { ScoreForgeHeader } from "@/components/ScoreForgeHeader";
import { fastCategories } from "@/data/fastQuestions";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, ChevronRight } from "lucide-react";

export default function FastPage() {
  return (
    <PremiumGate>
      <div className="sf-star-bg min-h-screen">
        <ScoreForgeHeader sectionLabel="FAST Entry Test Prep" />
        <main className="mx-auto max-w-5xl px-6 py-10">
          <div className="rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-indigo-600/15 via-blue-700/10 to-transparent p-8 mb-8">
            <div className="flex items-center gap-3 mb-3">
              <GraduationCap className="h-5 w-5 text-[#D4AF37]" />
              <span className="sf-pillar-badge">FAST-NUCES</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[oklch(0.92_0.008_255)]">
              FAST University Entry Test
            </h1>
            <p className="mt-2 text-sm text-[oklch(0.55_0.030_258)] max-w-2xl leading-relaxed">
              Practice quizzes built around past FAST entry test patterns. +1 for correct, −0.25 for wrong, 0 for unattempted.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {fastCategories.map((cat) => (
              <a key={cat.slug} href={`/fast/${cat.slug}`} className="sf-card group p-5 block hover:border-indigo-500/60">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="font-bold text-[oklch(0.92_0.008_255)] text-sm tracking-wide">{cat.name}</div>
                    <div className="text-xs text-[oklch(0.55_0.030_258)] mt-1 leading-relaxed">{cat.description}</div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-[oklch(0.55_0.030_258)] group-hover:text-[#D4AF37] transition-colors shrink-0 mt-0.5" />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.topics.map((t: any) => (
                    <span key={t.slug} className="text-[10px] border border-[oklch(0.22_0.022_258)] text-[oklch(0.55_0.030_258)] rounded-full px-2 py-0.5">{t.name}</span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </main>
      </div>
    </PremiumGate>
  );
}
