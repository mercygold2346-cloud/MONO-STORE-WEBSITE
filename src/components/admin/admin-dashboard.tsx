"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AdminProductsManager } from "@/components/admin/admin-products-manager";
import { AdminUsersManager } from "@/components/admin/admin-users-manager";
import { apiRequest, getToken, syncProfileToLocalStorage } from "@/lib/api";

type AdminOverview = {
  stats: { users: number; products: number; carts: number };
  recentProducts: Array<{ id: string; name: string; price: number; category: string }>;
};

type AdminProduct = {
  id: string;
  name: string;
  price: number;
  category: string;
  images: string[];
  description: string;
  isFeatured: boolean;
};

type AdminUser = {
  id: string;
  name: string;
  email: string;
  ageGroup: string;
  role: "customer" | "admin";
};

type AdminCart = {
  id: string;
  userEmail: string;
  totalItems: number;
  totalPrice: number;
};

type AdminAnalytics = {
  totals: {
    totalRevenue: number;
    ordersCount: number;
    customers: number;
    conversionRate: number;
  };
  salesTrend: {
    sevenDay: number;
    thirtyDay: number;
  };
  ordersByCategory: Array<{ key: string; label: string; count: number }>;
  topProducts: Array<{ id: string; name: string; category: string; stock: number }>;
  recentOrders: Array<{ id: string; userEmail: string; totalItems: number; totalPrice: number }>;
  lowStockAlerts: Array<{ id: string; name: string; stock: number; reorderLevel: number }>;
  failedPayments: Array<{ id: string; userEmail: string; totalPrice: number }>;
};

export function AdminDashboard() {
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [carts, setCarts] = useState<AdminCart[]>([]);
  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null);
  const [message, setMessage] = useState("Loading dashboard...");
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  async function loadAdminData() {
    setIsLoading(true);
    try {
      const [overviewResult, productsResult, usersResult, cartsResult, analyticsResult] = await Promise.allSettled([
        apiRequest<AdminOverview>("/admin/overview", { method: "GET" }, true),
        apiRequest<{ products: AdminProduct[] }>("/admin/products", { method: "GET" }, true),
        apiRequest<{ users: AdminUser[] }>("/admin/users", { method: "GET" }, true),
        apiRequest<{ carts: AdminCart[] }>("/admin/carts", { method: "GET" }, true),
        apiRequest<AdminAnalytics>("/admin/analytics", { method: "GET" }, true),
      ]);
      const nextIssues: string[] = [];

      if (overviewResult.status === "fulfilled") {
        setOverview(overviewResult.value);
      } else {
        nextIssues.push("overview");
      }
      if (productsResult.status === "fulfilled") {
        setProducts(productsResult.value.products ?? []);
      } else {
        nextIssues.push("products");
        setProducts([]);
      }
      if (usersResult.status === "fulfilled") {
        setUsers(usersResult.value.users ?? []);
      } else {
        nextIssues.push("users");
        setUsers([]);
      }
      if (cartsResult.status === "fulfilled") {
        setCarts(cartsResult.value.carts ?? []);
      } else {
        nextIssues.push("carts");
        setCarts([]);
      }
      if (analyticsResult.status === "fulfilled") {
        setAnalytics(analyticsResult.value);
      } else {
        nextIssues.push("orders/inventory");
        setAnalytics(null);
      }

      setMessage(
        nextIssues.length === 0
          ? ""
          : `Some data could not load (${nextIssues.join(", ")}). Showing available sections.`,
      );
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    (async () => {
      if (!getToken()) {
        setMessage("Admin access only. Sign in first.");
        setIsLoading(false);
        return;
      }

      await syncProfileToLocalStorage();
      if (cancelled) return;

      const userRaw = typeof window !== "undefined" ? localStorage.getItem("user") : null;
      const user = userRaw ? (JSON.parse(userRaw) as { role?: string }) : null;

      if (user?.role !== "admin") {
        setMessage("Admin access only. Your account needs role admin in Supabase (users table), then refresh this page.");
        setIsLoading(false);
        return;
      }

      loadAdminData()
        .catch((error) => {
          setMessage(error instanceof Error ? error.message : "Unable to load admin dashboard.");
        });
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const featuredProductsCount = useMemo(
    () => products.filter((product) => product.isFeatured).length,
    [products],
  );
  const adminUsersCount = useMemo(() => users.filter((user) => user.role === "admin").length, [users]);
  const averageCartValue = useMemo(() => {
    if (carts.length === 0) return 0;
    const totalValue = carts.reduce((sum, cart) => sum + cart.totalPrice, 0);
    return totalValue / carts.length;
  }, [carts]);
  const normalizedSearch = search.trim().toLowerCase();
  const filteredProducts = useMemo(() => {
    if (!normalizedSearch) return products;
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch),
    );
  }, [products, normalizedSearch]);
  const filteredUsers = useMemo(() => {
    if (!normalizedSearch) return users;
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(normalizedSearch) ||
        user.email.toLowerCase().includes(normalizedSearch) ||
        user.role.toLowerCase().includes(normalizedSearch),
    );
  }, [users, normalizedSearch]);
  const filteredCarts = useMemo(() => {
    if (!normalizedSearch) return carts;
    return carts.filter((cart) => cart.userEmail.toLowerCase().includes(normalizedSearch));
  }, [carts, normalizedSearch]);
  const totalRevenue = useMemo(() => {
    if (analytics) return Number(analytics.totals.totalRevenue ?? 0);
    return carts.reduce((sum, cart) => sum + Number(cart.totalPrice ?? 0), 0);
  }, [analytics, carts]);
  const ordersCount = useMemo(() => {
    if (analytics) return Number(analytics.totals.ordersCount ?? 0);
    return carts.filter((cart) => cart.totalItems > 0).length;
  }, [analytics, carts]);
  const conversionRate = useMemo(() => {
    if (analytics) return Number(analytics.totals.conversionRate ?? 0);
    if (!overview?.stats.users) return 0;
    return (ordersCount / overview.stats.users) * 100;
  }, [analytics, ordersCount, overview?.stats.users]);
  const categoryDistribution = useMemo(() => {
    if (analytics) {
      const max = Math.max(1, ...analytics.ordersByCategory.map((item) => item.count));
      return analytics.ordersByCategory.map((item) => ({
        key: item.key,
        label: item.label,
        count: item.count,
        pct: Math.round((item.count / max) * 100),
      }));
    }
    const buckets = [
      { key: "adults", label: "Adults", count: 0 },
      { key: "kids", label: "Kids", count: 0 },
      { key: "teenagers", label: "Teenagers", count: 0 },
      { key: "youth", label: "Youth", count: 0 },
    ];
    for (const product of filteredProducts) {
      const found = buckets.find((bucket) => bucket.key === String(product.category).toLowerCase());
      if (found) found.count += 1;
    }
    const max = Math.max(1, ...buckets.map((item) => item.count));
    return buckets.map((item) => ({ ...item, pct: Math.round((item.count / max) * 100) }));
  }, [analytics, filteredProducts]);
  const topProducts = useMemo(
    () => {
      if (analytics) {
        return analytics.topProducts.map((product) => ({
          id: product.id,
          name: `${product.name} (stock ${product.stock})`,
          category: product.category,
          price: 0,
          images: [],
          description: "",
          isFeatured: false,
        }));
      }
      return [...filteredProducts]
        .sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.price - a.price)
        .slice(0, 5);
    },
    [analytics, filteredProducts],
  );
  const recentOrders = useMemo(() => {
    if (analytics) return analytics.recentOrders;
    return filteredCarts.slice(0, 6);
  }, [analytics, filteredCarts]);
  const lowStockAlerts = useMemo(
    () => {
      if (analytics) {
        return analytics.lowStockAlerts.map((item) => ({
          id: item.id,
          name: `${item.name} (${item.stock}/${item.reorderLevel})`,
        }));
      }
      return filteredProducts
        .filter((product) => !Array.isArray(product.images) || product.images.length < 2)
        .slice(0, 4)
        .map((product) => ({ id: product.id, name: product.name }));
    },
    [analytics, filteredProducts],
  );
  const abandonedCarts = useMemo(() => {
    if (analytics) return analytics.failedPayments;
    return filteredCarts.filter((cart) => cart.totalItems > 0).slice(0, 6);
  }, [analytics, filteredCarts]);

  async function clearCart(userEmail: string) {
    await apiRequest(`/admin/carts?userEmail=${encodeURIComponent(userEmail)}`, { method: "DELETE" }, true);
    await loadAdminData();
  }

  if (!overview || isLoading) {
    return (
      <section className="rounded-2xl border border-black/10 bg-white p-6">
        <p className="text-sm text-black/70">{message}</p>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <article className="rounded-2xl border border-black/10 bg-white p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="text-xs uppercase tracking-[0.2em] text-black/55">Admin Workspace</p>
          <div className="flex flex-col gap-2 md:flex-row">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-full border border-black/15 px-3 py-1 text-xs md:w-72"
              placeholder="Search products, users, carts..."
            />
            <button
              type="button"
              onClick={() => {
                loadAdminData().catch((error) => {
                  setMessage(error instanceof Error ? error.message : "Unable to refresh admin data.");
                });
              }}
              className="rounded-full border border-black/20 px-3 py-1 text-xs"
            >
              Refresh Data
            </button>
          </div>
        </div>
        {message ? <p className="mt-2 text-xs text-black/70">{message}</p> : null}
      </article>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-2xl border border-black/10 bg-white p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-black/55">Total Revenue</p>
          <p className="mt-2 text-3xl font-semibold">${totalRevenue.toFixed(2)}</p>
          <p className="mt-1 text-xs text-black/55">From active carts/orders snapshot</p>
        </article>
        <article className="rounded-2xl border border-black/10 bg-white p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-black/55">Orders</p>
          <p className="mt-2 text-3xl font-semibold">{ordersCount}</p>
          <p className="mt-1 text-xs text-black/55">Carts containing at least 1 item</p>
        </article>
        <article className="rounded-2xl border border-black/10 bg-white p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-black/55">Customers</p>
          <p className="mt-2 text-3xl font-semibold">{overview.stats.users}</p>
          <p className="mt-1 text-xs text-black/55">Registered users</p>
        </article>
        <article className="rounded-2xl border border-black/10 bg-white p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-black/55">Conversion Rate</p>
          <p className="mt-2 text-3xl font-semibold">{conversionRate.toFixed(1)}%</p>
          <p className="mt-1 text-xs text-black/55">Orders vs total customers</p>
        </article>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-black/10 bg-white p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-black/55">Admin Accounts</p>
          <p className="mt-2 text-3xl font-semibold">{adminUsersCount}</p>
        </article>
        <article className="rounded-2xl border border-black/10 bg-white p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-black/55">Featured Products</p>
          <p className="mt-2 text-3xl font-semibold">{featuredProductsCount}</p>
        </article>
        <article className="rounded-2xl border border-black/10 bg-white p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-black/55">Avg Cart Value</p>
          <p className="mt-2 text-3xl font-semibold">${averageCartValue.toFixed(2)}</p>
        </article>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <article className="rounded-2xl border border-black/10 bg-white p-5 xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Sales Trend (7/30)</h2>
            <span className="text-xs text-black/55">Visual estimate</span>
          </div>
          <div className="space-y-3">
            {[
              { label: "Last 7 days", value: analytics?.salesTrend.sevenDay ?? totalRevenue * 0.32 },
              { label: "Last 30 days", value: analytics?.salesTrend.thirtyDay ?? totalRevenue },
            ].map((point) => (
              <div key={point.label}>
                <div className="mb-1 flex items-center justify-between text-xs text-black/60">
                  <span>{point.label}</span>
                  <span>${point.value.toFixed(2)}</span>
                </div>
                <div className="h-2 rounded-full bg-black/10">
                  <div
                    className="h-2 rounded-full bg-black"
                    style={{ width: `${Math.min(100, (point.value / Math.max(totalRevenue, 1)) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-black/10 bg-white p-5">
          <h2 className="text-xl font-semibold">Orders By Category</h2>
          <div className="mt-4 space-y-3">
            {categoryDistribution.map((category) => (
              <div key={category.key}>
                <div className="mb-1 flex items-center justify-between text-xs text-black/60">
                  <span>{category.label}</span>
                  <span>{category.count}</span>
                </div>
                <div className="h-2 rounded-full bg-black/10">
                  <div className="h-2 rounded-full bg-black/80" style={{ width: `${category.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <article className="rounded-2xl border border-black/10 bg-white p-5 xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Top Products</h2>
            <Link href="/products" className="text-sm underline">
              View storefront
            </Link>
          </div>
          {topProducts.length === 0 ? (
            <p className="text-sm text-black/65">No products available yet.</p>
          ) : (
            <div className="space-y-2">
              {topProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between rounded-xl border border-black/10 px-3 py-2"
                >
                  <div>
                    <p className="text-sm font-medium">{product.name}</p>
                    <p className="text-xs text-black/55">{product.category}</p>
                  </div>
                  <p className="text-sm font-semibold">{analytics ? "Inventory" : `$${product.price}`}</p>
                </div>
              ))}
            </div>
          )}
        </article>

        <article className="rounded-2xl border border-black/10 bg-white p-5">
          <h2 className="text-xl font-semibold">Admin Actions</h2>
          <div className="mt-4 grid gap-2">
            <button
              type="button"
              className="rounded-xl border border-black/15 px-3 py-2 text-left text-sm hover:bg-black/5"
              onClick={() => document.getElementById("admin-add-product")?.scrollIntoView({ behavior: "smooth" })}
            >
              Add product
            </button>
            <button
              type="button"
              className="rounded-xl border border-black/15 px-3 py-2 text-left text-sm hover:bg-black/5"
              onClick={() => document.getElementById("admin-manage-users")?.scrollIntoView({ behavior: "smooth" })}
            >
              Manage users
            </button>
            <button
              type="button"
              className="rounded-xl border border-black/15 px-3 py-2 text-left text-sm hover:bg-black/5"
              onClick={() => {
                const csv = filteredProducts
                  .map((p) => `${p.id},${p.name.replaceAll(",", " ")},${p.category},${p.price}`)
                  .join("\n");
                const blob = new Blob([`id,name,category,price\n${csv}`], { type: "text/csv;charset=utf-8;" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "admin-products-report.csv";
                a.click();
                URL.revokeObjectURL(url);
              }}
            >
              Export reports
            </button>
            <button
              type="button"
              className="rounded-xl border border-black/15 px-3 py-2 text-left text-sm hover:bg-black/5"
              onClick={() => setMessage("Promotions module: coming next.")}
            >
              Promotions/coupons
            </button>
          </div>
        </article>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <article className="rounded-2xl border border-black/10 bg-white p-5 xl:col-span-2">
          <h2 className="text-xl font-semibold">Recent Orders</h2>
          {recentOrders.length === 0 ? (
            <p className="mt-3 text-sm text-black/65">No recent orders found.</p>
          ) : (
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-sm">
                <thead className="text-xs uppercase tracking-[0.14em] text-black/50">
                  <tr>
                    <th className="py-2">Customer</th>
                    <th className="py-2">Items</th>
                    <th className="py-2">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-t border-black/10">
                      <td className="py-2">{order.userEmail}</td>
                      <td className="py-2">{order.totalItems}</td>
                      <td className="py-2">${order.totalPrice.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </article>

        <article className="space-y-4 rounded-2xl border border-black/10 bg-white p-5">
          <div>
            <h2 className="text-lg font-semibold">Low-Stock Alerts</h2>
            {lowStockAlerts.length === 0 ? (
              <p className="mt-2 text-sm text-black/65">No low-stock alerts. Inventory tracking healthy.</p>
            ) : (
              <ul className="mt-2 space-y-2 text-sm">
                {lowStockAlerts.map((item) => (
                  <li key={item.id} className="rounded-lg border border-black/10 px-3 py-2">
                    {item.name}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <h3 className="text-base font-semibold">Abandoned Carts</h3>
            {abandonedCarts.length === 0 ? (
              <p className="mt-2 text-sm text-black/65">No abandoned carts detected.</p>
            ) : (
              <ul className="mt-2 space-y-2 text-sm">
                {abandonedCarts.map((cart) => (
                  <li key={cart.id} className="rounded-lg border border-black/10 px-3 py-2">
                    {cart.userEmail} - ${Number(cart.totalPrice).toFixed(2)}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </article>
      </div>

      <div id="admin-add-product">
        <AdminProductsManager
          products={filteredProducts}
          onReload={loadAdminData}
          onNotify={(msg) => setMessage(msg)}
        />
      </div>

      <div id="admin-manage-users">
        <AdminUsersManager
          users={filteredUsers}
          onReload={loadAdminData}
          onNotify={(msg) => setMessage(msg)}
        />
      </div>

      <article className="space-y-2 rounded-2xl border border-black/10 bg-white p-5">
        <h2 className="text-xl font-semibold">Cart Moderation</h2>
        <div className="max-h-80 space-y-2 overflow-auto pr-1">
          {filteredCarts.length === 0 ? (
            <p className="text-sm text-black/65">No carts match your search.</p>
          ) : (
            filteredCarts.map((cart) => (
              <div
                key={cart.id}
                className="flex items-center justify-between rounded-xl border border-black/10 px-3 py-2"
              >
                <div>
                  <p className="text-sm font-medium">{cart.userEmail}</p>
                  <p className="text-xs text-black/55">
                    Items: {cart.totalItems} • Total: ${cart.totalPrice.toFixed(2)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    clearCart(cart.userEmail).catch((error) => {
                      setMessage(error instanceof Error ? error.message : "Unable to clear cart.");
                    });
                  }}
                  className="rounded-full border border-red-500 px-3 py-1 text-xs text-red-600"
                >
                  Clear Cart
                </button>
              </div>
            ))
          )}
        </div>
      </article>
    </section>
  );
}
