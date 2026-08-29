// Lightweight dependency-free bar chart for the seller dashboard.
export default function BarChart({ data, valueKey = "value", labelKey = "label", height = 160, formatValue }) {
  const max = Math.max(...data.map((d) => d[valueKey]), 1);
  return (
    <div className="flex items-end gap-2" style={{ height }}>
      {data.map((d) => {
        const pct = Math.max(4, (d[valueKey] / max) * 100);
        return (
          <div key={d[labelKey]} className="flex-1 flex flex-col items-center justify-end h-full gap-1.5 group">
            <span className="text-[10px] font-mono text-text-faint opacity-0 group-hover:opacity-100 transition-opacity">
              {formatValue ? formatValue(d[valueKey]) : d[valueKey]}
            </span>
            <div
              className="w-full max-w-[28px] rounded-t-sm bg-accent/70 group-hover:bg-accent transition-colors"
              style={{ height: `${pct}%` }}
            />
            <span className="text-[10px] text-text-faint whitespace-nowrap">{d[labelKey]}</span>
          </div>
        );
      })}
    </div>
  );
}
