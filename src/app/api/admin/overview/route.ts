import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { connectToDatabase } from "@/lib/db";
import { Product } from "@/models/Product";
import { normalizeProduct } from "@/lib/productMapper";

export async function GET() {
  const admin = await requireAdmin();
  if ("error" in admin) return admin.error;
  const { supabase } = admin;

  const [{ count: usersCount }, { count: productsCount }, { count: cartsCount }] = await Promise.all([
    supabase.from("users").select("*", { count: "exact", head: true }),
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("carts").select("*", { count: "exact", head: true }),
  ]);

  const { data: recentProducts } = await supabase
    .from("products")
    .select("id, name, price, category")
    .order("created_at", { ascending: false })
    .limit(6);

  let resolvedProductsCount = productsCount ?? 0;
  let resolvedRecentProducts =
    (recentProducts ?? []).map((item) => ({
      id: String(item.id),
      name: String(item.name ?? "Untitled product"),
      price: Number(item.price ?? 0),
      category: String(item.category ?? "adults"),
    })) ?? [];

  if (!productsCount && resolvedRecentProducts.length === 0) {
    try {
      await connectToDatabase();
      const [mongoCount, mongoRecent] = await Promise.all([
        Product.countDocuments({}),
        Product.find({}).sort({ createdAt: -1, _id: -1 }).limit(6).lean(),
      ]);
      resolvedProductsCount = mongoCount;
      resolvedRecentProducts = mongoRecent.map((item, index) => {
        const normalized = normalizeProduct(item, String(item._id ?? `db-${index + 1}`));
        return {
          id: normalized._id,
          name: normalized.name,
          price: normalized.price,
          category: normalized.category,
        };
      });
    } catch {
      // Keep Supabase-derived fallback values.
    }
  }

  return NextResponse.json({
    stats: {
      users: usersCount ?? 0,
      products: resolvedProductsCount,
      carts: cartsCount ?? 0,
    },
    recentProducts: resolvedRecentProducts,
  });
}
