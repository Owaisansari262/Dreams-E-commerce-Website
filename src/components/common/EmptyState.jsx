import { Link } from "react-router-dom";

export default function EmptyState({ icon: Icon, title, message, actionLabel, actionTo, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-4">
      {Icon && (
        <div className="w-14 h-14 rounded-full bg-surface-2 border border-border flex items-center justify-center mb-4">
          <Icon size={24} className="text-text-faint" strokeWidth={1.5} />
        </div>
      )}
      <h3 className="text-base font-semibold text-text mb-1.5">{title}</h3>
      {message && <p className="text-sm text-text-muted max-w-sm mb-5">{message}</p>}
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn-primary">
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && !actionTo && (
        <button onClick={onAction} className="btn-primary">
          {actionLabel}
        </button>
      )}
    </div>
  );
}
