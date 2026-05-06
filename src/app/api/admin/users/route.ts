import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";

export async function GET() {
  const admin = await requireAdmin();
  if ("error" in admin) return admin.error;
  const { supabase } = admin;

  const { data, error } = await supabase
    .from("users")
    .select("id, name, email, ageGroup, role")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    return NextResponse.json({ message: "Unable to load users." }, { status: 503 });
  }

  return NextResponse.json({ users: data ?? [] });
}

const AGE_GROUPS = ["adults", "kids", "teenagers", "youth"] as const;

export async function PUT(request: Request) {
  const admin = await requireAdmin();
  if ("error" in admin) return admin.error;
  const { supabase } = admin;

  const body = await request.json();
  if (!body.id) {
    return NextResponse.json({ message: "User id is required." }, { status: 400 });
  }

  const updates: { role?: string; name?: string; ageGroup?: string } = {};

  if (body.role !== undefined) {
    if (!["customer", "admin"].includes(String(body.role))) {
      return NextResponse.json({ message: "Invalid role." }, { status: 400 });
    }
    updates.role = String(body.role);
  }
  if (typeof body.name === "string" && body.name.trim()) {
    updates.name = body.name.trim();
  }
  if (body.ageGroup !== undefined) {
    const ag = String(body.ageGroup);
    if (!AGE_GROUPS.includes(ag as (typeof AGE_GROUPS)[number])) {
      return NextResponse.json({ message: "Invalid age group." }, { status: 400 });
    }
    updates.ageGroup = ag;
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ message: "No valid fields to update." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("users")
    .update(updates)
    .eq("id", body.id)
    .select("id, name, email, ageGroup, role")
    .single();

  if (error || !data) {
    return NextResponse.json({ message: "Unable to update user." }, { status: 503 });
  }

  return NextResponse.json({ user: data });
}

export async function DELETE(request: Request) {
  const admin = await requireAdmin();
  if ("error" in admin) return admin.error;
  const { supabase, authUser } = admin;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ message: "User id is required." }, { status: 400 });
  }

  const { data: target, error: fetchError } = await supabase
    .from("users")
    .select("email")
    .eq("id", id)
    .maybeSingle();

  if (fetchError || !target) {
    return NextResponse.json({ message: "User not found." }, { status: 404 });
  }

  if (String(target.email).toLowerCase() === authUser.email.toLowerCase()) {
    return NextResponse.json({ message: "You cannot delete your own account." }, { status: 400 });
  }

  const { error } = await supabase.from("users").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ message: "Unable to delete user." }, { status: 503 });
  }

  return NextResponse.json({ message: "User deleted." });
}
