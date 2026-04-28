import { createContext, useContext, useEffect, useState } from "react";
import { apiClient } from "../modules/apiClient.js";
import { mapCartItemFromApi } from "../modules/dataMappers.js";
import { useAuth } from "./AuthContext.jsx";

const CartContext = createContext(undefined);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { currentUser } = useAuth();

  const loadCart = async () => {
    if (!currentUser) {
      setCart([]);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const data = await apiClient("/api/v1/cart");
      const items = Array.isArray(data.cart?.items)
        ? data.cart.items.map(mapCartItemFromApi)
        : [];
      setCart(items);
    } catch (err) {
      setError(err.message || "Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, [currentUser?.id]);

  const addToCart = (product) => {
    return apiClient("/api/v1/cart/items", {
      method: "POST",
      body: JSON.stringify({ productId: product.id, quantity: 1 })
    }).then(loadCart);
  };

  const removeFromCart = (itemId) => {
    return apiClient(`/api/v1/cart/items/${itemId}`, {
      method: "DELETE"
    }).then(loadCart);
  };

  const updateQuantity = (itemId, quantity) => {
    return apiClient(`/api/v1/cart/items/${itemId}`, {
      method: "PUT",
      body: JSON.stringify({ quantity })
    }).then(loadCart);
  };

  const clearCart = () => {
    return apiClient("/api/v1/cart/clear", { method: "DELETE" }).then(() => setCart([]));
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getCartItemsCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartItemsCount,
        loading,
        error,
        reload: loadCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
