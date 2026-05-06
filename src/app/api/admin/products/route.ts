import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { connectToDatabase } from "@/lib/db";
import { Product } from "@/models/Product";
import { normalizeProduct } from "@/lib/productMapper";

export async function GET() {
  const admin = await requireAdmin();
  if ("error" in admin) return admin.error;
  const { supabase } = admin;

  const { data, error } = await supabase
    .from("products")
    .select("id, name, price, category, images, description, isFeatured")
    .order("created_at", { ascending: false })
    .limit(100);

  if (!error) {
    return NextResponse.json({ products: data ?? [] });
  }

  try {
    await connectToDatabase();
    const dbProducts = await Product.find({}).sort({ createdAt: -1, _id: -1 }).limit(100).lean();
    const products = dbProducts.map((item, index) => {
      const normalized = normalizeProduct(item, String(item._id ?? `db-${index + 1}`));
      return {
        id: normalized._id,
        name: normalized.name,
        price: normalized.price,
        category: normalized.category,
        images: normalized.images,
        description: normalized.description,
        isFeatured: normalized.isFeatured,
      };
    });
    return NextResponse.json({ products, dataSource: "mongodb" });
  } catch {
    return NextResponse.json({ message: "Unable to load products." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if ("error" in admin) return admin.error;
  const { supabase } = admin;

  const body = await request.json();
  const images = Array.isArray(body.images) ? body.images.filter(Boolean) : [];

  if (!body.name || !body.price || !body.category || images.length < 2 || !body.description) {
    return NextResponse.json({ message: "Invalid product payload." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("products")
    .insert({
      name: body.name,
      price: Number(body.price),
      category: body.category,
      images,
      description: body.description,
      isFeatured: Boolean(body.isFeatured),
    })
    .select("id, name, price, category, images, description, isFeatured")
    .single();

  if (error || !data) {
    return NextResponse.json({ message: "Unable to create product." }, { status: 503 });
  }

  return NextResponse.json({ product: data }, { status: 201 });
}

export async function PUT(request: Request) {
  const admin = await requireAdmin();
  if ("error" in admin) return admin.error;
  const { supabase } = admin;

  const body = await request.json();
  if (!body.id) {
    return NextResponse.json({ message: "Product id is required." }, { status: 400 });
  }

  const payload: {
    name?: string;
    price?: number;
    category?: string;
    images?: string[];
    description?: string;
    isFeatured?: boolean;
  } = {};
  if (typeof body.name === "string" && body.name.trim()) payload.name = body.name.trim();
  if (body.price !== undefined && body.price !== "") payload.price = Number(body.price);
  if (typeof body.category === "string" && body.category.trim()) payload.category = body.category.trim();
  if ("images" in body && Array.isArray(body.images)) {
    const imgs = body.images.map((u: unknown) => String(u).trim()).filter(Boolean);
    if (imgs.length < 2) {
      return NextResponse.json({ message: "At least 2 image URLs are required." }, { status: 400 });
    }
    payload.images = imgs;
  }
  if (typeof body.description === "string") payload.description = body.description;
  if (body.isFeatured !== undefined) payload.isFeatured = Boolean(body.isFeatured);

  const { data, error } = await supabase
    .from("products")
    .update(payload)
    .eq("id", body.id)
    .select("id, name, price, category, images, description, isFeatured")
    .single();

  if (error || !data) {
    return NextResponse.json({ message: "Unable to update product." }, { status: 503 });
  }

  return NextResponse.json({ product: data });
}

export async function DELETE(request: Request) {
  const admin = await requireAdmin();
  if ("error" in admin) return admin.error;
  const { supabase } = admin;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ message: "Product id is required." }, { status: 400 });
  }

  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ message: "Unable to delete product." }, { status: 503 });
  }

  return NextResponse.json({ message: "Product deleted." });
}
