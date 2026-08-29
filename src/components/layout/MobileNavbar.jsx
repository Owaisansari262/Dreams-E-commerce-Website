import { useState } from "react";
import { Link } from "react-router-dom";
import { X, ChevronDown, Heart, User, ShoppingCart } from "lucide-react";
import Logo from "../common/Logo";
import {
  productMegaMenu,
  businessMenu,
  supportMenu,
  resourcesMenu,
} from "../../data/navigation";
import { useAuth } from "../../context/AuthContext";
import { useAuthModal } from "../../context/AuthModalContext";
import { useCart } from "../../context/CartContext";

const sections = [
  { label: "Solutions", to: "/solutions" },
  { label: "Brands", to: "/brands" },
  { label: "Deals", to: "/deals" },
];

function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border-subtle">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between py-3.5 text-sm font-semibold text-text"
      >
        {title}
        <ChevronDown size={16} className={`transition-transform text-text-muted ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="pb-3">{children}</div>}
    </div>
  );
}

export default function MobileNavbar({ open, onClose }) {
  const { isAuthenticated } = useAuth();
  const { openLoginModal } = useAuthModal();
  const { count: cartCount } = useCart();
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] lg:hidden">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="absolute left-0 top-0 bottom-0 w-[85%] max-w-sm bg-bg border-r border-border overflow-y-auto animate-fade-up">
        <div className="flex items-center justify-between h-16 px-4 border-b border-border">
          <Logo compact />
          <button onClick={onClose} className="p-2 text-text-muted hover:text-text" aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <div className="px-4 py-2">
          <Accordion title="Products" defaultOpen>
            <div className="space-y-3 pl-1">
              {productMegaMenu.map((group) => (
                <div key={group.id}>
                  <Link to={`/categories/${group.slug}`} onClick={onClose} className="block text-sm text-text font-medium py-1">
                    {group.label}
                  </Link>
                  <div className="pl-3 flex flex-wrap gap-x-3 gap-y-1">
                    {group.items.map((item) => (
                      <Link
                        key={item.slug}
                        to={`/categories/${group.slug}/${item.slug}`}
                        onClick={onClose}
                        className="text-xs text-text-muted hover:text-accent"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Accordion>

          {sections.map((s) => (
            <Link
              key={s.label}
              to={s.to}
              onClick={onClose}
              className="block py-3.5 text-sm font-semibold text-text border-b border-border-subtle"
            >
              {s.label}
            </Link>
          ))}

          <Accordion title="Business">
            <div className="flex flex-col gap-2 pl-1">
              {businessMenu.map((item) => (
                <Link key={item.label} to={item.to} onClick={onClose} className="text-sm text-text-muted hover:text-accent">
                  {item.label}
                </Link>
              ))}
            </div>
          </Accordion>

          <Accordion title="Support">
            <div className="flex flex-col gap-2 pl-1">
              {supportMenu.map((item) => (
                <Link key={item.label} to={item.to} onClick={onClose} className="text-sm text-text-muted hover:text-accent">
                  {item.label}
                </Link>
              ))}
            </div>
          </Accordion>

          <Accordion title="Resources">
            <div className="flex flex-col gap-2 pl-1">
              {resourcesMenu.map((item) => (
                <Link key={item.label} to={item.to} onClick={onClose} className="text-sm text-text-muted hover:text-accent">
                  {item.label}
                </Link>
              ))}
            </div>
          </Accordion>
        </div>

        <div className="flex items-center gap-4 px-4 py-4 border-t border-border mt-2">
          {isAuthenticated ? (
            <Link to="/account" onClick={onClose} className="flex items-center gap-2 text-sm text-text">
              <User size={18} /> Account
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                onClose();
                openLoginModal();
              }}
              className="flex items-center gap-2 text-sm text-text"
            >
              <User size={18} /> Sign In
            </button>
          )}
          <Link to="/wishlist" onClick={onClose} className="flex items-center gap-2 text-sm text-text">
            <Heart size={18} /> Wishlist
          </Link>
          <Link to="/cart" onClick={onClose} className="flex items-center gap-2 text-sm text-text">
            <ShoppingCart size={18} /> Cart {cartCount > 0 && `(${cartCount})`}
          </Link>
        </div>
      </div>
    </div>
  );
}
