"use client";

export const API_BASE = "/api";

export function getToken() {
  if (typeof window === "undefined") {
    return "";
  }
  return localStorage.getItem("token") ?? "";
}

export type StoredUser = {
  id: string;
  name: string;
  email: string;
  ageGroup: string;
  phone: string;
  address: string;
  role: string;
};

/**
 * Refreshes `localStorage.user` from Supabase via GET /api/profile so `role`
 * matches the database (e.g. after promoting to admin in Supabase).
 */
export async function syncProfileToLocalStorage(): Promise<boolean> {
  if (typeof window === "undefined" || !getToken()) {
    return false;
  }
  try {
    const data = await apiRequest<{ user: StoredUser }>("/profile", { method: "GET" }, true);
    if (data.user) {
      localStorage.setItem("user", JSON.stringify(data.user));
      return true;
    }
  } catch {
    // keep existing localStorage user on failure
  }
  return false;
}

export async function uploadAdminProductImage(file: File): Promise<string> {
  const token = getToken();
  if (!token) {
    throw new Error("Sign in to upload images.");
  }
  const form = new FormData();
  form.append("file", file);
  const response = await fetch(`${API_BASE}/admin/upload`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: form,
  });
  const rawBody = await response.text();
  let data: unknown = {};
  if (rawBody.trim()) {
    try {
      data = JSON.parse(rawBody);
    } catch {
      throw new Error("Upload returned an invalid response.");
    }
  }
  if (!response.ok) {
    throw new Error(
      data && typeof data === "object" && "message" in data ? String(data.message) : "Upload failed",
    );
  }
  if (data && typeof data === "object" && "url" in data && typeof (data as { url: unknown }).url === "string") {
    return (data as { url: string }).url;
  }
  throw new Error("Upload response missing URL.");
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  requiresAuth = false,
): Promise<T> {
  const headers = new Headers(options.headers ?? {});
  headers.set("Content-Type", "application/json");

  if (requiresAuth) {
    const token = getToken();
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const rawBody = await response.text();
  let data: unknown = {};
  if (rawBody.trim()) {
    try {
      data = JSON.parse(rawBody);
    } catch {
      throw new Error("Server returned an invalid response.");
    }
  }

  if (!response.ok) {
    throw new Error(
      data && typeof data === "object" && "message" in data
        ? String(data.message)
        : "Request failed",
    );
  }

  return data as T;
}
