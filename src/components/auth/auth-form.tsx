"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { apiRequest } from "@/lib/api";
import { Category } from "@/types";

type Mode = "login" | "register";

export function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [ageGroup, setAgeGroup] = useState<Category>("adults");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const path = mode === "login" ? "/auth/login" : "/auth/register";
    const payload =
      mode === "login" ? { email, password } : { name, email, password, ageGroup };

    try {
      const data = await apiRequest<{ token: string; user: unknown }>(path, {
        method: "POST",
        body: JSON.stringify(payload),
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      window.dispatchEvent(new Event("auth-changed"));
      setMessage(`${mode === "login" ? "Logged in" : "Account created"} successfully.`);
      router.push("/products");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Authentication failed.");
    }
  }

  return (
    <section className="mx-auto w-full max-w-md rounded-2xl border border-black/10 bg-white p-6">
      <div className="mb-4 flex gap-2">
        <button
          type="button"
          onClick={() => setMode("login")}
          className={`rounded-full px-4 py-2 text-sm ${
            mode === "login" ? "bg-black text-white" : "border border-black/20"
          }`}
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => setMode("register")}
          className={`rounded-full px-4 py-2 text-sm ${
            mode === "register" ? "bg-black text-white" : "border border-black/20"
          }`}
        >
          Register
        </button>
      </div>

      <form className="space-y-3" onSubmit={onSubmit}>
        {mode === "register" ? (
          <>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Full name"
              className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
            />
            <select
              value={ageGroup}
              onChange={(event) => setAgeGroup(event.target.value as Category)}
              className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
            >
              <option value="adults">Adults</option>
              <option value="kids">Kids</option>
              <option value="teenagers">Teenagers</option>
              <option value="youth">Youth</option>
            </select>
          </>
        ) : null}
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email"
          className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
        />
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Password"
          className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="w-full rounded-full border border-black bg-black px-4 py-2 text-sm text-white"
        >
          {mode === "login" ? "Sign In" : "Create Account"}
        </button>
      </form>
      <div className="my-4 flex items-center gap-3">
        <div className="h-px flex-1 bg-black/10" />
        <span className="text-xs uppercase tracking-[0.15em] text-black/45">or</span>
        <div className="h-px flex-1 bg-black/10" />
      </div>
      <button
        type="button"
        onClick={() =>
          signIn(
            "google",
            { callbackUrl: "/auth/google-success" },
            { prompt: "select_account" },
          )
        }
        className="block w-full rounded-full border border-black/20 bg-white px-4 py-2 text-center text-sm text-black transition hover:border-black"
      >
        Continue with Google
      </button>

      {message ? <p className="mt-3 text-sm">{message}</p> : null}
    </section>
  );
}
