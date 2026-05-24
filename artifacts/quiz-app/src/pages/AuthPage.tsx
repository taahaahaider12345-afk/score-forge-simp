import { useState } from "react";
import { z } from "zod";
import { useClerk, useUser } from "@clerk/react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AuthPage() {
  const { user } = useUser();
  const [, navigate] = useLocation();
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

  if (user) {
    navigate("/");
    return null;
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      if (isSignup) {
        navigate(`${basePath}/sign-up`);
      } else {
        navigate(`${basePath}/sign-in`);
      }
    } catch (e: any) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-slate-50 px-4 py-10">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{isSignup ? "Create your account" : "Welcome back"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-3">
            {err && <p className="text-sm text-rose-600">{err}</p>}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Please wait…" : isSignup ? "Go to Sign Up" : "Go to Login"}
            </Button>
          </form>
          <button
            onClick={() => setIsSignup(!isSignup)}
            className="mt-4 w-full text-sm text-muted-foreground hover:text-foreground"
          >
            {isSignup ? "Already have an account? Login" : "New here? Create an account"}
          </button>
          <div className="mt-4 text-center">
            <a href="/" className="text-xs text-muted-foreground hover:underline">← Back home</a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
