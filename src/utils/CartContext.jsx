import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const KEY = "foodvilla_cart";

// Read + validate saved cart (a corrupted value must never crash the app)
const load = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};

    const clean = {};
    Object.entries(raw).forEach(([id, it]) => {
      if (
        it &&
        typeof it.name === "string" &&
        Number.isFinite(it.price) &&
        Number.isInteger(it.qty) &&
        it.qty > 0
      ) {
        clean[id] = it;
      }
    });
    return clean;
  } catch {
    return {};
  }
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(load);

  // Persist on every change
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(cart));
    } catch {
      /* storage full / blocked */
    }
  }, [cart]);

  // item = { id, name, price, image?, emoji?, unit?, source, sourceName }
  const addItem = (item) => {
    const first = Object.values(cart)[0];

    // one cart = one restaurant / store
    if (first && first.source !== item.source) {
      const ok = window.confirm(
        "Your cart has items from another restaurant or store. Clear it and add this item?"
      );
      if (!ok) return;
      setCart({ [item.id]: { ...item, qty: 1 } });
      return;
    }

    setCart((prev) => ({
      ...prev,
      [item.id]: { ...item, qty: (prev[item.id]?.qty || 0) + 1 },
    }));
  };

  const removeItem = (id) =>
    setCart((prev) => {
      const cur = prev[id];
      if (!cur) return prev;
      if (cur.qty <= 1) {
        const { [id]: _gone, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: { ...cur, qty: cur.qty - 1 } };
    });

  const deleteItem = (id) =>
    setCart((prev) => {
      const { [id]: _gone, ...rest } = prev;
      return rest;
    });

  const clearCart = () => setCart({});

  const list = Object.values(cart);
  const cartCount = list.reduce((s, i) => s + i.qty, 0);
  const cartTotal = list.reduce((s, i) => s + i.qty * i.price, 0);

  return (
    <CartContext.Provider
      value={{ cart, addItem, removeItem, deleteItem, clearCart, cartCount, cartTotal }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
};