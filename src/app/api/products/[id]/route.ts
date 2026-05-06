import { NextResponse } from "next/server";
import { normalizeProduct } from "@/lib/productMapper";
import { seedProducts } from "@/lib/seedProducts";

const BRAND_CYCLE = ["mono-studio", "tiny-form", "street-frame", "raw-basics"] as const;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  if (!id.startsWith("seed-")) {
    return NextResponse.json({ message: "Product not found." }, { status: 404 });
  }

  const index = Number(id.replace("seed-", "")) - 1;
  const product = seedProducts[index];
  if (!product) {
    return NextResponse.json({ message: "Product not found." }, { status: 404 });
  }

  return NextResponse.json({
    product: normalizeProduct(
      { ...product, brand: BRAND_CYCLE[index % BRAND_CYCLE.length], _id: id },
      id,
    ),
    dataSource: "seed",
  });
}
