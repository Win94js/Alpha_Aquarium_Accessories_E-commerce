import { createContext, useContext, useEffect, useState } from "react";
import { apiClient } from "../modules/apiClient.js";
import { mapWishlistItemFromApi } from "../modules/dataMappers.js";
import { useAuth } from "./AuthContext.jsx";

const WishlistContext = createContext(undefined);

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { currentUser } = useAuth();

  const loadWishlist = async () => {
    if (!currentUser) {
      setWishlist([]);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const data = await apiClient("/api/v1/wishlist");
      const items = Array.isArray(data.items)
        ? data.items.map(mapWishlistItemFromApi).filter(Boolean)
        : [];
      setWishlist(items);
    } catch (err) {
      setError(err.message || "Failed to load wishlist");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWishlist();
  }, [currentUser?.id]);

  const addToWishlist = (productId) => {
    return apiClient("/api/v1/wishlist", {
      method: "POST",
      body: JSON.stringify({ productId })
    }).then(loadWishlist);
  };

  const removeFromWishlist = (productId) => {
    return apiClient(`/api/v1/wishlist/${productId}`, {
      method: "DELETE"
    }).then(loadWishlist);
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  const toggleWishlist = (productId) => {
    if (isInWishlist(productId)) {
      return removeFromWishlist(productId);
    }
    return addToWishlist(productId);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        toggleWishlist,
        loading,
        error,
        reload: loadWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}
