import { useAuth } from "@clerk/react";
import { apiFetch } from "@/lib/apiFetch";

export function useApiFetch() {
  const { getToken } = useAuth();
  return (url: string, options: RequestInit = {}) =>
    apiFetch(url, getToken, options);
}
