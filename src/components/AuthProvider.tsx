"use client";

import { useEffect } from "react";
import { supabase } from "@/lib/supabase/client";
import { useAuthStore } from "@/store/authStore";

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const setAuth = useAuthStore((s) => s.setAuth);
  const setProfile = useAuthStore((s) => s.setProfile);
  const setReady = useAuthStore((s) => s.setReady);

  useEffect(() => {
    const loadProfile = async (userId: string) => {
      const { data, error } = await supabase
        .from("profiles")
        .select("id, role, name, phone")
        .eq("id", userId)
        .single();

      if (error) {
        // profile might not exist yet (rare), keep it null
        setProfile(null);
        return;
      }

      setProfile(data);
    };

    // 1) initial session
    supabase.auth.getSession().then(async ({ data }) => {
      const session = data.session ?? null;
      setAuth(session);

      const userId = session?.user?.id;
      if (userId) await loadProfile(userId);
      else setProfile(null);

      setReady(true);
    });

    // 2) auth changes
    const { data: sub } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setAuth(session);

      const userId = session?.user?.id;
      if (userId) await loadProfile(userId);
      else setProfile(null);
    });

    return () => sub.subscription.unsubscribe();
  }, [setAuth, setProfile, setReady]);

  return <>{children}</>;
}
