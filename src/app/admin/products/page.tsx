"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useAdminProducts } from "@/context/AdminStore";
import { formatPrice } from "@/lib/format";
import { categories } from "@/lib/products";
import type { Category, Concentration, Gender, Product } from "@/lib/types";

export default function AdminProductsPage() {
  const {
    products,
    ready,
    updateProduct,
    deleteProduct,
    addProduct,
    resetToCatalog,
  } = useAdminProducts();
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Product | null>(null);
  const [adding, setAdding] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<Product | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const filtered = useMemo(() => {
    if (!query.trim()) return products;
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
    );
  }, [products, query]);

  if (!ready) {
    return <div className="h-96 bg-night-raised animate-pulse" aria-busy />;
  }

  return (
    <div className="space-y-7">
      <header className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-3xl font-medium">Products</h1>
          <p className="text-sm text-sand mt-1.5">
            {products.length} listings · edit prices, stock and availability.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => {
              resetToCatalog();
              notify("Catalog restored to defaults");
            }}
            className="btn-outline !py-3 !px-5 !text-[11px] cursor-pointer"
            title="Restore the original sample catalog"
          >
            <RotateCcw size={14} /> Reset
          </button>
          <button
            onClick={() => setAdding(true)}
            className="btn-gold !py-3 !px-6 !text-[11px] cursor-pointer"
          >
            <Plus size={15} /> Add Product
          </button>
        </div>
      </header>

      {/* Search */}
      <div className="relative max-w-md">
        <Search
          size={15}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-sand pointer-events-none"
        />
        <label htmlFor="admin-search" className="sr-only">
          Search products
        </label>
        <input
          id="admin-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or brand…"
          className="input-lux !pl-11 !py-3"
        />
      </div>

      {/* Table */}
      <div className="glass-card overflow-x-auto">
        <table className="w-full text-sm min-w-[860px]">
          <thead>
            <tr className="text-left text-[10px] tracking-[0.16em] uppercase text-sand border-b border-line">
              <th className="px-5 py-4 font-medium">Product</th>
              <th className="px-5 py-4 font-medium">Category</th>
              <th className="px-5 py-4 font-medium text-right">Price (from)</th>
              <th className="px-5 py-4 font-medium text-right">Stock</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr
                key={p.id}
                className="border-b border-line-soft/50 hover:bg-white/2 transition-colors"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-4">
                    <div className="relative h-14 w-11 shrink-0 overflow-hidden bg-night-raised">
                      <Image
                        src={p.image}
                        alt=""
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="line-clamp-1 text-ivory">{p.name}</p>
                      <p className="text-[11px] text-sand">{p.brand}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 text-ivory-muted">{p.category}</td>
                <td className="px-5 py-4 text-right tabular-nums">
                  {formatPrice(Math.min(...p.sizes.map((s) => s.price)))}
                </td>
                <td className="px-5 py-4 text-right">
                  <span
                    className={`tabular-nums ${
                      p.stock === 0
                        ? "text-red-400"
                        : p.stock <= 5
                          ? "text-amber-300"
                          : "text-ivory-muted"
                    }`}
                  >
                    {p.stock}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <button
                    onClick={() => {
                      const next =
                        (p as Product & { status?: string }).status === "archived"
                          ? "published"
                          : "archived";
                      updateProduct(p.id, {
                        ...( { status: next } as Partial<Product>),
                      });
                      notify(
                        next === "archived"
                          ? `${p.name} hidden from storefront`
                          : `${p.name} published`
                      );
                    }}
                    className={`cursor-pointer border px-3 py-1.5 text-[10px] tracking-[0.14em] uppercase transition-colors ${
                      (p as Product & { status?: string }).status === "archived"
                        ? "border-line-soft text-sand hover:border-gold/40"
                        : "border-emerald-500/40 text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/16"
                    }`}
                    title="Toggle storefront visibility"
                  >
                    {(p as Product & { status?: string }).status === "archived"
                      ? "Hidden"
                      : "Live"}
                  </button>
                </td>
                <td className="px-5 py-4">
                  <div className="flex justify-end gap-1">
                    <button
                      onClick={() => setEditing(p)}
                      className="p-2.5 text-ivory-muted hover:text-gold transition-colors cursor-pointer"
                      aria-label={`Edit ${p.name}`}
                    >
                      <Pencil size={15} strokeWidth={1.5} />
                    </button>
                    <button
                      onClick={() => setConfirmDelete(p)}
                      className="p-2.5 text-ivory-muted hover:text-red-400 transition-colors cursor-pointer"
                      aria-label={`Delete ${p.name}`}
                    >
                      <Trash2 size={15} strokeWidth={1.5} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-16 text-center text-sand">
                  No products match &ldquo;{query}&rdquo;
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Edit / Add modal */}
      <AnimatePresence>
        {(editing || adding) && (
          <ProductModal
            product={editing}
            onClose={() => {
              setEditing(null);
              setAdding(false);
            }}
            onSave={(data) => {
              if (editing) {
                updateProduct(editing.id, data);
                notify(`${data.name ?? editing.name} updated`);
              } else {
                const id = `dg-custom-${Date.now()}`;
                addProduct({
                  ...(data as Product),
                  id,
                  slug: id,
                  house: "arabian",
                  hoverImage: data.image ?? "",
                  rating: 5,
                  reviewCount: 0,
                  story: data.description ?? "",
                  notes: { top: [], heart: [], base: [] },
                  collection: "arabian-houses",
                });
                notify(`${data.name} added to catalog`);
              }
              setEditing(null);
              setAdding(false);
            }}
          />
        )}
      </AnimatePresence>

      {/* Delete confirmation */}
      <AnimatePresence>
        {confirmDelete && (
          <Modal onClose={() => setConfirmDelete(null)} title="Remove listing?">
            <p className="text-sm text-ivory-muted leading-relaxed mb-7">
              <span className="text-ivory">{confirmDelete.name}</span> by{" "}
              {confirmDelete.brand} will be removed from the catalog. This can be
              undone with <em>Reset</em>.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="btn-outline !py-3 !px-6 !text-[11px] cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteProduct(confirmDelete.id);
                  notify(`${confirmDelete.name} removed`);
                  setConfirmDelete(null);
                }}
                className="cursor-pointer bg-red-500/90 hover:bg-red-500 text-white text-[11px] font-semibold tracking-[0.14em] uppercase px-6 py-3 transition-colors"
              >
                Remove
              </button>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-6 right-6 z-[90] glass-card border-gold/40 px-5 py-3.5 flex items-center gap-3"
            role="status"
            aria-live="polite"
          >
            <Check size={15} className="text-gold" />
            <span className="text-sm">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Modals ── */

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <>
      <motion.div
        className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        role="dialog"
        aria-label={title}
        className="fixed z-[85] inset-x-4 top-[8svh] sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-[560px] max-h-[84svh] overflow-y-auto bg-night-soft border border-line p-7 sm:p-9"
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center justify-between mb-7">
          <h2 className="font-display text-xl">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 text-ivory-muted hover:text-gold transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </motion.div>
    </>
  );
}

function ProductModal({
  product,
  onClose,
  onSave,
}: {
  product: Product | null;
  onClose: () => void;
  onSave: (data: Partial<Product>) => void;
}) {
  const [form, setForm] = useState({
    name: product?.name ?? "",
    brand: product?.brand ?? "Lattafa",
    category: product?.category ?? "Oud",
    gender: product?.gender ?? "Unisex",
    concentration: product?.concentration ?? "Eau de Parfum",
    description: product?.description ?? "",
    price: product?.sizes[0]?.price ?? 500,
    ml: product?.sizes[0]?.ml ?? 100,
    stock: product?.stock ?? 10,
    image:
      product?.image ??
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1200&q=80",
    badge: product?.badge ?? "",
  });
  const [error, setError] = useState("");

  const save = () => {
    if (!form.name.trim()) return setError("Product name is required");
    if (form.price <= 0) return setError("Price must be greater than zero");
    if (form.stock < 0) return setError("Stock cannot be negative");
    const sizes = product
      ? product.sizes.map((s, i) =>
          i === 0 ? { ...s, price: Number(form.price) } : s
        )
      : [{ ml: Number(form.ml), price: Number(form.price) }];
    onSave({
      name: form.name,
      brand: form.brand,
      category: form.category as Category,
      gender: form.gender as Gender,
      concentration: form.concentration as Concentration,
      description: form.description,
      sizes,
      stock: Number(form.stock),
      image: form.image,
      badge: (form.badge || undefined) as Product["badge"],
    });
  };

  return (
    <Modal title={product ? `Edit — ${product.name}` : "Add Product"} onClose={onClose}>
      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="pm-name" className="label-lux">Name</label>
            <input
              id="pm-name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input-lux"
            />
          </div>
          <div>
            <label htmlFor="pm-brand" className="label-lux">Brand</label>
            <input
              id="pm-brand"
              value={form.brand}
              onChange={(e) => setForm({ ...form, brand: e.target.value })}
              className="input-lux"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
          <div>
            <label htmlFor="pm-category" className="label-lux">Family</label>
            <select
              id="pm-category"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as Category })}
              className="input-lux cursor-pointer"
            >
              {categories.map((c) => (
                <option key={c} value={c} className="bg-night-soft">{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="pm-gender" className="label-lux">For</label>
            <select
              id="pm-gender"
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value as Gender })}
              className="input-lux cursor-pointer"
            >
              {["Men", "Women", "Unisex"].map((g) => (
                <option key={g} value={g} className="bg-night-soft">{g}</option>
              ))}
            </select>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <label htmlFor="pm-conc" className="label-lux">Type</label>
            <select
              id="pm-conc"
              value={form.concentration}
              onChange={(e) =>
                setForm({ ...form, concentration: e.target.value as Concentration })
              }
              className="input-lux cursor-pointer"
            >
              {["Parfum", "Eau de Parfum", "Eau de Toilette", "Attar Oil"].map((c) => (
                <option key={c} value={c} className="bg-night-soft">{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-5">
          <div>
            <label htmlFor="pm-price" className="label-lux">Price ($)</label>
            <input
              id="pm-price"
              type="number"
              min={1}
              value={form.price}
              onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
              className="input-lux tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="pm-ml" className="label-lux">Size (ml)</label>
            <input
              id="pm-ml"
              type="number"
              min={1}
              value={form.ml}
              disabled={!!product}
              onChange={(e) => setForm({ ...form, ml: Number(e.target.value) })}
              className="input-lux tabular-nums disabled:opacity-50"
            />
          </div>
          <div>
            <label htmlFor="pm-stock" className="label-lux">Stock</label>
            <input
              id="pm-stock"
              type="number"
              min={0}
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
              className="input-lux tabular-nums"
            />
          </div>
        </div>

        <div>
          <label htmlFor="pm-desc" className="label-lux">Description</label>
          <textarea
            id="pm-desc"
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="input-lux resize-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[1fr_160px] gap-5">
          <div>
            <label htmlFor="pm-image" className="label-lux">Image URL</label>
            <input
              id="pm-image"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="input-lux text-xs"
            />
          </div>
          <div>
            <label htmlFor="pm-badge" className="label-lux">Badge</label>
            <select
              id="pm-badge"
              value={form.badge}
              onChange={(e) => setForm({ ...form, badge: e.target.value })}
              className="input-lux cursor-pointer"
            >
              <option value="" className="bg-night-soft">None</option>
              {["Bestseller", "New Arrival", "Exclusive", "Limited"].map((b) => (
                <option key={b} value={b} className="bg-night-soft">{b}</option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-400">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-3 pt-3">
          <button onClick={onClose} className="btn-outline !py-3 !px-6 !text-[11px] cursor-pointer">
            Cancel
          </button>
          <button onClick={save} className="btn-gold !py-3 !px-7 !text-[11px] cursor-pointer">
            {product ? "Save Changes" : "Add Product"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
