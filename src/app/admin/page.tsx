import { AdminDashboard } from "@/components/admin/admin-dashboard";

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-black/10 bg-white px-6 py-8">
        <p className="text-xs uppercase tracking-[0.25em] text-black/55">Admin</p>
        <h1 className="mt-3 text-3xl font-semibold">Dashboard</h1>
        <p className="mt-2 text-sm text-black/65">
          Manage catalog health, monitor users, and track overall store activity.
        </p>
      </section>
      <AdminDashboard />
    </div>
  );
}
