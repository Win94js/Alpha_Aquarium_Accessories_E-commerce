import { Link } from "react-router-dom";
import { Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { Button } from "../components/Button.jsx";

export function CartPage() {
  const { cart, updateQuantity, removeFromCart, getCartTotal } = useCart();
  const { currentUser } = useAuth();

  if (!currentUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <ShoppingBag className="mx-auto mb-4 h-16 w-16 text-gray-400" />
          <h2 className="mb-2 text-2xl font-bold text-gray-900">Please log in</h2>
          <p className="mb-6 text-gray-600">You need an account to view your cart</p>
          <Link to="/login">
            <Button>Go to Login</Button>
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const shipping = subtotal > 50 ? 0 : 9.99;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <ShoppingBag className="mx-auto mb-4 h-16 w-16 text-gray-400" />
          <h2 className="mb-2 text-2xl font-bold text-gray-900">Your cart is empty</h2>
          <p className="mb-6 text-gray-600">Add some products to get started</p>
          <Link to="/shop">
            <Button>Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">Shopping Cart</h1>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
              {cart.map((item) => (
                <div key={item.itemId} className="flex gap-4 border-b border-gray-200 p-6 last:border-0">
                  <Link to={`/product/${item.productId}`} className="flex-shrink-0">
                    <img src={item.image} alt={item.name} className="h-24 w-24 rounded-lg object-cover" />
                  </Link>

                  <div className="flex-1">
                    <Link to={`/product/${item.productId}`}>
                      <h3 className="mb-1 font-medium text-gray-900 hover:text-cyan-600">{item.name}</h3>
                    </Link>
                    <p className="mb-2 text-sm text-gray-500">{item.category}</p>
                    <p className="text-lg font-semibold text-gray-900">${item.price.toFixed(2)}</p>
                  </div>

                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeFromCart(item.itemId)}
                      className="text-red-500 transition-colors hover:text-red-700"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>

                    <div className="flex items-center rounded-lg border border-gray-300">
                      <button
                        onClick={() => updateQuantity(item.itemId, item.quantity - 1)}
                        className="px-3 py-1 hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="min-w-[3rem] border-x border-gray-300 px-4 py-1 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.itemId, item.quantity + 1)}
                        className="px-3 py-1 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/shop" className="mt-4 inline-block text-cyan-600 hover:underline">
              ? Continue Shopping
            </Link>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-20 rounded-lg border border-gray-200 bg-white p-6">
              <h2 className="mb-4 text-xl font-bold text-gray-900">Order Summary</h2>

              <div className="mb-4 space-y-3">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                </div>
                {shipping === 0 && (
                  <p className="text-sm text-green-600">You have qualified for free shipping.</p>
                )}
                {shipping > 0 && subtotal < 50 && (
                  <p className="text-sm text-gray-600">
                    Add ${(50 - subtotal).toFixed(2)} more for free shipping
                  </p>
                )}
              </div>

              <div className="mb-6 border-t border-gray-200 pt-4">
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <Link to="/checkout">
                <Button className="mb-3 w-full">Proceed to Checkout</Button>
              </Link>

              <div className="text-center text-sm text-gray-500">
                <p>Secure checkout powered by SSL encryption</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
