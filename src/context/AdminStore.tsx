"use client";

import { useCallback, useEffect, useState } from "react";
import { products as catalog } from "@/lib/products";
import { generateOrders, type AdminOrder } from "@/lib/adminData";
import type { Product } from "@/lib/types";

const PRODUCTS_KEY = "dg-admin-products-v1";
const ORDERS_KEY = "dg-admin-orders-v1";

/**
 * Sample-mode admin store: products and orders are seeded from the static
 * catalog into localStorage so the owner dashboard is fully interactive
 * without a backend. Swapping in real API calls later means replacing the
 * bodies of these callbacks only.
 */
export function useAdminProducts() {
  const [items, setItems] = useState<Product[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PRODUCTS_KEY);
      setItems(raw ? JSON.parse(raw) : catalog);
    } catch {
      setItems(catalog);
    }
    setReady(true);
  }, []);

  const persist = useCallback((next: Product[]) => {
    setItems(next);
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(next));
  }, []);

  const updateProduct = useCallback(
    (id: string, patch: Partial<Product>) => {
      setItems((prev) => {
        const next = prev.map((p) => (p.id === id ? { ...p, ...patch } : p));
        localStorage.setItem(PRODUCTS_KEY, JSON.stringify(next));
        return next;
      });
    },
    []
  );

  const deleteProduct = useCallback((id: string) => {
    setItems((prev) => {
      const next = prev.filter((p) => p.id !== id);
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const addProduct = useCallback((product: Product) => {
    setItems((prev) => {
      const next = [product, ...prev];
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const resetToCatalog = useCallback(() => persist(catalog), [persist]);

  return {
    products: items,
    ready,
    updateProduct,
    deleteProduct,
    addProduct,
    resetToCatalog,
  };
}

export function useAdminOrders() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      setOrders(raw ? JSON.parse(raw) : generateOrders());
    } catch {
      setOrders(generateOrders());
    }
    setReady(true);
  }, []);

  const updateOrderStatus = useCallback(
    (id: string, status: AdminOrder["status"]) => {
      setOrders((prev) => {
        const next = prev.map((o) => (o.id === id ? { ...o, status } : o));
        localStorage.setItem(ORDERS_KEY, JSON.stringify(next));
        return next;
      });
    },
    []
  );

  return { orders, ready, updateOrderStatus };
}
