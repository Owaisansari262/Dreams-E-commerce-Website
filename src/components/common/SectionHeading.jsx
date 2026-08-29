import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function SectionHeading({ eyebrow, title, subtitle, action, titleClassName = "" }) {
  return (
    <div className="relative w-full mb-8">
      <div className="pr-0 sm:pr-48">
        {eyebrow && <p className="label-eyebrow mb-2">{eyebrow}</p>}
        <h2 className={`text-2xl sm:text-3xl font-semibold text-text tracking-tight ${titleClassName}`}>{title}</h2>
        {subtitle && <p className="text-sm text-text-muted mt-2 max-w-xl">{subtitle}</p>}
      </div>
      {action && (
        <Link
          to={action.to}
          className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover transition-colors absolute right-0 bottom-1"
        >
          {action.label} <ArrowRight size={15} />
        </Link>
      )}
    </div>
  );
}