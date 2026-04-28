import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { currentUser } = useAuth();

  const wishlistProducts = wishlist;

  if (!currentUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-cyan-50 to-white">
        <div className="text-center">
          <Heart className="mx-auto mb-4 h-16 w-16 text-gray-300" />
          <h2 className="mb-2 text-2xl font-bold text-gray-900">Please log in</h2>
          <p className="mb-6 text-gray-600">You need an account to view your wishlist</p>
          <Link
            to="/login"
            className="inline-block rounded-lg bg-cyan-600 px-6 py-3 text-white transition-colors hover:bg-cyan-700"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-white">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-8 flex items-center gap-3">
          <Heart className="h-8 w-8 text-rose-500" />
          <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
          <span className="text-gray-500">({wishlistProducts.length} items)</span>
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="py-16 text-center">
            <Heart className="mx-auto mb-4 h-24 w-24 text-gray-300" />
            <h2 className="mb-2 text-2xl font-semibold text-gray-700">Your wishlist is empty</h2>
            <p className="mb-6 text-gray-500">Start adding products you love!</p>
            <Link
              to="/shop"
              className="inline-block rounded-lg bg-cyan-600 px-6 py-3 text-white transition-colors hover:bg-cyan-700"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {wishlistProducts.map((product) => (
              <div key={product.id} className="overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-xl">
                <div className="relative">
                  <Link to={`/product/${product.id}`}>
                    <img src={product.image} alt={product.name} className="h-48 w-full object-cover" />
                  </Link>
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute right-3 top-3 rounded-full bg-white/90 p-2 shadow-lg transition-all hover:bg-white"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="h-5 w-5 text-rose-500" />
                  </button>
                </div>

                <div className="p-4">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="mb-2 font-semibold text-gray-900 transition-colors hover:text-cyan-600">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="mb-2 flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className={i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"}>
                        *
                      </span>
                    ))}
                    <span className="ml-1 text-sm text-gray-500">({product.reviews})</span>
                  </div>

                  <p className="mb-4 text-2xl font-bold text-cyan-600">${product.price.toFixed(2)}</p>

                  <div className="flex gap-2">
                    <button
                      onClick={() => addToCart(product)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-cyan-600 px-4 py-2 text-white transition-colors hover:bg-cyan-700"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
