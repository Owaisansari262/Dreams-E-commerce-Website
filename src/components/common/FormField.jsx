export function FormField({ label, error, children, hint, required }) {
  return (
    <label className="block">
      {label && (
        <span className="block text-sm font-medium text-text mb-1.5">
          {label} {required && <span className="text-error">*</span>}
        </span>
      )}
      {children}
      {hint && !error && <span className="block text-xs text-text-faint mt-1">{hint}</span>}
      {error && <span className="block text-xs text-error mt-1">{error}</span>}
    </label>
  );
}

export function Input(props) {
  const { className = "", invalid, ...rest } = props;
  return (
    <input
      {...rest}
      className={`w-full h-11 px-3.5 rounded-md bg-surface-2 border ${
        invalid ? "border-error" : "border-border"
      } text-sm text-text placeholder:text-text-faint focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors ${className}`}
    />
  );
}

export function Select(props) {
  const { className = "", invalid, children, ...rest } = props;
  return (
    <select
      {...rest}
      className={`w-full h-11 px-3.5 rounded-md bg-surface-2 border ${
        invalid ? "border-error" : "border-border"
      } text-sm text-text focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors ${className}`}
    >
      {children}
    </select>
  );
}

export function Textarea(props) {
  const { className = "", invalid, ...rest } = props;
  return (
    <textarea
      {...rest}
      className={`w-full px-3.5 py-2.5 rounded-md bg-surface-2 border ${
        invalid ? "border-error" : "border-border"
      } text-sm text-text placeholder:text-text-faint focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors resize-none ${className}`}
    />
  );
}
