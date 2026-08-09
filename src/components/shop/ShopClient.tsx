"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { brands, categories, collections, products } from "@/lib/products";
import type { Product } from "@/lib/types";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating" | "name" | "discount";

const genders = ["Men", "Women", "Unisex"] as const;
const houseLabels: Record<string, string> = {
  designer: "Designer",
  niche: "Niche",
  arabian: "Arabian Houses",
};

const sortOptions: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "price-asc", label: "Price: Low to High" },
  { key: "price-desc", label: "Price: High to Low" },
  { key: "discount", label: "Biggest Savings" },
  { key: "rating", label: "Highest Rated" },
  { key: "name", label: "Alphabetical" },
];

function minPrice(p: Product) {
  return Math.min(...p.sizes.map((s) => s.price));
}

function maxDiscount(p: Product) {
  return Math.max(
    0,
    ...p.sizes.map((s) =>
      s.compareAt ? (s.compareAt - s.price) / s.compareAt : 0
    )
  );
}

export default function ShopClient({
  initialCategory,
  initialCollection,
  initialHouse,
}: {
  initialCategory?: string;
  initialCollection?: string;
  initialHouse?: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(
    initialCategory && (categories as readonly string[]).includes(initialCategory)
      ? initialCategory
      : null
  );
  const [gender, setGender] = useState<string | null>(null);
  const [brand, setBrand] = useState<string | null>(null);
  const [house, setHouse] = useState<string | null>(
    initialHouse && initialHouse in houseLabels ? initialHouse : null
  );
  const [collection, setCollection] = useState<string | null>(
    initialCollection ?? null
  );
  const [sort, setSort] = useState<SortKey>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          [...p.notes.top, ...p.notes.heart, ...p.notes.base].some((n) =>
            n.toLowerCase().includes(q)
          )
      );
    }
    if (category) list = list.filter((p) => p.category === category);
    if (gender) list = list.filter((p) => p.gender === gender);
    if (house) list = list.filter((p) => p.house === house);
    if (brand) list = list.filter((p) => p.brand === brand);
    if (collection) list = list.filter((p) => p.collection === collection);

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => minPrice(a) - minPrice(b));
        break;
      case "price-desc":
        list.sort((a, b) => minPrice(b) - minPrice(a));
        break;
      case "discount":
        list.sort((a, b) => maxDiscount(b) - maxDiscount(a));
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "name":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        list.sort(
          (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false)
        );
    }
    return list;
  }, [query, category, gender, house, brand, collection, sort]);

  const activeFilterCount = [category, gender, house, brand, collection].filter(
    Boolean
  ).length;

  const clearAll = () => {
    setCategory(null);
    setGender(null);
    setHouse(null);
    setBrand(null);
    setCollection(null);
    setQuery("");
  };

  const FilterGroups = (
    <>
      <FilterGroup label="Fragrance Family">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Chip
              key={c}
              active={category === c}
              onClick={() => setCategory(category === c ? null : c)}
            >
              {c}
            </Chip>
          ))}
        </div>
      </FilterGroup>
      <FilterGroup label="For">
        <div className="flex flex-wrap gap-2">
          {genders.map((g) => (
            <Chip
              key={g}
              active={gender === g}
              onClick={() => setGender(gender === g ? null : g)}
            >
              {g}
            </Chip>
          ))}
        </div>
      </FilterGroup>
      <FilterGroup label="House Type">
        <div className="flex flex-wrap gap-2">
          {Object.entries(houseLabels).map(([key, label]) => (
            <Chip
              key={key}
              active={house === key}
              onClick={() => setHouse(house === key ? null : key)}
            >
              {label}
            </Chip>
          ))}
        </div>
      </FilterGroup>
      <FilterGroup label="Brand">
        <div className="relative">
          <label htmlFor="brand-select" className="sr-only">
            Filter by brand
          </label>
          <select
            id="brand-select"
            value={brand ?? ""}
            onChange={(e) => setBrand(e.target.value || null)}
            className="input-lux !py-2.5 appearance-none cursor-pointer text-sm !pr-9"
          >
            <option value="" className="bg-night-soft">
              All brands
            </option>
            {brands.map((b) => (
              <option key={b} value={b} className="bg-night-soft">
                {b}
              </option>
            ))}
          </select>
          <ChevronDown
            size={13}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sand pointer-events-none"
          />
        </div>
      </FilterGroup>
      <FilterGroup label="Collection">
        <div className="flex flex-wrap gap-2">
          {collections.map((c) => (
            <Chip
              key={c.slug}
              active={collection === c.slug}
              onClick={() =>
                setCollection(collection === c.slug ? null : c.slug)
              }
            >
              {c.name.replace("The ", "").replace(" Collection", "")}
            </Chip>
          ))}
        </div>
      </FilterGroup>
    </>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24">
      {/* Toolbar */}
      <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between mb-10 sticky top-20 z-30 glass py-4 -mx-4 px-4 sm:-mx-6 sm:px-6 border-b border-line-soft">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-sand pointer-events-none"
          />
          <label htmlFor="shop-search" className="sr-only">
            Search fragrances
          </label>
          <input
            id="shop-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, house or note…"
            className="input-lux !pl-11 !py-3"
          />
        </div>

        <div className="flex items-center gap-3">
          {/* Mobile filter toggle */}
          <button
            onClick={() => setFiltersOpen(true)}
            className="lg:hidden btn-outline !py-3 !px-5 relative"
            aria-label="Open filters"
          >
            <SlidersHorizontal size={15} />
            Filters
            {activeFilterCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-night text-[10px] font-bold">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Sort */}
          <div className="relative">
            <label htmlFor="shop-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="shop-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="input-lux !py-3 !pr-10 appearance-none cursor-pointer text-sm"
            >
              {sortOptions.map((o) => (
                <option key={o.key} value={o.key} className="bg-night-soft">
                  {o.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-sand pointer-events-none"
            />
          </div>

          <p className="hidden sm:block text-xs text-sand tabular-nums whitespace-nowrap">
            {filtered.length} of {products.length}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block space-y-8 self-start sticky top-44" aria-label="Product filters">
          {activeFilterCount > 0 && (
            <button
              onClick={clearAll}
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-gold hover:text-gold-bright transition-colors cursor-pointer"
            >
              <X size={12} /> Clear all filters
            </button>
          )}
          {FilterGroups}
        </aside>

        {/* Grid */}
        <div>
          {filtered.length === 0 ? (
            <div className="text-center py-28 border border-dashed border-line">
              <p className="font-display text-2xl mb-3">Nothing matches — yet</p>
              <p className="text-sm text-ivory-muted mb-7 max-w-sm mx-auto">
                Try a different note, house or family. Or ask our concierge — if
                it exists, we can find it.
              </p>
              <button onClick={clearAll} className="btn-outline cursor-pointer">
                Clear Filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-2 xl:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-6"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((product, i) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.5,
                      delay: Math.min(i * 0.04, 0.4),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <ProductCard product={product} priority={i < 6} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile filter sheet */}
      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFiltersOpen(false)}
            />
            <motion.div
              className="fixed bottom-0 left-0 right-0 z-[70] bg-night-soft border-t border-line rounded-t-2xl p-6 pb-10 max-h-[80svh] overflow-y-auto lg:hidden"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              role="dialog"
              aria-label="Filters"
            >
              <div className="flex items-center justify-between mb-7">
                <h2 className="font-display text-xl">Filters</h2>
                <button
                  onClick={() => setFiltersOpen(false)}
                  className="p-2 text-ivory-muted hover:text-gold cursor-pointer"
                  aria-label="Close filters"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="space-y-8">{FilterGroups}</div>
              <div className="grid grid-cols-2 gap-3 mt-9">
                <button onClick={clearAll} className="btn-outline !py-3.5 cursor-pointer">
                  Clear All
                </button>
                <button
                  onClick={() => setFiltersOpen(false)}
                  className="btn-gold !py-3.5 cursor-pointer"
                >
                  Show {filtered.length}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset>
      <legend className="eyebrow !text-[10px] mb-4">{label}</legend>
      {children}
    </fieldset>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`px-3.5 py-2 text-xs tracking-wide border transition-all duration-300 cursor-pointer ${
        active
          ? "border-gold bg-gold/12 text-gold-bright"
          : "border-line-soft text-ivory-muted hover:border-gold/50 hover:text-ivory"
      }`}
    >
      {children}
    </button>
  );
}
