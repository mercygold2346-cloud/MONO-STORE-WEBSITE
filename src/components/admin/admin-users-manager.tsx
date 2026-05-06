"use client";

import { useState } from "react";
import { apiRequest } from "@/lib/api";

export type AdminUserRow = {
  id: string;
  name: string;
  email: string;
  ageGroup: string;
  role: "customer" | "admin";
};

type Props = {
  users: AdminUserRow[];
  onReload: () => Promise<void>;
  onNotify: (message: string) => void;
};

function currentUserEmail(): string {
  if (typeof window === "undefined") return "";
  try {
    const raw = localStorage.getItem("user");
    if (!raw) return "";
    const u = JSON.parse(raw) as { email?: string };
    return String(u.email ?? "").toLowerCase();
  } catch {
    return "";
  }
}

export function AdminUsersManager({ users, onReload, onNotify }: Props) {
  const [editing, setEditing] = useState<AdminUserRow | null>(null);
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState("adults");
  const [busy, setBusy] = useState(false);

  async function saveProfile() {
    if (!editing) return;
    setBusy(true);
    try {
      await apiRequest(
        "/admin/users",
        {
          method: "PUT",
          body: JSON.stringify({
            id: editing.id,
            name: editName.trim(),
            ageGroup: editAge,
          }),
        },
        true,
      );
      setEditing(null);
      await onReload();
    } catch (error) {
      onNotify(error instanceof Error ? error.message : "Unable to update user.");
    } finally {
      setBusy(false);
    }
  }

  async function toggleRole(user: AdminUserRow) {
    const next = user.role === "admin" ? "customer" : "admin";
    if (
      next === "customer" &&
      user.email.toLowerCase() === currentUserEmail()
    ) {
      onNotify("You cannot remove your own admin role.");
      return;
    }
    setBusy(true);
    try {
      await apiRequest(
        "/admin/users",
        { method: "PUT", body: JSON.stringify({ id: user.id, role: next }) },
        true,
      );
      await onReload();
    } catch (error) {
      onNotify(error instanceof Error ? error.message : "Unable to update role.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteUser(user: AdminUserRow) {
    if (user.email.toLowerCase() === currentUserEmail()) {
      onNotify("You cannot delete your own account.");
      return;
    }
    if (!window.confirm(`Delete user ${user.email}? This cannot be undone.`)) return;
    setBusy(true);
    try {
      await apiRequest(`/admin/users?id=${encodeURIComponent(user.id)}`, { method: "DELETE" }, true);
      if (editing?.id === user.id) setEditing(null);
      await onReload();
    } catch (error) {
      onNotify(error instanceof Error ? error.message : "Unable to delete user.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="space-y-4 rounded-2xl border border-black/10 bg-white p-5">
      <div>
        <h2 className="text-xl font-semibold">User management</h2>
        <p className="mt-1 text-sm text-black/55">
          Edit profiles, promote or demote admins, and remove accounts (except your own).
        </p>
      </div>

      {editing ? (
        <div className="rounded-xl border border-black/15 bg-[#faf9f6] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium">{editing.email}</p>
            <button type="button" className="text-xs underline" onClick={() => setEditing(null)}>
              Close
            </button>
          </div>
          <input
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            className="w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-sm"
            placeholder="Display name"
          />
          <select
            value={editAge}
            onChange={(e) => setEditAge(e.target.value)}
            className="w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-sm"
          >
            <option value="adults">Adults</option>
            <option value="kids">Kids</option>
            <option value="teenagers">Teenagers</option>
            <option value="youth">Youth</option>
          </select>
          <button
            type="button"
            disabled={busy}
            onClick={() => void saveProfile()}
            className="rounded-full border border-black bg-black px-4 py-2 text-sm text-white disabled:opacity-50"
          >
            Save profile
          </button>
        </div>
      ) : null}

      <div className="max-h-[24rem] space-y-2 overflow-auto pr-1">
        {users.length === 0 ? (
          <p className="text-sm text-black/65">No users match your search.</p>
        ) : (
          users.map((user) => (
            <div
              key={user.id}
              className="flex flex-col gap-3 rounded-xl border border-black/10 px-3 py-3 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="min-w-0">
                <p className="font-medium text-sm">{user.name}</p>
                <p className="truncate text-xs text-black/55">{user.email}</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-black/45">
                  {user.role} • {user.ageGroup}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => {
                    setEditing(user);
                    setEditName(user.name);
                    setEditAge(user.ageGroup || "adults");
                  }}
                  className="rounded-full border border-black/20 px-3 py-1 text-xs disabled:opacity-50"
                >
                  Edit
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void toggleRole(user)}
                  className="rounded-full border border-black/20 px-3 py-1 text-xs disabled:opacity-50"
                >
                  Make {user.role === "admin" ? "Customer" : "Admin"}
                </button>
                <button
                  type="button"
                  disabled={busy || user.email.toLowerCase() === currentUserEmail()}
                  onClick={() => void deleteUser(user)}
                  className="rounded-full border border-red-500/70 px-3 py-1 text-xs text-red-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </article>
  );
}
