import { recentOrders } from "../modules/mockProducts.js";

const statusColors = {
  Delivered: "bg-emerald-100 text-emerald-600",
  Shipped: "bg-blue-100 text-blue-600",
  Processing: "bg-amber-100 text-amber-600"
};

const AdminTable = () => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="text-sm font-semibold text-ink">Recent Orders</p>
      <table className="mt-4 w-full text-left text-xs">
        <thead className="text-slate-400">
          <tr>
            <th className="py-2">Order ID</th>
            <th className="py-2">Customer</th>
            <th className="py-2">Date</th>
            <th className="py-2">Status</th>
            <th className="py-2 text-right">Total</th>
          </tr>
        </thead>
        <tbody className="text-slate-600">
          {recentOrders.map((order) => (
            <tr key={order.id} className="border-t border-slate-100">
              <td className="py-3">{order.id}</td>
              <td className="py-3">{order.customer}</td>
              <td className="py-3">{order.date}</td>
              <td className="py-3">
                <span className={`rounded-full px-2 py-1 ${statusColors[order.status]}`}>
                  {order.status}
                </span>
              </td>
              <td className="py-3 text-right font-semibold text-ink">{order.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminTable;
