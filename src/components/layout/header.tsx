"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { signOut } from "next-auth/react";
import { useCart } from "@/components/providers/cart-provider";
import { syncProfileToLocalStorage } from "@/lib/api";

export function Header() {
  const { items } = useCart();
  const [token, setToken] = useState("");
  const [isClient, setIsClient] = useState(false);
  const [theme, setTheme] = useState<"classic" | "cool">("classic");
  const [menuOpen, setMenuOpen] = useState(false);

  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "cool" || savedTheme === "classic") {
      setTheme(savedTheme);
    }

    const readAuthFromStorage = () => {
      setToken(localStorage.getItem("token") ?? "");
    };

    const refreshAuth = async () => {
      readAuthFromStorage();
      if (localStorage.getItem("token")) {
        await syncProfileToLocalStorage();
        readAuthFromStorage();
      }
    };

    const onAuthChanged = () => {
      void refreshAuth();
    };

    setIsClient(true);
    void refreshAuth();
    window.addEventListener("storage", readAuthFromStorage);
    window.addEventListener("auth-changed", onAuthChanged);
    return () => {
      window.removeEventListener("storage", readAuthFromStorage);
      window.removeEventListener("auth-changed", onAuthChanged);
    };
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (theme === "cool") {
      html.setAttribute("data-theme", "cool");
    } else {
      html.removeAttribute("data-theme");
    }
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", theme);
    }
  }, [theme]);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-black/10 backdrop-blur ${
        theme === "cool" ? "bg-[#edf3ff]/95" : "bg-[#f8f6f1]/95"
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold tracking-[0.28em]">
          MONO STORE
        </Link>
        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          className="rounded-md border border-black/20 px-2 py-1 text-xs md:hidden"
        >
          Menu
        </button>
        <nav
          className={`${
            menuOpen ? "flex" : "hidden"
          } absolute left-0 top-full w-full flex-col gap-4 border-b border-black/10 px-6 py-4 text-sm font-medium text-black/80 md:static md:flex md:w-auto md:flex-row md:items-center md:border-none md:bg-transparent md:p-0 ${
            theme === "cool" ? "bg-[#edf3ff]" : "bg-[#f8f6f1]"
          }`}
        >
          <Link href="/" className="hover:text-black">
            Home
          </Link>
          <Link href="/products" className="hover:text-black">
            Shop
          </Link>
          <details className="group relative">
            <summary className="list-none cursor-pointer hover:text-black">Category</summary>
            <div className="mt-2 flex flex-col gap-2 rounded-xl border border-black/10 bg-white p-3 text-sm md:absolute md:left-0 md:top-full md:min-w-40 md:shadow-sm">
              <Link href="/category/adults" className="hover:text-black">
                Adults
              </Link>
              <Link href="/category/kids" className="text-black/80 hover:text-black">
                Kids
              </Link>
              <Link href="/category/teenagers" className="text-black/80 hover:text-black">
                Teenagers
              </Link>
              <Link href="/category/youth" className="text-black/80 hover:text-black">
                Youth
              </Link>
            </div>
          </details>
          <Link href="/cart" className="hover:text-black">
            Cart
          </Link>
          {isClient && token ? (
            <Link href="/profile" className="hover:text-black">
              Profile
            </Link>
          ) : null}
          {isClient && token ? (
            <Link href="/admin" className="hover:text-black">
              Admin
            </Link>
          ) : null}
          {!isClient ? (
            <span className="text-black/70">Account</span>
          ) : !token ? (
            <Link href="/auth" className="hover:text-black">
              Login
            </Link>
          ) : (
            <button
              type="button"
              onClick={async () => {
                await signOut({ redirect: false });
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                setToken("");
                window.dispatchEvent(new Event("auth-changed"));
              }}
              className="cursor-pointer hover:text-black"
            >
              Logout
            </button>
          )}
          <button
            type="button"
            onClick={() => setTheme((current) => (current === "classic" ? "cool" : "classic"))}
            className={`ml-1 inline-flex h-9 w-9 items-center justify-center rounded-xl border shadow-sm transition ${
              theme === "cool"
                ? "border-indigo-300 bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
                : "border-black/15 bg-white text-black/65 hover:border-black/35"
            }`}
            aria-label={theme === "cool" ? "Switch to classic theme" : "Switch to cool theme"}
            title={theme === "cool" ? "Cool theme on" : "Classic theme on"}
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className={`h-4 w-4 ${theme === "cool" ? "text-indigo-700" : "text-black/65"}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="4.2" />
              <path d="M12 2.5v2.2M12 19.3v2.2M21.5 12h-2.2M4.7 12H2.5M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6M18.9 18.9l-1.6-1.6M6.7 6.7L5.1 5.1" />
            </svg>
          </button>
          <Link
            href="/cart"
            className="inline-flex items-center gap-1 rounded-full border border-black/20 bg-white px-3 py-1 text-xs text-black md:ml-2"
          >
            <span aria-hidden>🛍️</span>
            <span>({cartCount})</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
