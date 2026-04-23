const StatCard = ({ title, value, subtitle }) => (
  <div className="card p-5">
    <p className="text-sm text-slate-400">{title}</p>
    <h3 className="mt-2 text-2xl font-bold text-white">{value}</h3>
    {subtitle && <p className="mt-2 text-xs text-slate-400">{subtitle}</p>}
  </div>
);

export default StatCard;
