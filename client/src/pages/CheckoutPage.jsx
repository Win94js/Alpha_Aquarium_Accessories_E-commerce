import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { Button } from "../components/Button.jsx";
import { apiClient } from "../modules/apiClient.js";
import { useAuth } from "../context/AuthContext.jsx";

export function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, getCartTotal, clearCart } = useCart();
  const { currentUser } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState("wave-pay");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [error, setError] = useState("");

  const subtotal = getCartTotal();
  const shipping = subtotal > 50 ? 0 : 9.99;
  const total = subtotal + shipping;

  const handlePlaceOrder = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await apiClient("/api/v1/orders", { method: "POST" });
      setOrderPlaced(true);
      setTimeout(() => {
        clearCart();
        navigate("/");
      }, 3000);
    } catch (err) {
      setError(err.message || "Failed to place order");
    }
  };

  if (!currentUser) {
    navigate("/login");
    return null;
  }

  if (cart.length === 0 && !orderPlaced) {
    navigate("/cart");
    return null;
  }

  if (orderPlaced) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="max-w-md rounded-lg border border-gray-200 bg-white p-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="mb-2 text-2xl font-bold text-gray-900">Order Placed Successfully!</h2>
          <p className="mb-4 text-gray-600">Thank you for your purchase.</p>
          <p className="text-sm text-gray-500">Redirecting to homepage...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">Checkout</h1>
        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <div className="rounded-lg border border-gray-200 bg-white p-6">
                <h2 className="mb-4 text-xl font-bold text-gray-900">Shipping Address</h2>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">First Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">Last Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-medium text-gray-700">Email Address *</label>
                    <input
                      type="email"
                      required
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-medium text-gray-700">Address *</label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">City *</label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">State *</label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">ZIP Code *</label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-gray-200 bg-white p-6">
                <h2 className="mb-4 text-xl font-bold text-gray-900">Choose Payment</h2>

                <div className="mb-6 space-y-3">
                  <label className="flex cursor-pointer items-center rounded-lg border border-gray-300 p-4 hover:bg-gray-50">
                    <input
                      type="radio"
                      name="payment"
                      value="wave-pay"
                      checked={paymentMethod === "wave-pay"}
                      onChange={(event) => setPaymentMethod(event.target.value)}
                      className="h-4 w-4 text-cyan-600"
                    />
                    <span className="ml-3 text-gray-900">Wave Pay</span>
                  </label>

                  <label className="flex cursor-pointer items-center rounded-lg border border-gray-300 p-4 hover:bg-gray-50">
                    <input
                      type="radio"
                      name="payment"
                      value="kbz-pay"
                      checked={paymentMethod === "kbz-pay"}
                      onChange={(event) => setPaymentMethod(event.target.value)}
                      className="h-4 w-4 text-cyan-600"
                    />
                    <span className="ml-3 text-gray-900">KBZ Pay</span>
                  </label>

                  <label className="flex cursor-pointer items-center rounded-lg border border-gray-300 p-4 hover:bg-gray-50">
                    <input
                      type="radio"
                      name="payment"
                      value="cash-on-delivery"
                      checked={paymentMethod === "cash-on-delivery"}
                      onChange={(event) => setPaymentMethod(event.target.value)}
                      className="h-4 w-4 text-cyan-600"
                    />
                    <span className="ml-3 text-gray-900">Cash on Delivery</span>
                  </label>
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
                  <Lock className="h-4 w-4" />
                  <span>Your payment information is secure and encrypted</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-20 rounded-lg border border-gray-200 bg-white p-6">
                <h2 className="mb-4 text-xl font-bold text-gray-900">Order Summary</h2>

                <div className="mb-4 max-h-64 space-y-3 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.itemId} className="flex gap-3">
                      <img src={item.image} alt={item.name} className="h-16 w-16 rounded object-cover" />
                      <div className="flex-1">
                        <p className="line-clamp-1 text-sm font-medium text-gray-900">{item.name}</p>
                        <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                        <p className="text-sm font-semibold text-gray-900">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mb-4 space-y-2 border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 pt-2 text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <Button type="submit" className="w-full">
                  Place Order
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
