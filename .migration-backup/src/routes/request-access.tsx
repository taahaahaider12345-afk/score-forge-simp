import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/request-access")({
  head: () => ({ meta: [{ title: "Request Access" }] }),
  component: RequestAccess,
});

function RequestAccess() {
  const { user, profile, loading, refreshProfile, signOut } = useAuth();
  const navigate = useNavigate();
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/auth", search: { mode: "login" } });
  }, [loading, user, navigate]);

  const submit = async () => {
    if (!user) return;
    setSubmitting(true);
    const { error } = await supabase.from("profiles").update({
      payment_note: note.slice(0, 500),
      payment_requested_at: new Date().toISOString(),
    }).eq("id", user.id);
    setSubmitting(false);
    if (error) setMsg(error.message);
    else {
      setMsg("Payment request submitted. An admin will review shortly.");
      await refreshProfile();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-xl">
        <Card>
          <CardHeader>
            <CardTitle>Request Access</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-sm space-y-1">
              <div>Status: <span className="font-semibold capitalize">{profile?.status ?? "—"}</span></div>
              {profile?.payment_requested_at && (
                <div className="text-muted-foreground">Last request: {new Date(profile.payment_requested_at).toLocaleString()}</div>
              )}
            </div>
            <div className="rounded border bg-amber-50 p-3 text-sm text-amber-900">
              <p className="font-semibold mb-1">Payment instructions</p>
              <p>Send payment via your preferred method, then describe it below (transaction ID, sender name, amount). Admin will verify and approve your account.</p>
            </div>
            <div>
              <Label htmlFor="note">Payment details / message to admin</Label>
              <textarea
                id="note"
                className="mt-1 w-full rounded-md border border-input bg-transparent p-2 text-sm"
                rows={4}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                maxLength={500}
                placeholder="e.g. TXN #12345, $20 via PayPal — John Doe"
              />
            </div>
            {msg && <p className="text-sm text-emerald-700">{msg}</p>}
            <div className="flex gap-2">
              <Button onClick={submit} disabled={submitting || !note.trim()}>
                {submitting ? "Submitting…" : "Submit request"}
              </Button>
              <Button variant="outline" onClick={() => signOut().then(() => navigate({ to: "/" }))}>Logout</Button>
              <Button variant="ghost" asChild><Link to="/">Home</Link></Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}