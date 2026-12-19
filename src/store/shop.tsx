import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { productById } from '@/data/products';
import type { CartLine } from '@/lib/types';

interface ShopState {
  wishlist: string[];
  cart: CartLine[];
  toggleWishlist: (id: string) => void;
  inWishlist: (id: string) => boolean;
  addToCart: (line: Omit<CartLine, 'key' | 'qty'> & { qty?: number }) => void;
  setQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

const ShopCtx = createContext<ShopState | null>(null);

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>(() => load('tf-wishlist', []));
  const [cart, setCart] = useState<CartLine[]>(() => load('tf-cart', []));

  useEffect(() => {
    try { localStorage.setItem('tf-wishlist', JSON.stringify(wishlist)); } catch { /* noop */ }
  }, [wishlist]);
  useEffect(() => {
    try { localStorage.setItem('tf-cart', JSON.stringify(cart)); } catch { /* noop */ }
  }, [cart]);

  const value = useMemo<ShopState>(() => {
    const inWishlist = (id: string) => wishlist.includes(id);
    const toggleWishlist = (id: string) =>
      setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
    const addToCart: ShopState['addToCart'] = (line) => {
      const key = `${line.productId}::${line.summary}`;
      setCart((c) => {
        const i = c.findIndex((l) => l.key === key);
        if (i >= 0) {
          const next = [...c];
          next[i] = { ...next[i], qty: next[i].qty + (line.qty ?? 1) };
          return next;
        }
        return [...c, { ...line, key, qty: line.qty ?? 1 }];
      });
    };
    const setQty = (key: string, qty: number) =>
      setCart((c) => (qty <= 0 ? c.filter((l) => l.key !== key) : c.map((l) => (l.key === key ? { ...l, qty } : l))));
    const removeLine = (key: string) => setCart((c) => c.filter((l) => l.key !== key));
    const clearCart = () => setCart([]);
    const cartCount = cart.reduce((n, l) => n + l.qty, 0);
    const cartTotal = cart.reduce((n, l) => {
      const p = productById(l.productId);
      return n + l.unitPrice * l.qty + (p?.compareAt ? 0 : 0);
    }, 0);
    return { wishlist, cart, toggleWishlist, inWishlist, addToCart, setQty, removeLine, clearCart, cartCount, cartTotal };
  }, [wishlist, cart]);

  return <ShopCtx.Provider value={value}>{children}</ShopCtx.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopCtx);
  if (!ctx) throw new Error('useShop must be used inside ShopProvider');
  return ctx;
}
