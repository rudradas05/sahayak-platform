"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { supabase } from "@/lib/supabase/client";

export default function MePage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const isReady = useAuthStore((s) => s.isReady);
  const profile = useAuthStore((s) => s.profile);

  useEffect(() => {
    // Wait until AuthProvider finished initial session load
    if (!isReady) return;

    if (!user) router.push("/login");
  }, [isReady, user, router]);

  const logout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  if (!isReady) return <div style={{ margin: 40 }}>Loading auth...</div>;
  if (!user) return <div style={{ margin: 40 }}>Redirecting...</div>;

  return (
    <div style={{ maxWidth: 520, margin: "40px auto" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700 }}>Me</h1>
      <p style={{ marginTop: 12 }}>
        Logged in as: <b>{user.email}</b>
      </p>
      <p style={{ marginTop: 8 }}>
        Role: <b>{profile?.role ?? "Loading..."}</b>
      </p>

      <button
        onClick={logout}
        style={{
          marginTop: 16,
          padding: 12,
          borderRadius: 10,
          border: "none",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  );
}
