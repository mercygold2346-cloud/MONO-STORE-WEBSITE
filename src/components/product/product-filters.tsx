"use client";

type Filters = {
  category: string;
  query: string;
  minPrice: number;
  maxPrice: number;
};

interface ProductFiltersProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

export function ProductFilters({ filters, onChange }: ProductFiltersProps) {
  return (
    <section className="grid gap-4 rounded-2xl border border-black/10 bg-white p-4 md:grid-cols-4">
      <select
        value={filters.category}
        onChange={(event) => onChange({ ...filters, category: event.target.value })}
        className="rounded-xl border border-black/15 px-3 py-2 text-sm"
      >
        <option value="all">All Categories</option>
        <option value="kids">Kids</option>
        <option value="teenagers">Teenagers</option>
        <option value="youth">Youth</option>
        <option value="adults">Adults</option>
      </select>
      <input
        value={filters.query}
        onChange={(event) => onChange({ ...filters, query: event.target.value })}
        placeholder="Search products"
        className="rounded-xl border border-black/15 px-3 py-2 text-sm"
      />
      <input
        type="number"
        value={filters.minPrice}
        onChange={(event) =>
          onChange({ ...filters, minPrice: Number(event.target.value || 0) })
        }
        placeholder="Min price"
        className="rounded-xl border border-black/15 px-3 py-2 text-sm"
      />
      <input
        type="number"
        value={filters.maxPrice}
        onChange={(event) =>
          onChange({ ...filters, maxPrice: Number(event.target.value || 10000) })
        }
        placeholder="Max price"
        className="rounded-xl border border-black/15 px-3 py-2 text-sm"
      />
    </section>
  );
}
