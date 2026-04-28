import { Link } from "react-router-dom";
import { ShoppingCart, Star, Heart } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { currentUser } = useAuth();

  const handleAddToCart = (event) => {
    event.preventDefault();
    if (!currentUser) {
      alert("Please log in to add items to your cart");
      return;
    }
    addToCart(product);
  };

  const handleToggleWishlist = (event) => {
    event.preventDefault();
    if (!currentUser) {
      alert("Please log in to manage your wishlist");
      return;
    }
    toggleWishlist(product.id);
  };

  return (
    <Link to={`/product/${product.id}`} className="group">
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white transition-shadow hover:shadow-lg">
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {product.stock < 10 && (
            <span className="absolute right-2 top-2 rounded bg-red-500 px-2 py-1 text-xs text-white">
              Low Stock
            </span>
          )}
          <button
            onClick={handleToggleWishlist}
            className="absolute left-2 top-2 rounded-full bg-white/90 p-2 shadow-md transition-all hover:bg-white"
            title={isInWishlist(product.id) ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart
              className={`h-4 w-4 ${isInWishlist(product.id) ? "fill-rose-500 text-rose-500" : "text-gray-600"}`}
            />
          </button>
        </div>

        <div className="p-4">
          <div className="mb-1 text-xs text-gray-500">{product.category}</div>
          <h3 className="mb-2 line-clamp-2 text-sm font-medium text-gray-900 transition-colors group-hover:text-cyan-600">
            {product.name}
          </h3>

          <div className="mb-2 flex items-center gap-1">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(product.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">({product.reviews})</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            <button
              onClick={handleAddToCart}
              className="rounded-lg bg-cyan-600 p-2 text-white transition-colors hover:bg-cyan-700"
            >
              <ShoppingCart className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
