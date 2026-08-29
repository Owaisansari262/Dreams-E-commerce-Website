// Lightweight dependency-free horizontal bar list (top products, revenue by category).
export default function HorizontalBarList({ data, valueKey = "value", labelKey = "label", formatValue }) {
  const max = Math.max(...data.map((d) => d[valueKey]), 1);
  return (
    <div className="space-y-3">
      {data.map((d) => (
        <div key={d[labelKey]}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-text-muted truncate pr-2">{d[labelKey]}</span>
            <span className="text-xs font-mono text-text shrink-0">{formatValue ? formatValue(d[valueKey]) : d[valueKey]}</span>
          </div>
          <div className="h-1.5 rounded-full bg-surface-3 overflow-hidden">
            <div className="h-full bg-accent rounded-full" style={{ width: `${(d[valueKey] / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
