"use client";

import { useState } from "react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <section className="relative overflow-hidden rounded-3xl border border-black/10 bg-[#0f141c] px-6 py-12 text-white md:px-10 md:py-14">
      <div className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 left-10 h-48 w-48 rounded-full bg-[#9aaeff]/20 blur-3xl" />
      <div className="relative mx-auto max-w-2xl text-center">
        <p className="text-xs tracking-[0.35em] text-white/55">EDITORIAL LIST</p>
        <h2 className="mt-3 text-2xl font-semibold md:text-3xl">First access to drops and private sales.</h2>
        <p className="mt-2 text-sm text-white/70">
          Join the MONO list — no spam, only curated releases and one annual archive sale.
        </p>
        <form
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center"
          onSubmit={(event) => {
            event.preventDefault();
            if (!email.trim()) return;
            setSent(true);
            setEmail("");
          }}
        >
          <input
            type="email"
            required
            value={email}
            onChange={(event) => {
              setSent(false);
              setEmail(event.target.value);
            }}
            placeholder="Email address"
            className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/45 outline-none ring-white/30 focus:ring-2 sm:max-w-xs"
          />
          <button
            type="submit"
            className="rounded-full border border-white bg-white px-8 py-3 text-sm font-semibold text-[#0f141c] transition hover:bg-white/90"
          >
            {sent ? "You are on the list" : "Subscribe"}
          </button>
        </form>
        {sent ? (
          <p className="mt-3 text-xs text-emerald-300/90">
            Thanks — we will be in touch at the address you used.
          </p>
        ) : (
          <p className="mt-3 text-xs text-white/45">This demo does not store emails; wire to your ESP when ready.</p>
        )}
      </div>
    </section>
  );
}
