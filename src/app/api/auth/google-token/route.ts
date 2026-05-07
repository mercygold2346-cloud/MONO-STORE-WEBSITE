import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/next-auth";
import { signToken } from "@/lib/jwt";
import { getSupabaseServerClient } from "@/lib/supabase";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const normalizedEmail = String(session.user.email ?? "").trim().toLowerCase();
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured." }, { status: 503 });
  }

  const { data: user, error } = await supabase
    .from("users")
    .select("id, name, email, ageGroup, phone, address, role")
    .eq("email", normalizedEmail)
    .maybeSingle();

  if (error) {
    console.error("Google sign-in lookup failed", {
      code: error.code,
      message: error.message,
      details: error.details,
    });
    return NextResponse.json(
      {
        message:
          "Unable to complete Google sign-in. Check Vercel logs for the Supabase users lookup error.",
      },
      { status: 503 },
    );
  }

  let finalUser = user;
  if (!finalUser) {
    const { data: createdUser, error: createError } = await supabase
      .from("users")
      .insert({
        name: session.user.name ?? "Google User",
        email: normalizedEmail,
        password: "",
        ageGroup: "adults",
        phone: "",
        address: "",
        role: "customer",
      })
      .select("id, name, email, ageGroup, phone, address, role")
      .single();

    if (createError || !createdUser) {
      if (createError) {
        console.error("Google sign-in user creation failed", {
          code: createError.code,
          message: createError.message,
          details: createError.details,
        });
      }
      return NextResponse.json(
        {
          message:
            "Unable to complete Google sign-in. Check Vercel logs for the Supabase users insert error.",
        },
        { status: 503 },
      );
    }
    finalUser = createdUser;
  }

  const token = signToken({
    userId: String(finalUser.id),
    email: String(finalUser.email),
    role: (finalUser.role as "customer" | "admin" | null) ?? "customer",
  });
  return NextResponse.json({
    token,
    user: {
      id: String(finalUser.id),
      name: String(finalUser.name ?? "Google User"),
      email: String(finalUser.email),
      ageGroup: String(finalUser.ageGroup ?? "adults"),
      phone: String(finalUser.phone ?? ""),
      address: String(finalUser.address ?? ""),
      role: String(finalUser.role ?? "customer"),
    },
  });
}
