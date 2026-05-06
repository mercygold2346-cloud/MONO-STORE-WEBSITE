import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase";

export async function GET() {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured." }, { status: 503 });
  }

  const normalizedEmail = String(authUser.email ?? "").trim().toLowerCase();
  const { data: user, error } = await supabase
    .from("users")
    .select("id, name, email, ageGroup, phone, address, role")
    .eq("email", normalizedEmail)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ message: "Unable to fetch profile." }, { status: 503 });
  }

  if (!user) {
    const defaultName = authUser.email.split("@")[0] || "User";
    const { data: created, error: createError } = await supabase
      .from("users")
      .insert({
        name: defaultName,
        email: normalizedEmail,
        password: "",
        ageGroup: "adults",
        phone: "",
        address: "",
        role: "customer",
      })
      .select("id, name, email, ageGroup, phone, address, role")
      .single();

    if (createError || !created) {
      return NextResponse.json({ message: "Unable to fetch profile." }, { status: 503 });
    }

    return NextResponse.json({
      user: {
        id: String(created.id),
        name: String(created.name ?? "User"),
        email: String(created.email),
        ageGroup: String(created.ageGroup ?? "adults"),
        phone: String(created.phone ?? ""),
        address: String(created.address ?? ""),
        role: String(created.role ?? "customer"),
      },
    });
  }

  return NextResponse.json({
    user: {
      id: String(user.id),
      name: String(user.name ?? "User"),
      email: String(user.email),
      ageGroup: String(user.ageGroup ?? "adults"),
      phone: String(user.phone ?? ""),
      address: String(user.address ?? ""),
      role: String(user.role ?? "customer"),
    },
  });
}

export async function PUT(request: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const normalizedEmail = String(authUser.email ?? "").trim().toLowerCase();
  const body = await request.json();
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured." }, { status: 503 });
  }

  const { data: updated, error } = await supabase
    .from("users")
    .update({
      name: body.name,
      ageGroup: body.ageGroup,
      phone: body.phone ?? "",
      address: body.address ?? "",
    })
    .eq("email", normalizedEmail)
    .select("id, name, email, ageGroup, phone, address, role")
    .maybeSingle();

  if (error || !updated) {
    return NextResponse.json({ message: "Unable to update profile." }, { status: 503 });
  }

  return NextResponse.json({
    user: {
      id: String(updated.id),
      name: String(updated.name ?? "User"),
      email: String(updated.email),
      ageGroup: String(updated.ageGroup ?? "adults"),
      phone: String(updated.phone ?? ""),
      address: String(updated.address ?? ""),
      role: String(updated.role ?? "customer"),
    },
  });
}

export async function DELETE() {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const normalizedEmail = String(authUser.email ?? "").trim().toLowerCase();
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured." }, { status: 503 });
  }

  const { error } = await supabase.from("users").delete().eq("email", normalizedEmail);
  if (error) {
    return NextResponse.json({ message: "Unable to delete profile." }, { status: 503 });
  }

  return NextResponse.json({ message: "Profile deleted successfully." });
}
