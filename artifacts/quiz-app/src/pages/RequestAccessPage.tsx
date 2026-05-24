import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useUser, useClerk } from "@clerk/react";
import { useAuth } from "@/hooks/useAuth";
import { useApiFetch } from "@/hooks/useApiFetch";
import { ScoreForgeHeader } from "@/components/ScoreForgeHeader";
import { Loader2, Send } from "lucide-react";

export default function RequestAccessPage() {
  const { user } = useUser();
  const { signOut } = useClerk();
  const { profile, loading, refreshProfile } = useAuth();
  const apiFetch = useApiFetch();
  const [, navigate] = useLocation();
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (!loading && !user) navigate("/sign-in");
  }, [loading, user, navigate]);

  const submit = async () => {
    if (!user) return;
    setSubmitting(true);
    setMsg(null);
    setIsError(false);
    try {
      const res = await apiFetch("/api/profiles/me/payment-request", {
        method: "PATCH",
        body: JSON.stringify({ paymentNote: note.slice(0, 500) }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        const errMsg = (data as any).error || `Request failed (${res.status})`;
        setMsg(errMsg);
        setIsError(true);
      } else {
        setMsg("Payment request submitted. An admin will review shortly.");
        setIsError(false);
        await refreshProfile();
      }
    } catch (e: any) {
      setMsg(e?.message || "Network error — please try again.");
      setIsError(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="sf-star-bg min-h-screen grid place-items-center">
        <Loader2 className="h-6 w-6 animate-spin text-[#D4AF37]" />
      </div>
    );
  }

  return (
    <div className="sf-star-bg min-h-screen">
      <ScoreForgeHeader />
      <div className="mx-auto max-w-xl px-6 py-12">
        <div className="sf-card p-8 space-y-6">
          <div>
            <h1 className="text-xl font-black tracking-wide text-[oklch(0.92_0.008_255)]">Request Access</h1>
            <p className="text-xs text-[oklch(0.55_0.030_258)] mt-1 tracking-wide">Submit payment confirmation to unlock full access.</p>
          </div>

          {/* Status badge */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-[oklch(0.55_0.030_258)] tracking-wide">Account status:</span>
            <span className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold tracking-widest uppercase ${
              profile?.status === "approved"
                ? "border-emerald-500/40 text-emerald-400 bg-emerald-500/10"
                : profile?.status === "rejected"
                  ? "border-rose-500/40 text-rose-400 bg-rose-500/10"
                  : "border-[#D4AF37]/40 text-[#D4AF37] bg-[#D4AF37]/08"
            }`}>
              {profile?.status ?? "pending"}
            </span>
          </div>

          {profile?.paymentRequestedAt && (
            <div className="text-xs text-[oklch(0.55_0.030_258)]">
              Last request submitted: {new Date(profile.paymentRequestedAt).toLocaleString()}
            </div>
          )}

          {/* Payment instructions */}
          <div className="rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/05 p-4 space-y-2">
            <p className="text-xs font-semibold text-[#D4AF37] tracking-widest uppercase">Payment Instructions</p>
            <p className="text-xs text-[oklch(0.65_0.025_258)] leading-relaxed">
              Send payment via your preferred method, then enter your transaction details below (transaction ID, sender name, amount and method).
              An admin will verify and approve your account.
            </p>
          </div>

          {/* Note textarea */}
          <div className="space-y-2">
            <label className="text-xs text-[oklch(0.55_0.030_258)] tracking-widest uppercase font-semibold" htmlFor="note">
              Payment details / message to admin
            </label>
            <textarea
              id="note"
              className="w-full rounded-xl border border-[oklch(0.22_0.022_258)] bg-[oklch(0.09_0.022_255)] text-[oklch(0.92_0.008_255)] p-3 text-sm leading-relaxed resize-none focus:border-[#D4AF37]/60 focus:outline-none transition-colors placeholder:text-[oklch(0.35_0.020_258)]"
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={500}
              placeholder="e.g. TXN #12345, Rs 2500 via JazzCash — Ali Hassan"
            />
            <div className="text-right text-[10px] text-[oklch(0.40_0.020_258)]">{note.length}/500</div>
          </div>

          {/* Status message */}
          {msg && (
            <div className={`rounded-lg p-3 text-sm ${
              isError
                ? "border border-rose-500/30 bg-rose-500/10 text-rose-400"
                : "border border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
            }`}>
              {isError ? "⚠ " : "✓ "}{msg}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={submit}
              disabled={submitting || !note.trim()}
              className="sf-btn-gold inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-bold tracking-wider disabled:opacity-40"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {submitting ? "Submitting…" : "Submit Request"}
            </button>
            <button
              onClick={() => signOut().then(() => navigate("/"))}
              className="rounded-lg border border-[oklch(0.22_0.022_258)] px-4 py-2.5 text-sm text-[oklch(0.55_0.030_258)] hover:border-[#D4AF37]/40 hover:text-[#D4AF37]/70 transition-colors"
            >
              Sign Out
            </button>
            <a
              href="/"
              className="rounded-lg px-4 py-2.5 text-sm text-[oklch(0.55_0.030_258)] hover:text-[#D4AF37]/70 transition-colors"
            >
              Home
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
