import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import { useUser, useAuth as useClerkAuth } from "@clerk/react";
import { apiFetch } from "@/lib/apiFetch";

export type Profile = {
  id: string;
  clerkUserId: string;
  fullName: string;
  email: string;
  dateOfBirth: string | null;
  phone: string | null;
  status: "pending" | "approved" | "rejected";
  isAdmin: boolean;
  paymentNote: string | null;
  paymentRequestedAt: string | null;
  createdAt: string;
};

type AuthContextValue = {
  profile: Profile | null;
  isAdmin: boolean;
  loading: boolean;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { user, isLoaded } = useUser();
  const { getToken } = useClerkAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = useCallback(async () => {
    if (!user) {
      setProfile(null);
      setLoading(false);
      return;
    }
    try {
      const res = await apiFetch("/api/profiles/me", getToken);
      if (res.status === 404) {
        const createRes = await apiFetch("/api/profiles", getToken, {
          method: "POST",
          body: JSON.stringify({
            fullName: user.fullName || user.firstName || user.username || "User",
            email: user.primaryEmailAddress?.emailAddress || "",
            dateOfBirth: (user.unsafeMetadata?.dateOfBirth as string) || null,
            phone: user.primaryPhoneNumber?.phoneNumber || null,
          }),
        });
        if (createRes.ok) setProfile(await createRes.json() as Profile);
      } else if (res.ok) {
        setProfile(await res.json() as Profile);
      }
    } catch {
      // ignore network errors
    } finally {
      setLoading(false);
    }
  }, [user, getToken]);

  useEffect(() => {
    if (!isLoaded) return;
    setLoading(true);
    fetchProfile();
  }, [isLoaded, user?.id, fetchProfile]);

  return (
    <AuthContext.Provider value={{ profile, isAdmin: profile?.isAdmin ?? false, loading, refreshProfile: fetchProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
