import { categorySales } from "../modules/mockProducts.js";

const SimpleBarChart = () => {
  const max = Math.max(...categorySales.map((item) => item.value));
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="text-sm font-semibold text-ink">Sales by Category</p>
      <div className="mt-4 flex h-40 items-end gap-4">
        {categorySales.map((item) => (
          <div key={item.label} className="flex flex-1 flex-col items-center gap-2">
            <div className="w-full rounded-t-lg bg-teal-600" style={{ height: `${(item.value / max) * 100}%` }} />
            <span className="text-xs text-slate-500">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SimpleBarChart;
