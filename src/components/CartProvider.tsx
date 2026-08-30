'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  loading: boolean;
  refresh: () => Promise<void>;
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType>({
  items: [],
  loading: true,
  refresh: async () => {},
  addItem: async () => {},
  removeItem: async () => {},
  clearCart: async () => {},
  totalItems: 0,
  totalPrice: 0,
});

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    try {
      const res = await fetch('/api/cart');
      const data = await res.json();
      setItems(data.cart?.items || []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const addItem = async (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => {
    await fetch('/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: item.productId, quantity: item.quantity || 1 }),
    });
    await refresh();
  };

  const removeItem = async (productId: string) => {
    await fetch(`/api/cart/${productId}`, { method: 'DELETE' });
    await refresh();
  };

  const clearCart = async () => {
    await fetch('/api/cart', { method: 'DELETE' });
    setItems([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    refresh();
  }, []);

  return (
    <CartContext.Provider value={{ items, loading, refresh, addItem, removeItem, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
