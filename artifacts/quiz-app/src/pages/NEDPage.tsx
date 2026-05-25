import { PremiumGate } from "@/components/PremiumGate";
import { ScoreForgeHeader } from "@/components/ScoreForgeHeader";
import { ChevronRight, Calculator, Atom, FlaskConical, BookOpen } from "lucide-react";
import nedLogo from "/ned-logo.jpg";

const SUBJECTS = [
  {
    slug: "maths",
    name: "Mathematics",
    icon: Calculator,
    gradient: "from-blue-600 to-cyan-600",
    hoverBorder: "hover:border-blue-500/60",
    topics: ["Algebra", "Calculus", "Trigonometry", "Geometry", "Statistics", "Sequences"],
  },
  {
    slug: "physics",
    name: "Physics",
    icon: Atom,
    gradient: "from-violet-600 to-fuchsia-600",
    hoverBorder: "hover:border-violet-500/60",
    topics: ["Mechanics", "Waves", "Electromagnetism", "Thermodynamics", "Optics", "Modern Physics"],
  },
  {
    slug: "chemistry",
    name: "Chemistry",
    icon: FlaskConical,
    gradient: "from-emerald-600 to-teal-600",
    hoverBorder: "hover:border-emerald-500/60",
    topics: ["Periodic Table", "Physical Chemistry", "Organic Chemistry", "Inorganic Chemistry", "Electrochemistry", "Thermochemistry"],
  },
  {
    slug: "english",
    name: "English",
    icon: BookOpen,
    gradient: "from-amber-500 to-orange-600",
    hoverBorder: "hover:border-amber-500/60",
    topics: ["Grammar", "Vocabulary", "Sentence Completion", "Analogies"],
  },
];

export default function NEDPage() {
  return (
    <PremiumGate>
      <div className="sf-star-bg min-h-screen">
        <ScoreForgeHeader sectionLabel="NED Entry Test Prep" />
        <main className="mx-auto max-w-5xl px-6 py-10">
          <div className="rounded-2xl border border-rose-500/20 bg-gradient-to-br from-rose-600/15 via-orange-600/10 to-transparent p-8 mb-8">
            <div className="flex items-start gap-5">
              <img
                src={nedLogo}
                alt="NED University of Engineering & Technology"
                className="h-20 w-20 rounded-xl object-contain bg-white/90 p-1 shadow-lg flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <span className="sf-pillar-badge">NED-UET Karachi</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[oklch(0.92_0.008_255)]">
                  NED University Entry Test
                </h1>
                <p className="mt-2 text-sm text-[oklch(0.55_0.030_258)] max-w-2xl leading-relaxed">
                  MCQs across Mathematics, Physics, Chemistry, and English aligned with NED entry test patterns. Includes past paper filtering and weak-topic detection.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {["1000+ MCQs", "Topic-wise practice", "Past paper mode", "Instant explanations"].map((f) => (
                    <span key={f} className="sf-pillar-badge">{f}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {SUBJECTS.map((s) => {
              const Icon = s.icon;
              return (
                <a key={s.slug} href={`/ned/${s.slug}`} className={`sf-card group p-6 block ${s.hoverBorder}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className={`inline-flex p-2.5 rounded-xl bg-gradient-to-br ${s.gradient} text-white`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <ChevronRight className="h-4 w-4 text-[oklch(0.55_0.030_258)] group-hover:text-[#D4AF37] transition-colors" />
                  </div>
                  <div className="font-bold text-[oklch(0.92_0.008_255)] mb-2 tracking-wide">{s.name}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {s.topics.map((t) => (
                      <span key={t} className="text-[10px] border border-[oklch(0.22_0.022_258)] text-[oklch(0.55_0.030_258)] rounded-full px-2 py-0.5">{t}</span>
                    ))}
                  </div>
                  <p className="text-[10px] text-[oklch(0.55_0.030_258)] mt-3">Practice & Past Paper modes</p>
                </a>
              );
            })}
          </div>

          <div className="mt-8 rounded-xl border border-[oklch(0.22_0.022_258)] bg-[oklch(0.115_0.022_258)] p-5">
            <h3 className="text-xs font-semibold text-[#D4AF37]/70 uppercase tracking-widest mb-4">How to use</h3>
            <div className="grid sm:grid-cols-3 gap-4 text-xs text-[oklch(0.55_0.030_258)]">
              <div><span className="font-semibold text-[oklch(0.92_0.008_255)]">Practice Mode</span> — All 40 questions shuffled randomly with instant feedback after each answer.</div>
              <div><span className="font-semibold text-[oklch(0.92_0.008_255)]">Past Paper Mode</span> — Filter by year, topic, or difficulty. Mirrors real past paper structure.</div>
              <div><span className="font-semibold text-[oklch(0.92_0.008_255)]">Weak Topics</span> — After submitting, a colour-coded breakdown reveals topics that need improvement.</div>
            </div>
          </div>
        </main>
      </div>
    </PremiumGate>
  );
}
