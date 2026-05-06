import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { signToken } from "@/lib/jwt";
import { getSupabaseServerClient } from "@/lib/supabase";

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password } = body;
  const normalizedEmail = String(email ?? "").trim().toLowerCase();

  if (!normalizedEmail || !password) {
    return NextResponse.json(
      { message: "Email and password are required." },
      { status: 400 },
    );
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured." }, { status: 503 });
  }

  const { data: user, error } = await supabase
    .from("users")
    .select("id, name, email, password, ageGroup, phone, address, role")
    .eq("email", normalizedEmail)
    .maybeSingle();

  if (error || !user) {
    return NextResponse.json({ message: "Invalid credentials." }, { status: 401 });
  }
  if (!user.password) {
    return NextResponse.json(
      { message: "This account uses Google sign-in. Continue with Google." },
      { status: 401 },
    );
  }

  const isValidPassword = await bcrypt.compare(password, String(user.password));
  if (!isValidPassword) {
    return NextResponse.json({ message: "Invalid credentials." }, { status: 401 });
  }

  const token = signToken({
    userId: String(user.id),
    email: String(user.email),
    role: (user.role as "customer" | "admin" | null) ?? "customer",
  });
  return NextResponse.json({
    token,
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
