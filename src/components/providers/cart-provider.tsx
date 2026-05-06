"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { apiRequest, getToken } from "@/lib/api";
import { Product } from "@/types";

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  totalPrice: number;
  refreshCart: () => Promise<void>;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);
const GUEST_CART_KEY = "guest_cart";

function computeTotalPrice(items: CartItem[]) {
  return items.reduce((total, item) => total + item.product.price * item.quantity, 0);
}

function readGuestCart() {
  if (typeof window === "undefined") return [] as CartItem[];
  try {
    const raw = localStorage.getItem(GUEST_CART_KEY);
    if (!raw) return [] as CartItem[];
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [] as CartItem[];
  }
}

function writeGuestCart(items: CartItem[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
}

async function fetchProduct(productId: string) {
  const response = await fetch(`/api/products/${productId}`);
  const data = (await response.json()) as { product?: Product };
  if (!response.ok || !data.product) {
    throw new Error("Unable to add to cart.");
  }
  return data.product;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);

  const refreshCart = useCallback(async () => {
    if (!getToken()) {
      const guestItems = readGuestCart();
      setItems(guestItems);
      setTotalPrice(computeTotalPrice(guestItems));
      return;
    }

    try {
      const data = await apiRequest<{ cart: { items: CartItem[]; totalPrice: number } }>(
        "/cart",
        { method: "GET" },
        true,
      );
      setItems(data.cart.items ?? []);
      setTotalPrice(data.cart.totalPrice ?? 0);
    } catch {
      setItems([]);
      setTotalPrice(0);
    }
  }, []);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = useCallback(async (productId: string, quantity = 1) => {
    const addToGuestCart = async () => {
      const product = await fetchProduct(productId);
      const guestItems = readGuestCart();
      const existing = guestItems.find((item) => item.product._id === productId);
      if (existing) {
        existing.quantity += quantity;
      } else {
        guestItems.push({ product, quantity });
      }
      writeGuestCart(guestItems);
      setItems(guestItems);
      setTotalPrice(computeTotalPrice(guestItems));
    };

    if (!getToken()) {
      await addToGuestCart();
      return;
    }

    try {
      await apiRequest(
        "/cart",
        {
          method: "POST",
          body: JSON.stringify({ productId, quantity }),
        },
        true,
      );
      await refreshCart();
    } catch {
      await addToGuestCart();
    }
  }, [refreshCart]);

  const updateQuantity = useCallback(
    async (productId: string, quantity: number) => {
      if (!getToken()) {
        const guestItems = readGuestCart().map((item) =>
          item.product._id === productId ? { ...item, quantity: Math.max(1, quantity) } : item,
        );
        writeGuestCart(guestItems);
        setItems(guestItems);
        setTotalPrice(computeTotalPrice(guestItems));
        return;
      }

      try {
        await apiRequest(
          "/cart",
          {
            method: "PUT",
            body: JSON.stringify({ productId, quantity }),
          },
          true,
        );
        await refreshCart();
      } catch {
        const guestItems = readGuestCart().map((item) =>
          item.product._id === productId ? { ...item, quantity: Math.max(1, quantity) } : item,
        );
        writeGuestCart(guestItems);
        setItems(guestItems);
        setTotalPrice(computeTotalPrice(guestItems));
      }
    },
    [refreshCart],
  );

  const removeFromCart = useCallback(
    async (productId: string) => {
      if (!getToken()) {
        const guestItems = readGuestCart().filter((item) => item.product._id !== productId);
        writeGuestCart(guestItems);
        setItems(guestItems);
        setTotalPrice(computeTotalPrice(guestItems));
        return;
      }

      try {
        await apiRequest(`/cart?productId=${productId}`, { method: "DELETE" }, true);
        await refreshCart();
      } catch {
        const guestItems = readGuestCart().filter((item) => item.product._id !== productId);
        writeGuestCart(guestItems);
        setItems(guestItems);
        setTotalPrice(computeTotalPrice(guestItems));
      }
    },
    [refreshCart],
  );

  const clearCart = useCallback(async () => {
    if (!getToken()) {
      writeGuestCart([]);
      setItems([]);
      setTotalPrice(0);
      return;
    }

    try {
      await apiRequest("/cart", { method: "DELETE" }, true);
      setItems([]);
      setTotalPrice(0);
    } catch {
      writeGuestCart([]);
      setItems([]);
      setTotalPrice(0);
    }
  }, []);

  const value = useMemo(
    () => ({
      items,
      totalPrice,
      refreshCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [items, totalPrice, refreshCart, addToCart, updateQuantity, removeFromCart, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
