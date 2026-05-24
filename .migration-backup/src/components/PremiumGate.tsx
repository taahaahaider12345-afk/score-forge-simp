import { Link } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { useEffect, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

export function PremiumGate({ children }: { children: ReactNode }) {
  const { user, profile, loading } = useAuth();

  // Optional deterrents on premium pages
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

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center text-sm text-muted-foreground">
        Loading…
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen grid place-items-center px-6">
        <div className="max-w-md text-center space-y-4">
          <h2 className="text-2xl font-semibold">Members only</h2>
          <p className="text-muted-foreground">Please sign in or create an account to continue.</p>
          <div className="flex gap-3 justify-center">
            <Button asChild><Link to="/auth" search={{ mode: "login" }}>Login</Link></Button>
            <Button asChild variant="outline"><Link to="/auth" search={{ mode: "signup" }}>Sign Up</Link></Button>
          </div>
        </div>
      </div>
    );
  }

  if (profile?.status !== "approved") {
    return (
      <div className="min-h-screen grid place-items-center px-6">
        <div className="max-w-md text-center space-y-4">
          <h2 className="text-2xl font-semibold">Access {profile?.status === "rejected" ? "rejected" : "pending"}</h2>
          <p className="text-muted-foreground">
            {profile?.status === "rejected"
              ? "Your access request was rejected. Please contact support."
              : "Your account is awaiting admin approval. Submit a payment request to speed things up."}
          </p>
          <Button asChild><Link to="/request-access">Request Access</Link></Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {children}
      <div className="pointer-events-none fixed bottom-2 right-2 text-[10px] text-muted-foreground/40 select-none z-50">
        © {profile.email}
      </div>
    </div>
  );
}