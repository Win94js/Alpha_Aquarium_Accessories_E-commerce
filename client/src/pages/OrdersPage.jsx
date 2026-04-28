import { useEffect, useState } from "react";
import { Package, ChevronDown, ChevronUp, MessageSquare } from "lucide-react";
import { apiClient } from "../modules/apiClient.js";
import { useAuth } from "../context/AuthContext.jsx";
import FeedbackForm from "../components/FeedbackForm.jsx";
import { Link, useNavigate } from "react-router-dom";

const statusStyles = {
  pending: "bg-yellow-100 text-yellow-700",
  paid: "bg-blue-100 text-blue-700",
  shipped: "bg-indigo-100 text-indigo-700",
  completed: "bg-green-100 text-green-700",
  cancelled: "bg-gray-100 text-gray-700"
};

export default function OrdersPage() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [feedbackTarget, setFeedbackTarget] = useState(null);

  useEffect(() => {
    if (!currentUser) {
      navigate("/login");
      return;
    }
    const loadOrders = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await apiClient("/api/v1/orders");
        setOrders(Array.isArray(data.orders) ? data.orders : []);
      } catch (err) {
        setError(err.message || "Failed to load orders");
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [currentUser?.id]);

  if (!currentUser) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
          <Link to="/shop" className="text-sm text-cyan-600 hover:underline">
            Continue Shopping
          </Link>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading && <div className="text-sm text-gray-500">Loading orders...</div>}

        {!loading && orders.length === 0 && (
          <div className="rounded-lg border border-gray-200 bg-white p-10 text-center">
            <Package className="mx-auto mb-4 h-12 w-12 text-gray-400" />
            <p className="text-gray-600">You have not placed any orders yet.</p>
          </div>
        )}

        <div className="space-y-4">
          {orders.map((order) => {
            const isOpen = expandedId === order._id;
            const items = Array.isArray(order.items) ? order.items : [];
            const itemCount = items.reduce((sum, item) => sum + (item.quantity || 0), 0);
            return (
              <div key={order._id} className="rounded-lg border border-gray-200 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-4 p-4">
                  <div>
                    <div className="text-sm text-gray-500">Order ID</div>
                    <div className="font-semibold text-gray-900">#{order._id}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Placed</div>
                    <div className="font-medium text-gray-900">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Items</div>
                    <div className="font-medium text-gray-900">{itemCount}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Total</div>
                    <div className="font-semibold text-gray-900">${Number(order.total).toFixed(2)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Status</div>
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusStyles[order.status] || statusStyles.pending}`}>
                      {order.status?.charAt(0).toUpperCase() + order.status?.slice(1)}
                    </span>
                  </div>
                  <button
                    onClick={() => setExpandedId(isOpen ? null : order._id)}
                    className="flex items-center gap-1 text-sm text-cyan-600 hover:text-cyan-700"
                  >
                    {isOpen ? (
                      <>
                        Hide <ChevronUp className="h-4 w-4" />
                      </>
                    ) : (
                      <>
                        View <ChevronDown className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>

                {isOpen && (
                  <div className="border-t border-gray-200 p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900">Order Details</h3>
                      <button
                        onClick={() => setFeedbackTarget(order._id)}
                        className="flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2 text-sm text-white hover:bg-cyan-700"
                      >
                        <MessageSquare className="h-4 w-4" />
                        Report Issue
                      </button>
                    </div>
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div key={item._id} className="flex items-center gap-4">
                          <img
                            src={item.product_id?.pImg?.[0]}
                            alt={item.product_id?.pName}
                            className="h-14 w-14 rounded object-cover"
                          />
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">{item.product_id?.pName}</div>
                            <div className="text-sm text-gray-500">Qty: {item.quantity}</div>
                          </div>
                          <div className="text-sm font-semibold text-gray-900">
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {feedbackTarget && (
        <FeedbackForm
          type="order"
          orderId={feedbackTarget}
          onClose={() => setFeedbackTarget(null)}
        />
      )}
    </div>
  );
}
