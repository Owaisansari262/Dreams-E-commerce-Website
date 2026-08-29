import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { productMegaMenu } from "../../data/navigation";

export default function MegaMenu({ onNavigate }) {
  return (
    <div
      className="absolute left-0 right-0 top-full bg-surface border-b border-border shadow-raised animate-fade-up"
      role="menu"
    >
      <div className="container-page py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {productMegaMenu.map((group) => (
            <div key={group.id}>
              <Link
                to={`/categories/${group.slug}`}
                onClick={onNavigate}
                className="flex items-center gap-1 text-sm font-semibold text-text mb-3 hover:text-accent transition-colors"
              >
                {group.label}
              </Link>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`/categories/${group.slug}/${item.slug}`}
                      onClick={onNavigate}
                      className="text-sm text-text-muted hover:text-accent transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 pt-6 border-t border-border-subtle flex items-center justify-between">
          <p className="text-sm text-text-muted">
            Not sure what you need?{" "}
            <span className="text-text">Let us help you design your network.</span>
          </p>
          <Link
            to="/solutions/build-network"
            onClick={onNavigate}
            className="btn-secondary text-xs"
          >
            Build Your Network <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
