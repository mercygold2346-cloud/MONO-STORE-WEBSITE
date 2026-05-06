import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase";

export async function requireAdmin() {
  const authUser = await getAuthUser();
  if (!authUser) {
    return { error: NextResponse.json({ message: "Unauthorized." }, { status: 401 }) };
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return { error: NextResponse.json({ message: "Supabase is not configured." }, { status: 503 }) };
  }

  const normalizedEmail = String(authUser.email ?? "").trim().toLowerCase();
  const { data: roleRow, error: roleError } = await supabase
    .from("users")
    .select("role")
    .eq("email", normalizedEmail)
    .maybeSingle();

  const role = String(roleRow?.role ?? "").trim().toLowerCase();
  if (roleError || !roleRow || role !== "admin") {
    return { error: NextResponse.json({ message: "Forbidden." }, { status: 403 }) };
  }

  return { supabase, authUser };
}
