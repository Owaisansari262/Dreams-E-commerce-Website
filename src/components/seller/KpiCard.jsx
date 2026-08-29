export default function KpiCard({ label, value, icon: Icon, trend, trendPositive = true }) {
  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-2.5">
        {Icon && <Icon size={17} className="text-accent" />}
        {trend && (
          <span className={`text-[11px] font-mono font-medium ${trendPositive ? "text-success" : "text-error"}`}>{trend}</span>
        )}
      </div>
      <p className="text-xl font-semibold font-mono text-text">{value}</p>
      <p className="text-xs text-text-faint mt-0.5">{label}</p>
    </div>
  );
}
