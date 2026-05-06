"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest, getToken } from "@/lib/api";
import { UserProfile } from "@/types";

export function ProfileView() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        if (!getToken()) {
          router.push("/auth");
          return;
        }

        const data = await apiRequest<{ user: UserProfile }>("/profile", { method: "GET" }, true);
        setProfile(data.user);
      } catch (error) {
        if (error instanceof Error && error.message === "Unauthorized.") {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setMessage("Session expired. Please log in again.");
          router.push("/auth");
          return;
        }
        setMessage(error instanceof Error ? error.message : "Unable to load profile.");
      }
    };

    void loadProfile();
  }, [router]);

  async function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!profile) return;

    try {
      const data = await apiRequest<{ user: UserProfile }>(
        "/profile",
        {
          method: "PUT",
          body: JSON.stringify({
            name: profile.name,
            ageGroup: profile.ageGroup,
            phone: profile.phone ?? "",
            address: profile.address ?? "",
          }),
        },
        true,
      );
      setProfile(data.user);
      setMessage("Profile updated successfully.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Update failed.");
    }
  }

  async function handleDelete() {
    try {
      await apiRequest("/profile", { method: "DELETE" }, true);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setProfile(null);
      setMessage("Profile deleted.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Delete failed.");
    }
  }

  if (!profile) {
    return (
      <div className="rounded-2xl border border-black/10 bg-white p-6">
        <p className="text-sm">{message || "Loading profile..."}</p>
      </div>
    );
  }

  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border border-black/10 bg-white p-6">
      <form className="space-y-3" onSubmit={handleUpdate}>
        <input
          value={profile.name}
          onChange={(event) => setProfile({ ...profile, name: event.target.value })}
          className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
          placeholder="Name"
        />
        <input
          value={profile.email}
          disabled
          className="w-full rounded-xl border border-black/10 bg-black/5 px-3 py-2 text-sm"
        />
        <select
          value={profile.ageGroup}
          onChange={(event) =>
            setProfile({ ...profile, ageGroup: event.target.value as UserProfile["ageGroup"] })
          }
          className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
        >
          <option value="adults">Adults</option>
          <option value="kids">Kids</option>
          <option value="teenagers">Teenagers</option>
          <option value="youth">Youth</option>
        </select>
        <input
          value={profile.phone ?? ""}
          onChange={(event) => setProfile({ ...profile, phone: event.target.value })}
          className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
          placeholder="Phone"
        />
        <textarea
          value={profile.address ?? ""}
          onChange={(event) => setProfile({ ...profile, address: event.target.value })}
          className="min-h-24 w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
          placeholder="Address"
        />
        <div className="flex gap-3">
          <button
            type="submit"
            className="rounded-full border border-black bg-black px-4 py-2 text-sm text-white"
          >
            Save Profile
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="rounded-full border border-red-500 px-4 py-2 text-sm text-red-600"
          >
            Delete Profile
          </button>
        </div>
      </form>
      {message ? <p className="mt-3 text-sm">{message}</p> : null}
    </section>
  );
}
