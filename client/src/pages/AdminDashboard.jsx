import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingBag,
  Users,
  BarChart3,
  DollarSign,
  TrendingUp,
  MessageSquare
} from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import AdminProductsPage from "./admin/AdminProductsPage.jsx";
import AdminCategoriesPage from "./admin/AdminCategoriesPage.jsx";
import AdminUsersPage from "./admin/AdminUsersPage.jsx";
import AdminFeedbackPage from "./admin/AdminFeedbackPage.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { apiClient } from "../modules/apiClient.js";
import { Link } from "react-router-dom";

const fallbackOrders = [
  { id: "1001", customer: "John Smith", date: "2024-03-01", items: 3, status: "Delivered", total: 234.5 },
  { id: "1002", customer: "Sarah Johnson", date: "2024-03-02", items: 1, status: "Shipped", total: 89.99 },
  { id: "1003", customer: "Mike Davis", date: "2024-03-02", items: 2, status: "Processing", total: 156.0 },
  { id: "1004", customer: "Emily Brown", date: "2024-03-03", items: 4, status: "Delivered", total: 312.75 },
  { id: "1005", customer: "David Wilson", date: "2024-03-03", items: 2, status: "Shipped", total: 145.5 }
];

const fallbackSalesData = [
  { month: "Jan", sales: 4200 },
  { month: "Feb", sales: 5100 },
  { month: "Mar", sales: 4800 },
  { month: "Apr", sales: 6300 },
  { month: "May", sales: 7200 },
  { month: "Jun", sales: 6800 }
];

const fallbackCategoryData = [
  { name: "Fish Tanks", value: 2400 },
  { name: "Filters", value: 1800 },
  { name: "Lights", value: 1600 },
  { name: "Food", value: 1200 },
  { name: "Decorations", value: 1400 }
];

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { users, currentUser } = useAuth();
  const [reportData, setReportData] = useState({
    summary: null,
    salesData: fallbackSalesData,
    categoryData: fallbackCategoryData,
    recentOrders: fallbackOrders
  });
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState("");
  const [adminOrders, setAdminOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState("");
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatus, setOrderStatus] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderDetailLoading, setOrderDetailLoading] = useState(false);
  const [orderDetailError, setOrderDetailError] = useState("");
  const [feedbackCount, setFeedbackCount] = useState(0);

  const isAdminUser =
    currentUser?.role === "admin" ||
    currentUser?.role === "staff" ||
    (typeof currentUser?.userRole === "number" && currentUser.userRole <= 1);

  useEffect(() => {
    let isMounted = true;
    const loadReports = async () => {
      setReportLoading(true);
      setReportError("");
      try {
        const data = await apiClient("/api/v1/reports/summary");
        if (!isMounted) return;
        setReportData({
          summary: data.summary || null,
          salesData: data.salesData?.length ? data.salesData : fallbackSalesData,
          categoryData: data.categoryData?.length ? data.categoryData : fallbackCategoryData,
          recentOrders: data.recentOrders?.length ? data.recentOrders : fallbackOrders
        });
      } catch (err) {
        if (!isMounted) return;
        setReportError(err.message || "Failed to load reports");
      } finally {
        if (isMounted) setReportLoading(false);
      }
    };

    loadReports();
    return () => {
      isMounted = false;
    };
  }, []);

  const loadFeedbackCount = async () => {
    try {
      const data = await apiClient("/api/v1/feedback");
      const feedbackList = Array.isArray(data.feedback) ? data.feedback : [];
      const unresolvedCount = feedbackList.filter(
        (item) => String(item?.status || "").toLowerCase() !== "resolved"
      ).length;
      setFeedbackCount(unresolvedCount);
    } catch {
      setFeedbackCount(0);
    }
  };

  useEffect(() => {
    if (isAdminUser) {
      loadAdminOrders();
      loadFeedbackCount();
    }
  }, [isAdminUser]);

  useEffect(() => {
    if (isAdminUser && activeTab === "feedback") {
      loadFeedbackCount();
    }
  }, [activeTab, isAdminUser]);

  const loadAdminOrders = async () => {
    setOrdersLoading(true);
    setOrdersError("");
    try {
      const data = await apiClient("/api/v1/orders");
      setAdminOrders(Array.isArray(data.orders) ? data.orders : []);
    } catch (err) {
      setOrdersError(err.message || "Failed to load orders");
    } finally {
      setOrdersLoading(false);
    }
  };

  const handleViewOrderDetails = async (orderId, fallbackOrder = null) => {
    if (!orderId) return;
    setOrderDetailError("");
    setOrderDetailLoading(true);
    if (fallbackOrder) setSelectedOrder(fallbackOrder);

    try {
      const data = await apiClient(`/api/v1/orders/${orderId}`);
      setSelectedOrder(data.order || fallbackOrder || null);
    } catch (err) {
      if (!fallbackOrder) setSelectedOrder(null);
      setOrderDetailError(err.message || "Failed to load order details");
    } finally {
      setOrderDetailLoading(false);
    }
  };

  const closeOrderDetails = () => {
    setSelectedOrder(null);
    setOrderDetailLoading(false);
    setOrderDetailError("");
  };

  useEffect(() => {
    if (activeTab === "orders") {
      loadAdminOrders();
    }
  }, [activeTab]);

  const summary = reportData.summary;
  const totalSales = summary?.totalSales ?? reportData.recentOrders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = summary?.totalOrders ?? reportData.recentOrders.length;
  const totalUsers = summary?.totalUsers ?? users.length;
  const revenue = summary?.revenue ?? totalSales;
  const salesData = reportData.salesData;
  const categoryData = reportData.categoryData;
  const orders = reportData.recentOrders;

  const newOrdersCount = adminOrders.filter((order) => order.status === "pending").length;
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "products", label: "Products", icon: Package },
    { id: "categories", label: "Categories", icon: FolderTree },
    {
      id: "orders",
      label: "Orders",
      icon: ShoppingBag,
      badge: newOrdersCount
    },
    { id: "users", label: "Users", icon: Users },
    {
      id: "reports",
      label: "Reports",
      icon: BarChart3
    },
    { id: "feedback", label: "Feedback", icon: MessageSquare, badge: feedbackCount }
  ];

  if (!isAdminUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-6">
        <div className="max-w-md rounded-lg border border-gray-200 bg-white p-8 text-center shadow">
          <h1 className="mb-3 text-2xl font-bold text-gray-900">Access Restricted</h1>
          <p className="mb-6 text-gray-600">You need admin access to view this page.</p>
          <Link
            to="/login"
            className="inline-flex items-center justify-center rounded-lg bg-cyan-600 px-5 py-2 text-white transition-colors hover:bg-cyan-700"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <div className="flex">
        <aside className="min-h-screen w-64 border-r border-gray-200 bg-white">
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900">Admin Panel</h2>
          </div>
          <nav className="px-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`mb-1 flex w-full items-center gap-3 rounded-lg px-4 py-3 transition-colors ${
                    activeTab === item.id
                      ? "bg-cyan-50 text-cyan-600"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="ml-auto rounded-full bg-cyan-100 px-2 py-1 text-xs font-semibold text-cyan-700">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 p-8">
          {activeTab === "dashboard" && (
            <div>
              <h1 className="mb-8 text-3xl font-bold text-gray-900">Dashboard Overview</h1>

              <div className="mb-4 flex items-center justify-between text-sm">
                <span className="text-gray-500">
                  {reportLoading ? "Refreshing analytics..." : "Latest analytics snapshot"}
                </span>
                {reportError && <span className="text-red-600">{reportError}</span>}
              </div>

              <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-lg border border-gray-200 bg-white p-6">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm text-gray-600">Total Sales</span>
                    <DollarSign className="h-5 w-5 text-green-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">${totalSales.toFixed(2)}</div>
                  <div className="mt-1 text-xs text-green-600">+12.5% from last month</div>
                </div>

                <div className="rounded-lg border border-gray-200 bg-white p-6">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm text-gray-600">Total Orders</span>
                    <ShoppingBag className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{totalOrders}</div>
                  <div className="mt-1 text-xs text-green-600">+8.3% from last month</div>
                </div>

                <div className="rounded-lg border border-gray-200 bg-white p-6">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm text-gray-600">Total Users</span>
                    <Users className="h-5 w-5 text-purple-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{totalUsers}</div>
                  <div className="mt-1 text-xs text-green-600">+15.2% from last month</div>
                </div>

                <div className="rounded-lg border border-gray-200 bg-white p-6">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm text-gray-600">Revenue</span>
                    <TrendingUp className="h-5 w-5 text-cyan-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">${revenue.toFixed(2)}</div>
                  <div className="mt-1 text-xs text-green-600">+10.1% from last month</div>
                </div>
              </div>

              <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-lg border border-gray-200 bg-white p-6">
                  <h3 className="mb-4 text-lg font-semibold text-gray-900">Sales Overview</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="sales" stroke="#0891b2" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="rounded-lg border border-gray-200 bg-white p-6">
                  <h3 className="mb-4 text-lg font-semibold text-gray-900">Sales by Category</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={categoryData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#0891b2" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-lg border border-gray-200 bg-white p-6">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">Recent Orders</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Order ID</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Customer</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Date</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm text-gray-900">#{order.id}</td>
                          <td className="px-4 py-3 text-sm text-gray-900">{order.customer}</td>
                          <td className="px-4 py-3 text-sm text-gray-600">
                            {new Date(order.date).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                                order.status === "Delivered"
                                  ? "bg-green-100 text-green-700"
                                  : order.status === "Shipped"
                                  ? "bg-blue-100 text-blue-700"
                                  : order.status === "Processing"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {order.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm font-medium text-gray-900">${order.total.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "products" && <AdminProductsPage />}
          {activeTab === "categories" && <AdminCategoriesPage />}
          {activeTab === "users" && <AdminUsersPage />}

          {activeTab === "orders" && (
            <div>
              <h1 className="mb-8 text-3xl font-bold text-gray-900">Order Management</h1>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  value={orderSearch}
                  onChange={(event) => setOrderSearch(event.target.value)}
                  placeholder="Search by order ID or customer..."
                  className="w-full max-w-sm rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
                <select
                  value={orderStatus}
                  onChange={(event) => setOrderStatus(event.target.value)}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                >
                  <option value="all">All Status</option>
                  {["pending", "paid", "shipped", "completed", "cancelled"].map((status) => (
                    <option key={status} value={status}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              {ordersError && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {ordersError}
                </div>
              )}
              <div className="rounded-lg border border-gray-200 bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50">
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Order ID</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Customer</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Date</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Items</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Total</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adminOrders
                        .filter((order) => {
                          const search = orderSearch.trim().toLowerCase();
                          const statusMatch = orderStatus === "all" || order.status === orderStatus;
                          if (!search) return statusMatch;
                          const orderIdMatch = String(order._id || "").toLowerCase().includes(search);
                          const nameMatch = String(order.user_id?.name || "")
                            .toLowerCase()
                            .includes(search);
                          return statusMatch && (orderIdMatch || nameMatch);
                        })
                        .map((order) => {
                        const items = Array.isArray(order.items) ? order.items : [];
                        const itemsCount = items.reduce((sum, item) => sum + (item.quantity || 0), 0);
                        return (
                          <tr key={order._id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="px-4 py-3 text-sm font-medium text-gray-900">#{order._id}</td>
                            <td className="px-4 py-3 text-sm text-gray-900">
                              {order.user_id?.name || "Customer"}
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-600">
                              {new Date(order.createdAt).toLocaleDateString()}
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-600">{itemsCount}</td>
                            <td className="px-4 py-3">
                              <select
                                value={order.status}
                                onChange={async (event) => {
                                  const status = event.target.value;
                                  try {
                                    await apiClient(`/api/v1/orders/${order._id}/status`, {
                                      method: "PATCH",
                                      body: JSON.stringify({ status })
                                    });
                                    setAdminOrders((prev) =>
                                      prev.map((item) => (item._id === order._id ? { ...item, status } : item))
                                    );
                                    setSelectedOrder((prev) =>
                                      prev && prev._id === order._id ? { ...prev, status } : prev
                                    );
                                  } catch (err) {
                                    setOrdersError(err.message || "Failed to update order status");
                                  }
                                }}
                                className="rounded-lg border border-gray-300 px-2 py-1 text-sm"
                              >
                                {["pending", "paid", "shipped", "completed", "cancelled"].map((status) => (
                                  <option key={status} value={status}>
                                    {status.charAt(0).toUpperCase() + status.slice(1)}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td className="px-4 py-3 text-sm font-medium text-gray-900">
                              ${Number(order.total).toFixed(2)}
                            </td>
                            <td className="px-4 py-3 text-sm text-cyan-600">
                              <button
                                onClick={() => handleViewOrderDetails(order._id, order)}
                                className="text-sm text-cyan-600 hover:text-cyan-700"
                              >
                                View Details
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
              {ordersLoading && (
                <div className="mt-3 text-sm text-gray-500">Loading orders...</div>
              )}
            </div>
          )}

          {activeTab === "reports" && (
            <div>
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Reports</h2>
                  <p className="text-gray-600">Sales performance and recent activity</p>
                </div>
                {reportLoading && <span className="text-sm text-gray-500">Loading reports...</span>}
              </div>

              <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-lg border border-gray-200 bg-white p-6">
                  <h3 className="mb-4 text-lg font-semibold text-gray-900">Sales Trend</h3>
                  <ResponsiveContainer width="100%" height={260}>
                    <LineChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="sales" stroke="#0891b2" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="rounded-lg border border-gray-200 bg-white p-6">
                  <h3 className="mb-4 text-lg font-semibold text-gray-900">Revenue by Category</h3>
                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={categoryData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#0e7490" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-lg border border-gray-200 bg-white p-6">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">Latest Orders</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50">
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Order ID</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Customer</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Items</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm text-gray-900">#{order.id}</td>
                          <td className="px-4 py-3 text-sm text-gray-900">{order.customer}</td>
                          <td className="px-4 py-3 text-sm text-gray-600">{order.items}</td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                                order.status === "completed" || order.status === "Delivered"
                                  ? "bg-green-100 text-green-700"
                                  : order.status === "shipped" || order.status === "Shipped"
                                  ? "bg-blue-100 text-blue-700"
                                  : order.status === "pending" || order.status === "Processing"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {String(order.status).charAt(0).toUpperCase() + String(order.status).slice(1)}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm font-medium text-gray-900">
                            ${Number(order.total).toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "feedback" && <AdminFeedbackPage />}
        </main>
        </div>
      </div>
      {selectedOrder && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-gray-200 p-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Order Details</h3>
              <p className="text-sm text-gray-600">#{selectedOrder._id}</p>
            </div>
            <button
              onClick={closeOrderDetails}
              className="text-gray-400 hover:text-gray-600"
            >
              Close
            </button>
          </div>
          <div className="space-y-6 p-6">
            {orderDetailError && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {orderDetailError}
              </div>
            )}
            {orderDetailLoading && (
              <div className="text-sm text-gray-500">Loading order details...</div>
            )}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <div className="text-xs uppercase text-gray-500">Customer</div>
                <div className="font-medium text-gray-900">
                  {selectedOrder.user_id?.name || "Customer"}
                </div>
                <div className="text-sm text-gray-600">{selectedOrder.user_id?.email}</div>
              </div>
              <div>
                <div className="text-xs uppercase text-gray-500">Placed</div>
                <div className="font-medium text-gray-900">
                  {new Date(selectedOrder.createdAt).toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-xs uppercase text-gray-500">Total</div>
                <div className="font-medium text-gray-900">
                  ${Number(selectedOrder.total).toFixed(2)}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {(selectedOrder.items || []).length === 0 ? (
                <div className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-600">
                  No items found for this order.
                </div>
              ) : (
                (selectedOrder.items || []).map((item) => (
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
                ))
              )}
            </div>
          </div>
        </div>
      </div>
      )}
    </>
  );
}
