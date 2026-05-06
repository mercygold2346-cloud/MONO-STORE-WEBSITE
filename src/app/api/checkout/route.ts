import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { getAuthUser } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase";
import { getStripeServerClient } from "@/lib/stripe";

type CartItemDoc = {
  quantity?: number;
  productSnapshot?: {
    name?: string;
    price?: number;
  };
};

export async function POST() {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ message: "Please sign in to checkout." }, { status: 401 });
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured." }, { status: 503 });
  }
  const stripe = getStripeServerClient();
  if (!stripe) {
    return NextResponse.json({ message: "Stripe is not configured." }, { status: 503 });
  }

  const { data: cart, error: cartError } = await supabase
    .from("carts")
    .select("id, items")
    .eq("userEmail", authUser.email)
    .maybeSingle();

  if (cartError) {
    return NextResponse.json({ message: "Unable to load your cart." }, { status: 503 });
  }

  const items = (Array.isArray(cart?.items) ? cart.items : []) as CartItemDoc[];
  if (items.length === 0) {
    return NextResponse.json({ message: "Your cart is empty." }, { status: 400 });
  }

  const lineItems = items
    .filter((item) => Number(item.quantity ?? 0) > 0)
    .map((item) => ({
      quantity: Number(item.quantity ?? 0),
      price_data: {
        currency: "usd",
        product_data: {
          name: String(item.productSnapshot?.name ?? "Product"),
        },
        unit_amount: Math.round(Number(item.productSnapshot?.price ?? 0) * 100),
      },
    }));
  if (lineItems.length === 0) {
    return NextResponse.json({ message: "Your cart is empty." }, { status: 400 });
  }

  const headerList = await headers();
  const origin =
    process.env.NEXT_PUBLIC_APP_URL ??
    headerList.get("origin") ??
    (headerList.get("host") ? `http://${headerList.get("host")}` : "http://localhost:3000");

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: lineItems,
    success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/checkout/cancel`,
    metadata: {
      userEmail: authUser.email,
    },
  });

  return NextResponse.json({
    url: session.url,
  });
}
