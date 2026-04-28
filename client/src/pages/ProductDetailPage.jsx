import { useParams, Link } from "react-router-dom";
import { ShoppingCart, Heart, Star, Truck, Shield, RefreshCw, MessageSquare } from "lucide-react";
import { reviews as allReviews } from "../data/mockData.js";
import { useCart } from "../context/CartContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useData } from "../context/DataContext.jsx";
import { useFeedback } from "../context/FeedbackContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { ProductCard } from "../components/ProductCard.jsx";
import { Button } from "../components/Button.jsx";
import FeedbackForm from "../components/FeedbackForm.jsx";
import { useState } from "react";

export function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { products: dataProducts } = useData();
  const { getProductFeedbacks } = useFeedback();
  const { currentUser } = useAuth();
  const [quantity, setQuantity] = useState(1);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);

  const product = dataProducts.find((p) => p.id === id);
  const productReviews = allReviews.filter((r) => String(r.productId) === String(id));
  const productFeedbacks = product ? getProductFeedbacks(product.id) : [];
  const relatedProducts = dataProducts
    .filter((p) => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="mb-2 text-2xl font-bold text-gray-900">Product Not Found</h2>
          <Link to="/shop" className="text-cyan-600 hover:underline">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!currentUser) {
      alert("Please log in to add items to your cart");
      return;
    }
    for (let i = 0; i < quantity; i += 1) {
      addToCart(product);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="mb-8 text-sm">
          <Link to="/" className="text-gray-500 hover:text-cyan-600">
            Home
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <Link to="/shop" className="text-gray-500 hover:text-cyan-600">
            Shop
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="mb-16 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="rounded-lg border border-gray-200 bg-white p-8">
            <img src={product.image} alt={product.name} className="w-full rounded-lg" />
          </div>

          <div>
            <div className="mb-2 text-sm text-cyan-600">{product.category}</div>
            <h1 className="mb-4 text-3xl font-bold text-gray-900">{product.name}</h1>

            <div className="mb-6 flex items-center gap-4">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-600">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <div className="mb-6">
              <span className="text-4xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
            </div>

            <div className="mb-6">
              {product.stock > 0 ? (
                <span className="inline-flex items-center gap-2 text-green-600">
                  <span className="h-2 w-2 rounded-full bg-green-600" />
                  In Stock ({product.stock} available)
                </span>
              ) : (
                <span className="text-red-600">Out of Stock</span>
              )}
            </div>

            <div className="mb-6">
              <p className="text-gray-700">{product.description}</p>
            </div>

            <div className="mb-8 flex gap-4">
              <div className="flex items-center rounded-lg border border-gray-300">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-gray-100"
                >
                  -
                </button>
                <span className="border-x border-gray-300 px-4 py-2">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-4 py-2 hover:bg-gray-100"
                >
                  +
                </button>
              </div>
              <Button onClick={handleAddToCart} disabled={product.stock === 0} className="flex-1">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
              <button
                onClick={() => {
                  if (!currentUser) {
                    alert("Please log in to manage your wishlist");
                    return;
                  }
                  toggleWishlist(product.id);
                }}
                className="rounded-lg border border-gray-300 px-4 hover:bg-gray-50"
                title={isInWishlist(product.id) ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart className={`h-5 w-5 ${isInWishlist(product.id) ? "fill-rose-500 text-rose-500" : "text-gray-600"}`} />
              </button>
            </div>

            <Button variant="outline" className="mb-8 w-full">
              Buy Now
            </Button>

            <div className="grid grid-cols-1 gap-4">
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Truck className="h-5 w-5 text-cyan-600" />
                Free shipping on orders over $50
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Shield className="h-5 w-5 text-cyan-600" />
                1 year warranty included
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <RefreshCw className="h-5 w-5 text-cyan-600" />
                30 day return policy
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16 rounded-lg border border-gray-200 bg-white p-8">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Specifications</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {Object.entries(product.specifications || {}).map(([key, value]) => (
              <div key={key} className="flex border-b border-gray-100 py-3">
                <span className="w-1/3 font-medium text-gray-700">{key}:</span>
                <span className="text-gray-600">{value}</span>
              </div>
            ))}
            <div className="flex border-b border-gray-100 py-3">
              <span className="w-1/3 font-medium text-gray-700">Brand:</span>
              <span className="text-gray-600">{product.brand}</span>
            </div>
          </div>
        </div>

        <div className="mb-16 rounded-lg border border-gray-200 bg-white p-8">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Customer Reviews</h2>
          {productReviews.length > 0 ? (
            <div className="space-y-6">
              {productReviews.map((review) => (
                <div key={review.id} className="border-b border-gray-100 pb-6 last:border-0">
                  <div className="mb-2 flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">{review.author}</div>
                      <div className="mt-1 flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No reviews yet. Be the first to review this product!</p>
          )}
        </div>

        <div className="mb-16 rounded-lg border border-gray-200 bg-white p-8">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Product Feedback</h2>
            {currentUser && (
              <button
                onClick={() => setShowFeedbackForm(true)}
                className="flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2 text-white transition-colors hover:bg-cyan-700"
              >
                <MessageSquare className="h-4 w-4" />
                Report an Issue
              </button>
            )}
          </div>

          {productFeedbacks.length > 0 ? (
            <div className="space-y-6">
              {productFeedbacks.map((feedback) => (
                <div key={feedback.id} className="border-b border-gray-100 pb-6 last:border-0">
                  <div className="mb-3 flex items-start justify-between">
                    <div className="flex-1">
                      <div className="mb-1 flex items-center gap-3">
                        <div className="font-medium text-gray-900">{feedback.userName}</div>
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                            feedback.status === "resolved"
                              ? "bg-green-100 text-green-700"
                              : feedback.status === "reviewed"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {feedback.status.charAt(0).toUpperCase() + feedback.status.slice(1)}
                        </span>
                      </div>
                      <div className="mb-2 text-sm text-gray-600">
                        {feedback.category} - {new Date(feedback.createdAt).toLocaleDateString()}
                      </div>
                      <div className="mb-2 font-medium text-gray-900">{feedback.subject}</div>
                      <p className="text-gray-700">{feedback.message}</p>

                      {feedback.adminReply && (
                        <div className="mt-4 rounded-lg border border-cyan-200 bg-cyan-50 p-4">
                          <div className="mb-1 text-sm font-medium text-cyan-900">Admin Reply</div>
                          <p className="text-sm text-gray-700">{feedback.adminReply.message}</p>
                          <div className="mt-2 text-xs text-cyan-600">
                            {new Date(feedback.adminReply.repliedAt).toLocaleDateString()}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-8 text-center text-gray-500">
              No feedback yet. Help us improve by reporting any issues!
            </p>
          )}
        </div>

        {relatedProducts.length > 0 && (
          <div>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">Related Products</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}

        {showFeedbackForm && (
          <FeedbackForm
            type="product"
            productId={product.id.toString()}
            onClose={() => setShowFeedbackForm(false)}
          />
        )}
      </div>
    </div>
  );
}
