import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { signToken } from "@/lib/jwt";
import { getSupabaseServerClient } from "@/lib/supabase";

export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, password, ageGroup = "adults" } = body;
  const normalizedEmail = String(email ?? "").trim().toLowerCase();

  if (!name || !normalizedEmail || !password) {
    return NextResponse.json(
      { message: "Name, email and password are required." },
      { status: 400 },
    );
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured." }, { status: 503 });
  }

  const { data: existing, error: existingError } = await supabase
    .from("users")
    .select("id, password")
    .eq("email", normalizedEmail)
    .maybeSingle();

  if (!existingError && existing) {
    // If account came from Google OAuth (empty password), allow setting password here.
    if (!existing.password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      const { data: upgradedUser, error: upgradeError } = await supabase
        .from("users")
        .update({
          name,
          ageGroup,
          password: hashedPassword,
        })
        .eq("id", existing.id)
        .select("id, name, email, ageGroup, phone, address, role")
        .single();

      if (upgradeError || !upgradedUser) {
        return NextResponse.json({ message: "Unable to register right now." }, { status: 503 });
      }

      const token = signToken({
        userId: String(upgradedUser.id),
        email: String(upgradedUser.email),
        role: (upgradedUser.role as "customer" | "admin" | null) ?? "customer",
      });
      return NextResponse.json({
        token,
        user: {
          id: String(upgradedUser.id),
          name: String(upgradedUser.name ?? "User"),
          email: String(upgradedUser.email),
          ageGroup: String(upgradedUser.ageGroup ?? "adults"),
          phone: String(upgradedUser.phone ?? ""),
          address: String(upgradedUser.address ?? ""),
          role: String(upgradedUser.role ?? "customer"),
        },
      });
    }

    return NextResponse.json({ message: "Email already in use." }, { status: 409 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const { data: createdUser, error: createError } = await supabase
    .from("users")
    .insert({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      ageGroup,
      role: "customer",
    })
    .select("id, name, email, ageGroup, phone, address, role")
    .single();

  if (createError || !createdUser) {
    return NextResponse.json({ message: "Unable to register right now." }, { status: 503 });
  }

  const token = signToken({
    userId: String(createdUser.id),
    email: String(createdUser.email),
    role: (createdUser.role as "customer" | "admin" | null) ?? "customer",
  });
  return NextResponse.json({
    token,
    user: {
      id: String(createdUser.id),
      name: String(createdUser.name),
      email: String(createdUser.email),
      ageGroup: String(createdUser.ageGroup ?? "adults"),
      phone: String(createdUser.phone ?? ""),
      address: String(createdUser.address ?? ""),
      role: String(createdUser.role ?? "customer"),
    },
  });
}
