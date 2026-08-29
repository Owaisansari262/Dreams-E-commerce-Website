export default function CheckoutSection({ step, title, children }) {
  return (
    <div className="card p-5 sm:p-6">
      <div className="flex items-center gap-2.5 mb-4">
        <span className="w-6 h-6 rounded-full bg-accent-dim text-accent text-xs font-bold font-mono flex items-center justify-center shrink-0">
          {step}
        </span>
        <h2 className="text-sm font-semibold text-text">{title}</h2>
      </div>
      {children}
    </div>
  );
}
