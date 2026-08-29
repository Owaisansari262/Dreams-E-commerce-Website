import { Link } from "react-router-dom";
import techcartLogo from "../../assets/techcart-logo.png";

export default function Logo({ compact = false, onDark = false }) {
  return (
    <Link to="/" className="flex items-center shrink-0 group">
      <img
        src={techcartLogo}
        alt="TechCart.pk"
        className={`w-auto object-contain ${compact ? "h-8" : "h-10 sm:h-11"} ${
          onDark ? "brightness-0 invert" : "dark:brightness-0 dark:invert"
        }`}
      />
    </Link>
  );
}