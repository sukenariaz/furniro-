import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

const STORAGE_KEY = "furniro_cart";

const readStoredCart = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

// A single cart line is unique per product + size + color combination,
// so adding the same product with different options creates a new line.
const makeLineId = (productId, size, color) => `${productId}__${size}__${color}`;

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(readStoredCart);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage unavailable (private mode, quota, etc.) — cart still
      // works for the current session, it just won't persist.
    }
  }, [items]);

  const addToCart = (product, { size, color, quantity = 1 } = {}) => {
    const lineId = makeLineId(product.id, size, color);

    setItems((prev) => {
      const existing = prev.find((item) => item.lineId === lineId);

      if (existing) {
        return prev.map((item) =>
          item.lineId === lineId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [
        ...prev,
        {
          lineId,
          productId: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          size,
          color,
          quantity,
        },
      ];
    });

    setCartOpen(true);
  };

  const removeFromCart = (lineId) => {
    setItems((prev) => prev.filter((item) => item.lineId !== lineId));
  };

  const updateQuantity = (lineId, quantity) => {
    if (quantity < 1) return;

    setItems((prev) =>
      prev.map((item) =>
        item.lineId === lineId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setItems([]);

  const openCart = () => setCartOpen(true);
  const closeCart = () => setCartOpen(false);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const value = {
    items,
    cartOpen,
    itemCount,
    subtotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    openCart,
    closeCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
};

export default CartContext;
