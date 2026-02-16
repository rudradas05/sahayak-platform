import { create } from "zustand";
import type { User, Session } from "@supabase/supabase-js";

export type Profile = {
  id: string;
  role: "CUSTOMER" | "PRO" | "ADMIN";
  name: string | null;
  phone: string | null;
};

type AuthState = {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  isReady: boolean;

  setAuth: (session: Session | null) => void;
  setProfile: (profile: Profile | null) => void;
  setReady: (ready: boolean) => void;
  clear: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  session: null,
  profile: null,
  isReady: false,

  setAuth: (session) =>
    set({
      session,
      user: session?.user ?? null,
    }),

  setProfile: (profile) => set({ profile }),

  setReady: (ready) => set({ isReady: ready }),

  clear: () => set({ session: null, user: null, profile: null }),
}));
