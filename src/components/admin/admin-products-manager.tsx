"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { apiRequest, uploadAdminProductImage } from "@/lib/api";

export type AdminProductRow = {
  id: string;
  name: string;
  price: number;
  category: string;
  images: string[];
  description: string;
  isFeatured: boolean;
};

type Props = {
  products: AdminProductRow[];
  onReload: () => Promise<void>;
  onNotify: (message: string) => void;
};

function mergeImageUrls(urlField: string, uploaded: string[]) {
  const fromText = urlField
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const merged = [...uploaded, ...fromText];
  return Array.from(new Set(merged));
}

export function AdminProductsManager({ products, onReload, onNotify }: Props) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "adults",
    description: "",
    images: "",
    isFeatured: false,
  });
  const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState<AdminProductRow | null>(null);
  const [editForm, setEditForm] = useState({
    name: "",
    price: "",
    category: "adults",
    description: "",
    imagesText: "",
    isFeatured: false,
  });
  const [editUploading, setEditUploading] = useState(false);

  const canSubmitCreate = useMemo(() => {
    const urls = mergeImageUrls(form.images, uploadedUrls);
    return (
      form.name.trim() &&
      form.description.trim() &&
      Number(form.price) > 0 &&
      urls.length >= 2
    );
  }, [form, uploadedUrls]);

  async function createProduct() {
    const images = mergeImageUrls(form.images, uploadedUrls);
    if (images.length < 2) {
      onNotify("Add at least two images (upload files and/or paste URLs).");
      return;
    }
    setSaving(true);
    try {
      await apiRequest(
        "/admin/products",
        {
          method: "POST",
          body: JSON.stringify({
            name: form.name.trim(),
            price: Number(form.price),
            category: form.category,
            description: form.description.trim(),
            images,
            isFeatured: form.isFeatured,
          }),
        },
        true,
      );
      setForm({
        name: "",
        price: "",
        category: "adults",
        description: "",
        images: "",
        isFeatured: false,
      });
      setUploadedUrls([]);
      await onReload();
    } catch (error) {
      onNotify(error instanceof Error ? error.message : "Unable to create product.");
    } finally {
      setSaving(false);
    }
  }

  async function saveEdit() {
    if (!editing) return;
    const images = editForm.imagesText
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (images.length < 2) {
      onNotify("At least two image URLs are required.");
      return;
    }
    setSaving(true);
    try {
      await apiRequest(
        "/admin/products",
        {
          method: "PUT",
          body: JSON.stringify({
            id: editing.id,
            name: editForm.name.trim(),
            price: Number(editForm.price),
            category: editForm.category,
            description: editForm.description.trim(),
            images,
            isFeatured: editForm.isFeatured,
          }),
        },
        true,
      );
      setEditing(null);
      await onReload();
    } catch (error) {
      onNotify(error instanceof Error ? error.message : "Unable to update product.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteProduct(id: string) {
    if (!window.confirm("Delete this product permanently?")) return;
    try {
      await apiRequest(`/admin/products?id=${encodeURIComponent(id)}`, { method: "DELETE" }, true);
      if (editing?.id === id) setEditing(null);
      await onReload();
    } catch (error) {
      onNotify(error instanceof Error ? error.message : "Unable to delete product.");
    }
  }

  function openEdit(product: AdminProductRow) {
    setEditing(product);
    setEditForm({
      name: product.name,
      price: String(product.price),
      category: product.category,
      description: product.description,
      imagesText: product.images.join("\n"),
      isFeatured: product.isFeatured,
    });
  }

  return (
    <div className="space-y-6">
      <article className="space-y-4 rounded-2xl border border-black/10 bg-white p-5">
        <div>
          <h2 className="text-xl font-semibold">Add product</h2>
          <p className="mt-1 text-sm text-black/55">
            Upload image files (stored on your server or Supabase bucket{" "}
            <span className="font-mono text-xs">product-images</span>) and/or paste image URLs. You need at least two
            images total.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block space-y-1 text-sm font-medium text-black/80">
            Image files
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              multiple
              disabled={uploading || saving}
              className="w-full rounded-xl border border-black/15 px-2 py-2 text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-black file:px-3 file:py-1.5 file:text-xs file:text-white"
              onChange={async (event) => {
                const files = event.target.files;
                if (!files?.length) return;
                setUploading(true);
                try {
                  const next: string[] = [];
                  for (const file of Array.from(files)) {
                    const url = await uploadAdminProductImage(file);
                    next.push(url);
                  }
                  setUploadedUrls((current) => [...current, ...next]);
                } catch (error) {
                  onNotify(error instanceof Error ? error.message : "Upload failed.");
                } finally {
                  setUploading(false);
                  event.target.value = "";
                }
              }}
            />
            {uploading ? <span className="text-xs text-black/55">Uploading…</span> : null}
          </label>
          <div>
            <p className="text-sm font-medium text-black/80">Uploaded previews</p>
            {uploadedUrls.length === 0 ? (
              <p className="mt-2 text-xs text-black/50">No files uploaded yet.</p>
            ) : (
              <ul className="mt-2 flex flex-wrap gap-2">
                {uploadedUrls.map((url) => (
                  <li key={url} className="relative h-16 w-16 overflow-hidden rounded-lg border border-black/10">
                    <Image src={url} alt="Upload preview" fill className="object-cover" sizes="64px" unoptimized />
                    <button
                      type="button"
                      aria-label="Remove image"
                      className="absolute right-0.5 top-0.5 rounded bg-black/70 px-1 text-[10px] text-white"
                      onClick={() => setUploadedUrls((current) => current.filter((u) => u !== url))}
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {uploadedUrls.length > 0 ? (
              <button
                type="button"
                className="mt-2 text-xs underline text-black/60"
                onClick={() => setUploadedUrls([])}
              >
                Clear uploaded files
              </button>
            ) : null}
          </div>
        </div>

        <input
          value={form.name}
          onChange={(event) => setForm((c) => ({ ...c, name: event.target.value }))}
          className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
          placeholder="Product name"
        />
        <input
          value={form.price}
          onChange={(event) => setForm((c) => ({ ...c, price: event.target.value }))}
          className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
          placeholder="Price (USD)"
        />
        <select
          value={form.category}
          onChange={(event) => setForm((c) => ({ ...c, category: event.target.value }))}
          className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
        >
          <option value="adults">Adults</option>
          <option value="kids">Kids</option>
          <option value="teenagers">Teenagers</option>
          <option value="youth">Youth</option>
        </select>
        <textarea
          value={form.description}
          onChange={(event) => setForm((c) => ({ ...c, description: event.target.value }))}
          className="min-h-24 w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
          placeholder="Description"
        />
        <textarea
          value={form.images}
          onChange={(event) => setForm((c) => ({ ...c, images: event.target.value }))}
          className="min-h-20 w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
          placeholder="Extra image URLs (one per line or comma-separated)"
        />
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.isFeatured}
            onChange={(event) => setForm((c) => ({ ...c, isFeatured: event.target.checked }))}
          />
          Featured on homepage
        </label>
        <button
          type="button"
          disabled={!canSubmitCreate || saving}
          onClick={() => void createProduct()}
          className="rounded-full border border-black bg-black px-5 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? "Saving…" : "Create product"}
        </button>
      </article>

      {editing ? (
        <article className="space-y-3 rounded-2xl border border-black/15 bg-[#faf9f6] p-5 ring-1 ring-black/5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold">Edit product</h3>
            <button
              type="button"
              className="text-sm text-black/60 underline"
              onClick={() => setEditing(null)}
            >
              Cancel
            </button>
          </div>
          <input
            value={editForm.name}
            onChange={(event) => setEditForm((c) => ({ ...c, name: event.target.value }))}
            className="w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-sm"
            placeholder="Name"
          />
          <input
            value={editForm.price}
            onChange={(event) => setEditForm((c) => ({ ...c, price: event.target.value }))}
            className="w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-sm"
            placeholder="Price"
          />
          <select
            value={editForm.category}
            onChange={(event) => setEditForm((c) => ({ ...c, category: event.target.value }))}
            className="w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-sm"
          >
            <option value="adults">Adults</option>
            <option value="kids">Kids</option>
            <option value="teenagers">Teenagers</option>
            <option value="youth">Youth</option>
          </select>
          <textarea
            value={editForm.description}
            onChange={(event) => setEditForm((c) => ({ ...c, description: event.target.value }))}
            className="min-h-24 w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-sm"
            placeholder="Description"
          />
          <label className="block text-xs font-medium text-black/70">
            Add images from files (appends URLs)
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              multiple
              disabled={editUploading || saving}
              className="mt-1 w-full text-xs file:mr-2 file:rounded file:border-0 file:bg-black file:px-2 file:py-1 file:text-white"
              onChange={async (event) => {
                const files = event.target.files;
                if (!files?.length) return;
                setEditUploading(true);
                try {
                  const urls: string[] = [];
                  for (const file of Array.from(files)) {
                    urls.push(await uploadAdminProductImage(file));
                  }
                  setEditForm((c) => ({
                    ...c,
                    imagesText: [c.imagesText.trim(), ...urls].filter(Boolean).join("\n"),
                  }));
                } catch (error) {
                  onNotify(error instanceof Error ? error.message : "Upload failed.");
                } finally {
                  setEditUploading(false);
                  event.target.value = "";
                }
              }}
            />
          </label>
          <textarea
            value={editForm.imagesText}
            onChange={(event) => setEditForm((c) => ({ ...c, imagesText: event.target.value }))}
            className="min-h-28 w-full rounded-xl border border-black/15 bg-white px-3 py-2 font-mono text-xs"
            placeholder="Image URLs — one per line (minimum 2)"
          />
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={editForm.isFeatured}
              onChange={(event) => setEditForm((c) => ({ ...c, isFeatured: event.target.checked }))}
            />
            Featured
          </label>
          <button
            type="button"
            disabled={saving}
            onClick={() => void saveEdit()}
            className="rounded-full border border-black bg-black px-5 py-2 text-sm text-white disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save changes"}
          </button>
        </article>
      ) : null}

      <article className="space-y-2 rounded-2xl border border-black/10 bg-white p-5">
        <h2 className="text-xl font-semibold">Catalog</h2>
        <div className="max-h-[28rem] space-y-2 overflow-auto pr-1">
          {products.length === 0 ? (
            <p className="text-sm text-black/65">No products match your search.</p>
          ) : (
            products.map((product) => (
              <div
                key={product.id}
                className="flex flex-col gap-3 rounded-xl border border-black/10 px-3 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 flex-1 gap-3">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-black/10 bg-[#f3f0ea]">
                    {product.images[0] ? (
                      <Image
                        src={product.images[0]}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="56px"
                        unoptimized
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{product.name}</p>
                    <p className="text-xs text-black/55">
                      {product.category} • ${product.price}
                      {product.isFeatured ? " • featured" : ""}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(product)}
                    className="rounded-full border border-black/25 bg-white px-3 py-1 text-xs font-medium"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => void deleteProduct(product.id)}
                    className="rounded-full border border-red-500/80 px-3 py-1 text-xs text-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </article>
    </div>
  );
}
