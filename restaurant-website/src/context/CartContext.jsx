import { createContext, useContext, useState, useEffect } from "react";
const CartContext = createContext();

export const CartProvider = ({ children }) => {

  // ✅ Load cart from localStorage on first load
  const [cart, setCart] = useState(() => {
    const storedCart = localStorage.getItem("cart");
    return storedCart ? JSON.parse(storedCart) : {};
  });

  
  // ✅ Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addItem = (item) => {
    setCart((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: {
          ...item,
          qty: existing ? existing.qty + 1 : 1,
        },
      };
    });
  };

  const removeItem = (id) => {
    setCart((prev) => {
      if (!prev[id]) return prev;

      const updated = { ...prev };

      if (updated[id].qty === 1) {
        delete updated[id];
      } else {
        updated[id].qty -= 1;
      }

      return updated;
    });
  };

  // ✅ CLEAR CART (THIS FIXES YOUR ERROR)
  const clearCart = () => {
    setCart({});
    localStorage.removeItem("CART_ITEMS"); // Optional: if you want to clear the old storage key as well
  };

  const totalItems = Object.values(cart).reduce(
    (sum, item) => sum + item.qty,
    0
  );

  const totalPrice = Object.values(cart).reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        clearCart, // ✅ added
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
