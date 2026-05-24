import { useAuth } from "@/hooks/useAuth";
import { useClerk } from "@clerk/react";
import { useLocation } from "wouter";

type ScoreForgeHeaderProps = {
  backHref?: string;
  backLabel?: string;
  sectionLabel?: string;
};

export function ScoreForgeHeader({ backHref = "/", backLabel = "← Main site", sectionLabel }: ScoreForgeHeaderProps) {
  const { profile, isAdmin } = useAuth();
  const { signOut } = useClerk();
  const [, navigate] = useLocation();

  return (
    <header className="sf-glass-nav sticky top-0 z-50">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-3 group shrink-0">
          <img
            src="/scoreforge-logo.jpg"
            alt="Score Forge"
            className="h-9 w-9 rounded-lg object-cover"
          />
          <div className="hidden sm:block">
            <div className="sf-gold-gradient text-base font-black tracking-widest leading-none">SCORE FORGE</div>
            {sectionLabel ? (
              <div className="text-[10px] text-[#D4AF37]/60 tracking-[0.15em] uppercase mt-0.5">{sectionLabel}</div>
            ) : (
              <div className="text-[9px] text-[#D4AF37]/50 tracking-[0.18em] uppercase mt-0.5">Aptitude Forged Through Insight.</div>
            )}
          </div>
        </a>

        <div className="flex items-center gap-3">
          {backHref !== "/" && (
            <a href={backHref} className="text-xs text-[#D4AF37]/60 hover:text-[#D4AF37] transition-colors tracking-wide">
              {backLabel}
            </a>
          )}
          {profile && (
            <div className="flex items-center gap-2">
              {isAdmin && (
                <a href="/admin" className="text-xs border border-[#D4AF37]/30 text-[#D4AF37] px-3 py-1 rounded-full hover:bg-[#D4AF37]/10 transition-colors tracking-wide">
                  Admin
                </a>
              )}
              <button
                onClick={() => signOut().then(() => navigate("/sign-in"))}
                className="text-xs text-[#D4AF37]/50 hover:text-[#D4AF37] transition-colors tracking-wide"
              >
                Sign out
              </button>
            </div>
          )}
          {!profile && (
            <a href="/sign-in" className="text-xs text-[#D4AF37]/60 hover:text-[#D4AF37] transition-colors tracking-wide">
              Sign in
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
