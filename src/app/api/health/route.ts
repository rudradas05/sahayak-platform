import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/client";

export async function GET() {
  // simplest check: ask Supabase who the current user is (will be null on server)
  // but the request itself confirms env + client creation works.
  const { data, error } = await supabase.auth.getSession();

  return NextResponse.json({
    ok: !error,
    supabaseReachable: !error,
    session: data?.session ? true : false,
    error: error?.message ?? null,
    time: new Date().toISOString(),
  });
}
