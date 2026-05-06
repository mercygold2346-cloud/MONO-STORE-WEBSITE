import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";

type CartItem = {
  quantity?: number;
  productSnapshot?: { price?: number };
};

export async function GET() {
  const admin = await requireAdmin();
  if ("error" in admin) return admin.error;
  const { supabase } = admin;

  const { data, error } = await supabase
    .from("carts")
    .select("id, userEmail, items")
    .order("updated_at", { ascending: false })
    .limit(100);

  if (error) {
    return NextResponse.json({ message: "Unable to load carts." }, { status: 503 });
  }

  const carts = (data ?? []).map((cart) => {
    const items = Array.isArray(cart.items) ? (cart.items as CartItem[]) : [];
    const totalItems = items.reduce((sum, item) => sum + Number(item.quantity ?? 0), 0);
    const totalPrice = items.reduce(
      (sum, item) =>
        sum + Number(item.quantity ?? 0) * Number(item.productSnapshot?.price ?? 0),
      0,
    );

    return {
      id: String(cart.id),
      userEmail: String(cart.userEmail ?? ""),
      totalItems,
      totalPrice,
    };
  });

  return NextResponse.json({ carts });
}

export async function DELETE(request: Request) {
  const admin = await requireAdmin();
  if ("error" in admin) return admin.error;
  const { supabase } = admin;

  const { searchParams } = new URL(request.url);
  const userEmail = searchParams.get("userEmail");
  if (!userEmail) {
    return NextResponse.json({ message: "userEmail is required." }, { status: 400 });
  }

  const { error } = await supabase.from("carts").update({ items: [] }).eq("userEmail", userEmail);
  if (error) {
    return NextResponse.json({ message: "Unable to clear cart." }, { status: 503 });
  }

  return NextResponse.json({ message: "Cart cleared." });
}
