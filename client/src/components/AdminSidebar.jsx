const AdminSidebar = () => {
  const items = [
    "Dashboard",
    "Products",
    "Categories",
    "Orders",
    "Users",
    "Reports",
    "Feedback"
  ];
  return (
    <aside className="w-56 shrink-0 border-r border-slate-200 bg-white px-4 py-6">
      <h2 className="text-sm font-semibold text-ink">Admin Panel</h2>
      <nav className="mt-6 space-y-3 text-sm text-slate-500">
        {items.map((item) => (
          <div
            key={item}
            className={`rounded-lg px-3 py-2 ${item === "Dashboard" ? "bg-teal-50 text-teal-600" : "hover:text-teal-600"}`}
          >
            {item}
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default AdminSidebar;
