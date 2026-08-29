import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, User, Search, Scale, Sun, Moon } from "lucide-react";
import SearchBar from "./SearchBar";
import CardNav from "./CardNav";
import Logo from "../common/Logo";
import {
  productMegaMenu,
  businessMenu,
  supportMenu,
  resourcesMenu,
} from "../../data/navigation";
import { useWishlist } from "../../context/WishlistContext";
import { useCompare } from "../../context/CompareContext";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { useAuthModal } from "../../context/AuthModalContext";
import { useTheme } from "../../context/ThemeContext";

// Top-level nav categories shown in the compact hover/click menu. Only the
// labels are visible on open — each category's options only appear once the
// user hovers (or taps, on touch devices) it. Products' groups (Networking,
// Wireless, ...) carry their own nested `children` too, so e.g. hovering
// "Networking" reveals Routers/Switches/etc in a third column — that nested
// level exists in the data (see src/data/navigation.js) but wasn't reachable
// from this menu before.
const cardNavItems = [
  {
    label: "Products",
    children: productMegaMenu.map((group) => ({
      label: group.label,
      to: `/categories/${group.slug}`,
      children: (group.items || []).map((item) => ({
        label: item.label,
        to: `/categories/${group.slug}/${item.slug}`,
      })),
    })),
  },
  {
    label: "Solutions",
    children: [{ label: "Explore Solutions", to: "/solutions" }],
  },
  {
    label: "Brands",
    children: [{ label: "All Brands", to: "/brands" }],
  },
  {
    label: "Deals",
    children: [{ label: "Current Deals", to: "/deals" }],
  },
  {
    label: "Business",
    children: businessMenu,
  },
  {
    label: "Support",
    children: supportMenu,
  },
  {
    label: "Resources",
    children: resourcesMenu,
  },
];

// The actual nav bar: hamburger + logo + search + action icons, with the
// card panel that opens beneath it. Used two ways:
//  - Header.jsx wraps this in a sticky bar for every page except the
//    homepage.
//  - Hero.jsx renders this directly inside the hero section on the
//    homepage, with `onDark` forced true since it always sits over the
//    dark hero video.
export default function SiteNav({ onDark = false, className = "", onMenuToggle }) {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const { count: wishlistCount } = useWishlist();
  const { count: compareCount } = useCompare();
  const { count: cartCount } = useCart();
  const { isAuthenticated, user } = useAuth();
  const { openLoginModal } = useAuthModal();
  const { theme, toggleTheme } = useTheme();

  const iconClass = onDark
    ? "text-footerTextMuted hover:text-footerAccent transition-colors"
    : "text-text-muted hover:text-accent transition-colors";
  const badgeClass = onDark ? "bg-footerAccent text-footerBtnText" : "bg-accent text-bg";
  const menuColor = onDark ? "#F2F3F5" : undefined;
  // Uniform circular pill so the reveal-group's gooey filter has matching
  // solid shapes to blend/split, like the reference animation's icon row.
  const navIconBtn = "relative flex items-center justify-center h-10 w-10 rounded-full bg-surface-2 shadow-sm";

  return (
    <div className={className}>
      <CardNav
        items={cardNavItems}
        baseColor="transparent"
        menuColor={menuColor}
        onExpandedChange={onMenuToggle}
        logo={<Logo onDark={onDark} />}
        search={<SearchBar alwaysExpanded />}
        actions={
          <>
            <button
              type="button"
              className={`md:hidden p-2 ${iconClass}`}
              onClick={() => setMobileSearchOpen((v) => !v)}
              aria-label="Toggle search"
            >
              <Search size={20} />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className={`${navIconBtn} ${iconClass}`}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <Link to="/wishlist" className={`${navIconBtn} ${iconClass}`} aria-label="Wishlist">
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span
                  className={`absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center ${badgeClass}`}
                >
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link
              to="/compare"
              className={`${navIconBtn} hidden sm:flex ${iconClass}`}
              aria-label="Compare"
            >
              <Scale size={20} />
              {compareCount > 0 && (
                <span
                  className={`absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center ${badgeClass}`}
                >
                  {compareCount}
                </span>
              )}
            </Link>
            {isAuthenticated ? (
              <Link
                to="/account"
                className={`${navIconBtn} hidden sm:flex ${iconClass}`}
                aria-label={`Account — ${user?.name}`}
                title={user?.name}
              >
                <User size={20} />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => openLoginModal()}
                className={`${navIconBtn} hidden sm:flex ${iconClass}`}
                aria-label="Sign In"
                title="Sign In"
              >
                <User size={20} />
              </button>
            )}
            <Link to="/cart" className={`${navIconBtn} ${iconClass}`} aria-label="Cart">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span
                  className={`absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center ${badgeClass}`}
                >
                  {cartCount}
                </span>
              )}
            </Link>
          </>
        }
      />

      {mobileSearchOpen && (
        <div className="md:hidden border-t border-border px-4 py-3 bg-bg">
          <SearchBar autoFocus alwaysExpanded onSubmit={() => setMobileSearchOpen(false)} />
        </div>
      )}
    </div>
  );
}