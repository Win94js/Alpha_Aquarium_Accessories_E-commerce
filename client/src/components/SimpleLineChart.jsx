const SimpleLineChart = () => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="text-sm font-semibold text-ink">Sales Overview</p>
      <svg className="mt-4 h-40 w-full" viewBox="0 0 400 160" fill="none">
        <path
          d="M10 120 C60 80 110 90 160 70 C210 50 260 30 310 40 C350 50 380 60 390 65"
          stroke="#0ea5a4"
          strokeWidth="3"
          fill="none"
        />
        <path d="M10 120 L390 65" stroke="#e2e8f0" strokeDasharray="4 6" />
      </svg>
    </div>
  );
};

export default SimpleLineChart;
