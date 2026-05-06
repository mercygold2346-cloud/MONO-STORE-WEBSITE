import { mkdir, writeFile } from "fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const BUCKET = "product-images";

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if ("error" in admin) return admin.error;
  const { supabase } = admin;

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("multipart/form-data")) {
    return NextResponse.json({ message: "Use multipart form with field \"file\"." }, { status: 400 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ message: "Invalid form data." }, { status: 400 });
  }

  const entry = formData.get("file");
  if (!entry || typeof entry === "string") {
    return NextResponse.json({ message: "Missing file field." }, { status: 400 });
  }

  const file = entry as File;
  if (file.size <= 0 || file.size > MAX_BYTES) {
    return NextResponse.json({ message: "File must be between 1 byte and 5MB." }, { status: 400 });
  }
  if (!ALLOWED.has(file.type)) {
    return NextResponse.json({ message: "Only JPEG, PNG, WebP, or GIF images are allowed." }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const rawExt = (file.name.split(".").pop() ?? "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const ext = rawExt && rawExt.length <= 5 ? rawExt : "jpg";
  const key = `products/${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${ext}`;

  const { error: storageError } = await supabase.storage.from(BUCKET).upload(key, buffer, {
    contentType: file.type,
    upsert: false,
  });

  if (!storageError) {
    const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(key);
    return NextResponse.json({ url: pub.publicUrl });
  }

  try {
    const uploadsDir = path.join(process.cwd(), "public", "uploads", "products");
    await mkdir(uploadsDir, { recursive: true });
    const localName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    await writeFile(path.join(uploadsDir, localName), buffer);
    return NextResponse.json({ url: `/uploads/products/${localName}` });
  } catch {
    return NextResponse.json(
      {
        message:
          "Image upload failed. Create a public bucket \"product-images\" in Supabase Storage, or use image URLs instead.",
      },
      { status: 503 },
    );
  }
}
