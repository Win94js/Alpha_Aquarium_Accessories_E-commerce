import AdminSidebar from "../components/AdminSidebar.jsx";
import StatCard from "../components/StatCard.jsx";
import SimpleLineChart from "../components/SimpleLineChart.jsx";
import SimpleBarChart from "../components/SimpleBarChart.jsx";
import AdminTable from "../components/AdminTable.jsx";
import { adminStats } from "../modules/mockProducts.js";

const Admin = () => {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <h1 className="text-xl font-semibold text-ink">Dashboard Overview</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {adminStats.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <SimpleLineChart />
          <SimpleBarChart />
        </div>
        <div className="mt-6">
          <AdminTable />
        </div>
      </main>
    </div>
  );
};

export default Admin;
