import { useUser } from "@clerk/react";
import { useAuth } from "@/hooks/useAuth";
import { useEffect, type ReactNode } from "react";

export function PremiumGate({ children }: { children: ReactNode }) {
  const { user, isLoaded } = useUser();
  const { profile, loading } = useAuth();

  useEffect(() => {
    if (profile?.status !== "approved") return;
    const prevent = (e: Event) => e.preventDefault();
    document.addEventListener("contextmenu", prevent);
    document.body.style.userSelect = "none";
    return () => {
      document.removeEventListener("contextmenu", prevent);
      document.body.style.userSelect = "";
    };
  }, [profile?.status]);

  if (!isLoaded || loading) {
    return (
      <div className="sf-star-bg min-h-screen grid place-items-center">
        <div className="flex flex-col items-center gap-4">
          <img src="/scoreforge-logo.jpg" alt="Score Forge" className="h-16 w-16 rounded-xl object-cover opacity-80 animate-pulse" />
          <div className="text-[#D4AF37]/60 text-xs tracking-[0.2em] uppercase">Initialising…</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="sf-star-bg min-h-screen grid place-items-center px-6">
        <div className="max-w-md text-center space-y-6">
          <img src="/scoreforge-logo.jpg" alt="Score Forge" className="h-24 w-24 rounded-2xl object-cover mx-auto" />
          <div>
            <h1 className="sf-gold-gradient text-3xl font-black tracking-widest">SCORE FORGE</h1>
            <p className="text-[#D4AF37]/50 text-xs tracking-[0.22em] uppercase mt-1">Aptitude Forged Through Insight.</p>
          </div>
          <div className="sf-pillar-badge mx-auto w-fit">Members only</div>
          <p className="text-[oklch(0.55_0.030_258)] text-sm">Sign in or create an account to access your preparation platform.</p>
          <div className="flex gap-3 justify-center">
            <a href="/sign-in" className="sf-btn-gold inline-flex items-center justify-center rounded-lg px-6 py-2.5 text-sm font-bold tracking-wider">
              Login
            </a>
            <a href="/sign-up" className="inline-flex items-center justify-center rounded-lg px-6 py-2.5 text-sm font-medium tracking-wider border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors">
              Sign Up
            </a>
          </div>
          <div className="flex justify-center gap-6 pt-2">
            {["Critical Thinking", "Problem Solving", "Quantitative Reasoning"].map((p) => (
              <span key={p} className="sf-pillar-badge">{p}</span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (profile?.status !== "approved") {
    return (
      <div className="sf-star-bg min-h-screen grid place-items-center px-6">
        <div className="max-w-md text-center space-y-5">
          <img src="/scoreforge-logo.jpg" alt="Score Forge" className="h-20 w-20 rounded-2xl object-cover mx-auto" />
          <div>
            <h1 className="sf-gold-gradient text-2xl font-black tracking-widest">SCORE FORGE</h1>
          </div>
          <div
            className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest uppercase border ${
              profile?.status === "rejected"
                ? "border-red-500/40 text-red-400 bg-red-500/10"
                : "border-[#D4AF37]/40 text-[#D4AF37] bg-[#D4AF37]/08"
            }`}
          >
            Access {profile?.status === "rejected" ? "Rejected" : "Pending"}
          </div>
          <p className="text-[oklch(0.55_0.030_258)] text-sm leading-relaxed">
            {profile?.status === "rejected"
              ? "Your access request was rejected. Please contact the administrator."
              : "Your account is awaiting admin approval. Submit a payment confirmation to expedite the process."}
          </p>
          <a href="/request-access" className="sf-btn-gold inline-flex items-center justify-center rounded-lg px-6 py-2.5 text-sm font-bold tracking-wider">
            Request Access
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {children}
      <div className="pointer-events-none fixed bottom-2 right-3 text-[9px] text-[#D4AF37]/20 select-none z-50 tracking-widest uppercase">
        {profile.email}
      </div>
    </div>
  );
}
