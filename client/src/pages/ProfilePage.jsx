import { useEffect, useState } from "react";
import { User, Mail, Phone, MapPin, Calendar, Shield, Save, MessageSquare, Package, ShoppingCart } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { useFeedback } from "../context/FeedbackContext.jsx";
import { Link, useNavigate } from "react-router-dom";
import { apiClient } from "../modules/apiClient.js";

export default function ProfilePage() {
  const { currentUser, updateProfile, logout } = useAuth();
  const { getUserFeedbacks } = useFeedback();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const [ordersSummary, setOrdersSummary] = useState({ count: 0, total: 0, lastOrder: null });
  const [formData, setFormData] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    phone: currentUser?.phone || "",
    address: currentUser?.address || ""
  });

  const userFeedbacks = currentUser ? getUserFeedbacks(String(currentUser.id)) : [];

  useEffect(() => {
    const loadOrdersSummary = async () => {
      if (!currentUser) return;
      try {
        const data = await apiClient("/api/v1/orders");
        const list = Array.isArray(data.orders) ? data.orders : [];
        const count = list.length;
        const total = list.reduce((sum, order) => sum + Number(order.total || 0), 0);
        const lastOrder = list[0] || null;
        setOrdersSummary({ count, total, lastOrder });
      } catch (err) {
        setOrdersSummary({ count: 0, total: 0, lastOrder: null });
      }
    };
    loadOrdersSummary();
  }, [currentUser?.id]);

  if (!currentUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-cyan-50 to-white">
        <div className="text-center">
          <User className="mx-auto mb-4 h-24 w-24 text-gray-300" />
          <h2 className="mb-2 text-2xl font-semibold text-gray-700">Please log in</h2>
          <p className="mb-6 text-gray-500">You need to be logged in to view your profile</p>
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

  const handleSave = async () => {
    await updateProfile(currentUser.id, formData);
    setIsEditing(false);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-white">
      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
          <div className="bg-gradient-to-r from-cyan-500 to-teal-500 p-8 text-white">
            <div className="flex items-center gap-6">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/20">
                <User className="h-12 w-12" />
              </div>
              <div>
                <h1 className="mb-1 text-3xl font-bold">{currentUser.name}</h1>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  <span className="capitalize">{currentUser.role}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="mb-6 flex gap-4 border-b border-gray-200">
              <button
                onClick={() => setActiveTab("profile")}
                className={`border-b-2 px-4 pb-3 font-medium transition-colors ${
                  activeTab === "profile" ? "border-cyan-600 text-cyan-600" : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                <User className="mr-2 inline-block h-4 w-4" />
                Profile
              </button>
              <button
                onClick={() => setActiveTab("orders")}
                className={`border-b-2 px-4 pb-3 font-medium transition-colors ${
                  activeTab === "orders" ? "border-cyan-600 text-cyan-600" : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                <Package className="mr-2 inline-block h-4 w-4" />
                Orders ({ordersSummary.count})
              </button>
              <button
                onClick={() => setActiveTab("feedback")}
                className={`border-b-2 px-4 pb-3 font-medium transition-colors ${
                  activeTab === "feedback" ? "border-cyan-600 text-cyan-600" : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                <MessageSquare className="mr-2 inline-block h-4 w-4" />
                My Feedback ({userFeedbacks.length})
              </button>
            </div>

            {activeTab === "profile" && (
              <>
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="text-2xl font-semibold text-gray-900">Profile Information</h2>
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="rounded-lg bg-cyan-600 px-6 py-2 text-white transition-colors hover:bg-cyan-700"
                    >
                      Edit Profile
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setIsEditing(false);
                          setFormData({
                            name: currentUser.name,
                            email: currentUser.email,
                            phone: currentUser.phone || "",
                            address: currentUser.address || ""
                          });
                        }}
                        className="rounded-lg border border-gray-300 px-6 py-2 text-gray-700 transition-colors hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSave}
                        className="flex items-center gap-2 rounded-lg bg-cyan-600 px-6 py-2 text-white transition-colors hover:bg-cyan-700"
                      >
                        <Save className="h-4 w-4" />
                        Save Changes
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-gray-700">
                      <User className="h-5 w-5 text-cyan-600" />
                      Full Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-cyan-500"
                      />
                    ) : (
                      <p className="rounded-lg bg-gray-50 px-4 py-3 text-gray-900">{currentUser.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-2 text-gray-700">
                      <Mail className="h-5 w-5 text-cyan-600" />
                      Email Address
                    </label>
                    {isEditing ? (
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-cyan-500"
                      />
                    ) : (
                      <p className="rounded-lg bg-gray-50 px-4 py-3 text-gray-900">{currentUser.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-2 text-gray-700">
                      <Phone className="h-5 w-5 text-cyan-600" />
                      Phone Number
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(event) => setFormData({ ...formData, phone: event.target.value })}
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-cyan-500"
                        placeholder="Enter phone number"
                      />
                    ) : (
                      <p className="rounded-lg bg-gray-50 px-4 py-3 text-gray-900">
                        {currentUser.phone || "Not provided"}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-2 text-gray-700">
                      <MapPin className="h-5 w-5 text-cyan-600" />
                      Address
                    </label>
                    {isEditing ? (
                      <textarea
                        value={formData.address}
                        onChange={(event) => setFormData({ ...formData, address: event.target.value })}
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-cyan-500"
                        rows={3}
                        placeholder="Enter your address"
                      />
                    ) : (
                      <p className="rounded-lg bg-gray-50 px-4 py-3 text-gray-900">
                        {currentUser.address || "Not provided"}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-2 text-gray-700">
                      <Calendar className="h-5 w-5 text-cyan-600" />
                      Member Since
                    </label>
                    <p className="rounded-lg bg-gray-50 px-4 py-3 text-gray-900">
                      {currentUser.createdAt}
                    </p>
                  </div>
                </div>
              </>
            )}

            {activeTab === "orders" && (
              <div>
                <h2 className="mb-6 text-2xl font-semibold text-gray-900">Order Summary</h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                    <div className="text-sm text-gray-500">Total Orders</div>
                    <div className="text-2xl font-bold text-gray-900">{ordersSummary.count}</div>
                  </div>
                  <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                    <div className="text-sm text-gray-500">Total Spent</div>
                    <div className="text-2xl font-bold text-gray-900">
                      ${ordersSummary.total.toFixed(2)}
                    </div>
                  </div>
                  <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                    <div className="text-sm text-gray-500">Last Order</div>
                    <div className="text-sm font-medium text-gray-900">
                      {ordersSummary.lastOrder
                        ? new Date(ordersSummary.lastOrder.createdAt).toLocaleDateString()
                        : "No orders yet"}
                    </div>
                    {ordersSummary.lastOrder && (
                      <div className="mt-2 text-xs text-gray-600">
                        Status: {ordersSummary.lastOrder.status}
                      </div>
                    )}
                  </div>
                </div>
                <div className="mt-6">
                  <Link
                    to="/orders"
                    className="inline-flex items-center rounded-lg bg-cyan-600 px-4 py-2 text-white transition-colors hover:bg-cyan-700"
                  >
                    View All Orders
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "feedback" && (
              <div>
                <h2 className="mb-6 text-2xl font-semibold text-gray-900">My Feedback</h2>
                {userFeedbacks.length > 0 ? (
                  <div className="space-y-4">
                    {userFeedbacks.map((feedback) => (
                      <div key={feedback.id} className="rounded-lg border border-gray-200 bg-gray-50 p-6">
                        <div className="mb-3 flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            {feedback.type === "product" ? (
                              <Package className="h-5 w-5 text-cyan-600" />
                            ) : (
                              <ShoppingCart className="h-5 w-5 text-blue-600" />
                            )}
                            <div>
                              <div className="font-medium text-gray-900">{feedback.subject}</div>
                              <div className="text-sm text-gray-600">
                                {feedback.category} - {new Date(feedback.createdAt).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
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
                        <p className="mb-3 text-gray-700">{feedback.message}</p>

                        {feedback.adminReply && (
                          <div className="mt-4 rounded-lg border border-cyan-200 bg-cyan-50 p-4">
                            <div className="mb-2 text-sm font-medium text-cyan-900">Admin Reply</div>
                            <p className="text-sm text-gray-700">{feedback.adminReply.message}</p>
                            <div className="mt-2 text-xs text-cyan-600">
                              {new Date(feedback.adminReply.repliedAt).toLocaleDateString()}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-lg bg-gray-50 py-12 text-center">
                    <MessageSquare className="mx-auto mb-3 h-12 w-12 text-gray-400" />
                    <p className="text-gray-600">You have not submitted any feedback yet.</p>
                  </div>
                )}
              </div>
            )}

            <div className="mt-8 border-t border-gray-200 pt-6">
              <button
                onClick={handleLogout}
                className="w-full rounded-lg bg-red-600 py-3 text-white transition-colors hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
