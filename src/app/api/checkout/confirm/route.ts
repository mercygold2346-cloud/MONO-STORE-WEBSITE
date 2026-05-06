import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { getStripeServerClient } from "@/lib/stripe";
import { getSupabaseServerClient } from "@/lib/supabase";

type CartItemDoc = {
  productId?: string;
  quantity?: number;
  productSnapshot?: {
    name?: string;
    price?: number;
    category?: string;
  };
};

export async function POST(request: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ message: "Please sign in to verify payment." }, { status: 401 });
  }

  const stripe = getStripeServerClient();
  if (!stripe) {
    return NextResponse.json({ message: "Stripe is not configured." }, { status: 503 });
  }
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured." }, { status: 503 });
  }

  const body = (await request.json()) as { sessionId?: string };
  if (!body.sessionId) {
    return NextResponse.json({ message: "Missing checkout session id." }, { status: 400 });
  }

  const session = await stripe.checkout.sessions.retrieve(body.sessionId);
  if (session.metadata?.userEmail !== authUser.email) {
    return NextResponse.json({ message: "This payment does not belong to your account." }, { status: 403 });
  }
  if (session.payment_status !== "paid") {
    return NextResponse.json({ message: "Payment is not completed yet." }, { status: 400 });
  }

  const normalizedEmail = String(authUser.email ?? "").trim().toLowerCase();
  const { data: cartRow, error: cartLoadError } = await supabase
    .from("carts")
    .select("items")
    .eq("userEmail", normalizedEmail)
    .maybeSingle();
  if (cartLoadError) {
    return NextResponse.json({ message: "Payment succeeded, but cart lookup failed." }, { status: 503 });
  }

  const items = (Array.isArray(cartRow?.items) ? cartRow.items : []) as CartItemDoc[];
  const totalItems = items.reduce((sum, item) => sum + Number(item.quantity ?? 0), 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + Number(item.quantity ?? 0) * Number(item.productSnapshot?.price ?? 0),
    0,
  );

  const { data: existingOrder } = await supabase
    .from("orders")
    .select("id")
    .eq("paymentSessionId", body.sessionId)
    .maybeSingle();

  if (!existingOrder) {
    const { error: orderInsertError } = await supabase.from("orders").insert({
      userEmail: normalizedEmail,
      items,
      totalItems,
      totalPrice,
      status: "paid",
      paymentSessionId: body.sessionId,
    });
    if (orderInsertError) {
      return NextResponse.json(
        {
          message:
            "Payment succeeded, but orders table is unavailable. Run sql/2026-05-06-orders-inventory.sql first.",
        },
        { status: 503 },
      );
    }

    for (const item of items) {
      const productId = String(item.productId ?? "").trim();
      if (!productId) continue;
      const quantity = Number(item.quantity ?? 0);
      const { data: existingInventory } = await supabase
        .from("inventory")
        .select('stock, "reorderLevel"')
        .eq("productId", productId)
        .maybeSingle();

      if (existingInventory) {
        const nextStock = Math.max(0, Number(existingInventory.stock ?? 0) - quantity);
        await supabase.from("inventory").update({ stock: nextStock }).eq("productId", productId);
      } else {
        await supabase.from("inventory").insert({
          productId,
          productName: String(item.productSnapshot?.name ?? "Product"),
          category: String(item.productSnapshot?.category ?? "adults"),
          stock: Math.max(0, 50 - quantity),
          reorderLevel: 10,
        });
      }
    }
  }

  const { error: clearError } = await supabase.from("carts").update({ items: [] }).eq("userEmail", normalizedEmail);
  if (clearError) {
    return NextResponse.json({ message: "Payment succeeded, but cart cleanup failed." }, { status: 503 });
  }

  return NextResponse.json({ message: "Payment confirmed. Thank you for your order." });
}
