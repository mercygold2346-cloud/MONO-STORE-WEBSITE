import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { normalizeCategory, normalizeProduct } from "@/lib/productMapper";
import { seedProducts } from "@/lib/seedProducts";
import { Product } from "@/models/Product";

const BRAND_CYCLE = ["mono-studio", "tiny-form", "street-frame", "raw-basics"] as const;
const CATEGORIES = ["adults", "kids", "teenagers", "youth"] as const;
const DEFAULT_LIMIT = 12;
const MAX_LIMIT = 24;

function parsePositiveInt(raw: string | null, fallback: number) {
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < 1) return fallback;
  return Math.floor(parsed);
}

function paginate<T>(items: T[], page: number, limit: number) {
  const skip = (page - 1) * limit;
  return {
    total: items.length,
    skip,
    items: items.slice(skip, skip + limit),
  };
}

async function ensureMongoCatalogDepth() {
  const TARGET_PER_CATEGORY = 30;
  const existing = await Product.find({}, "name category").lean();
  const existingByCategory = new Map<string, Set<string>>();
  for (const category of CATEGORIES) {
    existingByCategory.set(category, new Set());
  }

  for (const item of existing) {
    const category = String(item.category ?? "");
    const name = String(item.name ?? "").trim().toLowerCase();
    if (!existingByCategory.has(category) || !name) continue;
    existingByCategory.get(category)!.add(name);
  }

  const inserts: Array<{
    name: string;
    price: number;
    images: string[];
    category: string;
    description: string;
    isFeatured: boolean;
  }> = [];

  for (const category of CATEGORIES) {
    const seen = existingByCategory.get(category)!;
    let count = seen.size;
    if (count >= TARGET_PER_CATEGORY) continue;

    const candidates = seedProducts.filter((item) => item.category === category);
    for (const candidate of candidates) {
      if (count >= TARGET_PER_CATEGORY) break;
      const key = candidate.name.trim().toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      count += 1;
      inserts.push(candidate);
    }
  }

  if (inserts.length > 0) {
    await Product.insertMany(inserts, { ordered: false });
  }
}

function applyRuntimeFilters(products: ReturnType<typeof normalizeProduct>[], request: Request) {
  const { searchParams } = new URL(request.url);
  const category = normalizeCategory(searchParams.get("category"));
  const brand = (searchParams.get("brand") ?? "").toLowerCase();
  const minPrice = Number(searchParams.get("minPrice") ?? 0);
  const maxPrice = Number(searchParams.get("maxPrice") ?? Number.MAX_SAFE_INTEGER);
  const sortBy = searchParams.get("sortBy") ?? "newest";

  const filtered = products.filter((product) => {
    const categoryMatch = !category || category === "all" || product.category === category;
    const brandMatch = !brand || product.brand.toLowerCase() === brand;
    const priceMatch = product.price >= minPrice && product.price <= maxPrice;
    return categoryMatch && brandMatch && priceMatch;
  });

  return filtered.sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    return 0;
  });
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parsePositiveInt(searchParams.get("page"), 1);
  const limit = Math.min(parsePositiveInt(searchParams.get("limit"), DEFAULT_LIMIT), MAX_LIMIT);
  const skip = (page - 1) * limit;
  const category = normalizeCategory(searchParams.get("category"));
  const minPrice = Number(searchParams.get("minPrice") ?? 0);
  const maxPrice = Number(searchParams.get("maxPrice") ?? Number.MAX_SAFE_INTEGER);
  const sortBy = searchParams.get("sortBy") ?? "newest";

  try {
    await connectToDatabase();
    await ensureMongoCatalogDepth();

    const query: {
      category?: string;
      price?: { $gte: number; $lte: number };
    } = {};
    if (category && category !== "all") {
      query.category = category;
    }
    query.price = { $gte: minPrice, $lte: maxPrice };

    const sort: Record<string, 1 | -1> =
      sortBy === "price-asc"
        ? { price: 1 }
        : sortBy === "price-desc"
          ? { price: -1 }
          : { createdAt: -1, _id: -1 };

    const [total, dbProducts] = await Promise.all([
      Product.countDocuments(query),
      Product.find(query).sort(sort).skip(skip).limit(limit).lean(),
    ]);

    const normalizedProducts = dbProducts.map((product, index) =>
      normalizeProduct(
        {
          ...product,
          _id: String(product._id ?? `db-${skip + index + 1}`),
        },
        String(product._id ?? `db-${skip + index + 1}`),
      ),
    );

    return NextResponse.json({
      products: normalizedProducts,
      dataSource: "mongodb",
      pagination: {
        page,
        limit,
        total,
        hasMore: skip + normalizedProducts.length < total,
      },
    });
  } catch {
    const normalizedProducts = applyRuntimeFilters(
      seedProducts.map((product, index) =>
        normalizeProduct(
          {
            ...product,
            brand: BRAND_CYCLE[index % BRAND_CYCLE.length],
            _id: `seed-${index + 1}`,
          },
          `seed-${index + 1}`,
        ),
      ),
      request,
    );
    const paged = paginate(normalizedProducts, page, limit);

    return NextResponse.json({
      products: paged.items,
      dataSource: "seed",
      pagination: {
        page,
        limit,
        total: paged.total,
        hasMore: paged.skip + paged.items.length < paged.total,
      },
      message: "Running on fallback catalog while MongoDB is unavailable.",
    });
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  const product = normalizeProduct(
    {
      _id: `seed-custom-${Date.now()}`,
      name: body.name,
      price: body.price,
      images: body.images ?? [],
      category: body.category,
      description: body.description ?? "",
      isFeatured: body.isFeatured ?? false,
    },
    `seed-custom-${Date.now()}`,
  );

  return NextResponse.json({ product }, { status: 201 });
}
