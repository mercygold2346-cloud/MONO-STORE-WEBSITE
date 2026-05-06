type ProductLike = {
  _id?: unknown;
  name?: string;
  title?: string;
  price?: number;
  image?: string;
  imageUrl?: string;
  images?: string[];
  category?: string;
  description?: string;
  isFeatured?: boolean;
  brand?: string;
};

export function normalizeCategory(value?: string | null) {
  if (!value) return "";
  if (value === "teens") return "teenagers";
  return value;
}

export function normalizeProduct(product: ProductLike, fallbackId: string) {
  const fallbackImage = product.image ?? product.imageUrl ?? "";
  const normalizedImages =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : fallbackImage
        ? [fallbackImage, fallbackImage]
        : [];

  return {
    _id: String(product._id ?? fallbackId),
    name: product.name ?? product.title ?? "Untitled Product",
    price: Number(product.price ?? 0),
    images: normalizedImages,
    category: normalizeCategory(product.category) || "adults",
    description: product.description ?? "",
    isFeatured: Boolean(product.isFeatured),
    brand: product.brand ?? "mono-studio",
  };
}
