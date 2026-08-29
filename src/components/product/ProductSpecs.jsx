export default function ProductSpecs({ specifications }) {
  const entries = Object.entries(specifications || {});
  if (entries.length === 0) return <p className="text-sm text-text-muted">No specifications listed.</p>;

  return (
    <div className="card overflow-hidden">
      {entries.map(([key, value], i) => (
        <div
          key={key}
          className={`flex items-center justify-between gap-4 px-4 py-3 text-sm ${i % 2 === 0 ? "bg-surface-2" : "bg-surface"}`}
        >
          <span className="text-text-muted">{key}</span>
          <span className="font-mono text-text text-right">{value}</span>
        </div>
      ))}
    </div>
  );
}
