import { Minus, Plus } from "lucide-react";

export default function QuantitySelector({ quantity, onChange, max = 999, min = 1 }) {
  function clamp(val) {
    return Math.max(min, Math.min(max, val));
  }

  return (
    <div className="inline-flex items-center border border-border rounded-md overflow-hidden">
      <button
        onClick={() => onChange(clamp(quantity - 1))}
        disabled={quantity <= min}
        className="w-9 h-10 flex items-center justify-center text-text-muted hover:text-accent hover:bg-surface-2 disabled:opacity-30 disabled:pointer-events-none transition-colors"
        aria-label="Decrease quantity"
      >
        <Minus size={14} />
      </button>
      <input
        type="number"
        value={quantity}
        min={min}
        max={max}
        onChange={(e) => {
          const val = Number(e.target.value);
          if (!Number.isNaN(val)) onChange(clamp(val));
        }}
        className="w-14 h-10 text-center bg-transparent text-sm font-mono text-text border-x border-border focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button
        onClick={() => onChange(clamp(quantity + 1))}
        disabled={quantity >= max}
        className="w-9 h-10 flex items-center justify-center text-text-muted hover:text-accent hover:bg-surface-2 disabled:opacity-30 disabled:pointer-events-none transition-colors"
        aria-label="Increase quantity"
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
