const StatCard = ({ stat }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="text-xs text-slate-500">{stat.label}</p>
      <p className="mt-2 text-lg font-semibold text-ink">{stat.value}</p>
      <p className="mt-1 text-xs text-emerald-500">{stat.delta}</p>
    </div>
  );
};

export default StatCard;
