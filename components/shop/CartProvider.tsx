"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { MAX_QTY_PER_LINE } from "@/lib/constants";

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image?: string;
  size?: string;
  qty: number;
}

interface Cart {
  items: CartItem[];
  count: number;
  subtotal: number;
  ready: boolean;
  add: (item: CartItem) => void;
  setQty: (productId: string, size: string | undefined, qty: number) => void;
  remove: (productId: string, size: string | undefined) => void;
  clear: () => void;
}

const KEY = "ss_cart_v1";
const CartContext = createContext<Cart | null>(null);
const same = (a: CartItem, id: string, size?: string) => a.productId === id && (a.size ?? "") === (size ?? "");

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(saved)) setItems(saved);
    } catch {
      /* storage unavailable: start empty */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items, ready]);

  const add = useCallback((item: CartItem) => {
    setItems((list) => {
      const found = list.find((i) => same(i, item.productId, item.size));
      if (!found) return [...list, { ...item, qty: Math.min(MAX_QTY_PER_LINE, item.qty) }];
      return list.map((i) => (i === found ? { ...i, qty: Math.min(MAX_QTY_PER_LINE, i.qty + item.qty) } : i));
    });
  }, []);

  const setQty = useCallback((id: string, size: string | undefined, qty: number) => {
    setItems((list) =>
      qty <= 0
        ? list.filter((i) => !same(i, id, size))
        : list.map((i) => (same(i, id, size) ? { ...i, qty: Math.min(MAX_QTY_PER_LINE, qty) } : i)),
    );
  }, []);

  const remove = useCallback((id: string, size: string | undefined) => {
    setItems((list) => list.filter((i) => !same(i, id, size)));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<Cart>(
    () => ({
      items,
      ready,
      count: items.reduce((n, i) => n + i.qty, 0),
      subtotal: items.reduce((n, i) => n + i.qty * i.price, 0),
      add,
      setQty,
      remove,
      clear,
    }),
    [items, ready, add, setQty, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart must be used inside <CartProvider>");
  return c;
}
