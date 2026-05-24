import { useCallback, useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useUser, useClerk } from "@clerk/react";
import { useAuth, type Profile } from "@/hooks/useAuth";
import { useApiFetch } from "@/hooks/useApiFetch";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AdminPage() {
  const { user } = useUser();
  const { profile, isAdmin, loading } = useAuth();
  const apiFetch = useApiFetch();
  const [, navigate] = useLocation();
  const [users, setUsers] = useState<Profile[]>([]);
  const [filter, setFilter] = useState<"pending" | "approved" | "rejected" | "all">("pending");
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    const qs = filter === "all" ? "" : `?status=${filter}`;
    const res = await apiFetch(`/api/profiles${qs}`);
    if (res.ok) setUsers(await res.json() as Profile[]);
  }, [filter, apiFetch]);

  useEffect(() => {
    if (loading) return;
    if (!user) { navigate("/sign-in"); return; }
    if (!isAdmin) { navigate("/"); return; }
    load();
  }, [loading, user, isAdmin, navigate, load]);

  const setStatus = async (clerkUserId: string, status: "pending" | "approved" | "rejected") => {
    setBusy(clerkUserId);
    await apiFetch(`/api/profiles/${clerkUserId}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    setBusy(null);
    load();
  };

  if (loading || !isAdmin) return <div className="min-h-screen grid place-items-center">Loading…</div>;

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <Button variant="outline" asChild><a href="/">← Home</a></Button>
        </div>
        <div className="flex gap-2 flex-wrap">
          {(["pending", "approved", "rejected", "all"] as const).map((f) => (
            <Button key={f} size="sm" variant={filter === f ? "default" : "outline"} onClick={() => setFilter(f)}>
              {f}
            </Button>
          ))}
        </div>
        <Card>
          <CardHeader><CardTitle>Users ({users.length})</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {users.length === 0 && <p className="text-sm text-muted-foreground">No users.</p>}
              {users.map((u) => (
                <div key={u.id} className="flex flex-wrap items-center gap-3 p-3 rounded-lg border bg-card">
                  <div className="flex-1 min-w-[200px]">
                    <div className="font-medium">{u.fullName || "(no name)"}</div>
                    <div className="text-xs text-muted-foreground">{u.email}</div>
                    {u.phone && <div className="text-xs text-muted-foreground">📞 {u.phone}</div>}
                    {u.paymentNote && (
                      <div className="text-xs mt-1 p-2 rounded bg-amber-50 border border-amber-200">
                        <span className="font-semibold">Payment:</span> {u.paymentNote}
                      </div>
                    )}
                  </div>
                  <Badge variant={u.status === "approved" ? "default" : u.status === "rejected" ? "destructive" : "secondary"}>
                    {u.status}
                  </Badge>
                  <div className="flex gap-1">
                    <Button size="sm" disabled={busy === u.clerkUserId || u.status === "approved"} onClick={() => setStatus(u.clerkUserId, "approved")}>Approve</Button>
                    <Button size="sm" variant="destructive" disabled={busy === u.clerkUserId || u.status === "rejected"} onClick={() => setStatus(u.clerkUserId, "rejected")}>Reject</Button>
                    <Button size="sm" variant="outline" disabled={busy === u.clerkUserId || u.status === "pending"} onClick={() => setStatus(u.clerkUserId, "pending")}>Reset</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <p className="text-xs text-muted-foreground">To promote a user to admin, add a row to <code>user_roles</code> with role=admin via the database.</p>
      </div>
    </div>
  );
}
