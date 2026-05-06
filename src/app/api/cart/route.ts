import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { normalizeProduct } from "@/lib/productMapper";
import { getSupabaseServerClient } from "@/lib/supabase";
import { seedProducts } from "@/lib/seedProducts";

type CartItemDoc = {
  productId: string;
  productSnapshot: {
    name: string;
    price: number;
    image: string;
    category: string;
  };
  quantity: number;
};

function toResponseCart(cart: { items: CartItemDoc[] }) {
  const items = cart.items.map((item) => ({
    product: {
      _id: item.productId,
      name: item.productSnapshot.name,
      price: item.productSnapshot.price,
      images: [item.productSnapshot.image, item.productSnapshot.image],
      category: item.productSnapshot.category,
      description: "",
      isFeatured: false,
    },
    quantity: item.quantity,
  }));
  const totalPrice = items.reduce((total, item) => total + item.product.price * item.quantity, 0);
  return { items, totalPrice };
}

async function findProductSnapshot(productId: string) {
  if (productId.startsWith("seed-")) {
    const index = Number(productId.replace("seed-", "")) - 1;
    const product = seedProducts[index];
    if (!product) return null;
    return {
      name: product.name,
      price: product.price,
      image: product.images[0] ?? "",
      category: product.category,
    };
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) return null;

  const { data: dbProduct, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", productId)
    .maybeSingle();
  if (error || !dbProduct) return null;
  const product = normalizeProduct(dbProduct, productId);
  return {
    name: product.name,
    price: product.price,
    image: product.images[0] ?? "",
    category: product.category,
  };
}

type SupabaseCartRow = { id: string; userEmail: string; items: CartItemDoc[] | null };

async function getOrCreateCart(userEmail: string) {
  const supabase = getSupabaseServerClient();
  if (!supabase) return null;

  const { data: existing, error: fetchError } = await supabase
    .from("carts")
    .select("id, userEmail, items")
    .eq("userEmail", userEmail)
    .maybeSingle();

  if (fetchError) return null;
  if (existing) return existing as SupabaseCartRow;

  const { data: created, error: createError } = await supabase
    .from("carts")
    .insert({ userEmail, items: [] })
    .select("id, userEmail, items")
    .single();

  if (createError || !created) return null;
  return created as SupabaseCartRow;
}

async function saveCartItems(userEmail: string, items: CartItemDoc[]) {
  const supabase = getSupabaseServerClient();
  if (!supabase) return false;

  const { error } = await supabase.from("carts").update({ items }).eq("userEmail", userEmail);
  return !error;
}

export async function GET() {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const cart = await getOrCreateCart(authUser.email);
  if (!cart) {
    // Graceful fallback: don't hard-fail page load if cart backend is temporarily unavailable.
    return NextResponse.json({
      cart: { items: [], totalPrice: 0 },
      message: "Cart service unavailable. Showing empty cart for now.",
    });
  }

  return NextResponse.json({ cart: toResponseCart({ items: cart.items ?? [] }) });
}

export async function POST(request: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const body = await request.json();
  const { productId, quantity = 1 } = body;
  const snapshot = await findProductSnapshot(productId);
  if (!snapshot) {
    return NextResponse.json({ message: "Product not found." }, { status: 404 });
  }

  const cart = await getOrCreateCart(authUser.email);
  if (!cart) {
    return NextResponse.json({ message: "Unable to load cart." }, { status: 503 });
  }

  const items = (cart.items ?? []) as CartItemDoc[];
  const existingItem = items.find((item: CartItemDoc) => item.productId === String(productId));

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    items.push({ productId, productSnapshot: snapshot, quantity });
  }

  const saved = await saveCartItems(authUser.email, items);
  if (!saved) {
    return NextResponse.json({ message: "Unable to update cart." }, { status: 503 });
  }
  return NextResponse.json({ cart: toResponseCart({ items }) });
}

export async function PUT(request: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const body = await request.json();
  const { productId, quantity } = body;

  const cart = await getOrCreateCart(authUser.email);
  if (!cart) {
    return NextResponse.json({ message: "Cart not found." }, { status: 404 });
  }

  const items = ((cart.items ?? []) as CartItemDoc[]).map((item: CartItemDoc) => {
    if (item.productId === String(productId)) {
      item.quantity = Math.max(1, quantity);
    }
    return item;
  });

  const saved = await saveCartItems(authUser.email, items);
  if (!saved) {
    return NextResponse.json({ message: "Unable to update cart." }, { status: 503 });
  }

  return NextResponse.json({ cart: toResponseCart({ items }) });
}

export async function DELETE(request: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const productId = searchParams.get("productId");

  const cart = await getOrCreateCart(authUser.email);
  if (!cart) {
    return NextResponse.json({ message: "Cart not found." }, { status: 404 });
  }

  let items = (cart.items ?? []) as CartItemDoc[];
  if (!productId) {
    items = [];
  } else {
    items = items.filter((item: CartItemDoc) => item.productId !== String(productId));
  }

  const saved = await saveCartItems(authUser.email, items);
  if (!saved) {
    return NextResponse.json({ message: "Unable to update cart." }, { status: 503 });
  }

  return NextResponse.json({ cart: toResponseCart({ items }) });
}
