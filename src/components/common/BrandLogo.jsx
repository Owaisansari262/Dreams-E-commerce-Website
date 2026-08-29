import { getBrandLogo } from "../../data/brands";

// Renders a brand's real logo image, looked up by the product/brand slug so
// every product always shows the logo that actually matches its brand.
// `className` controls sizing (use a height utility; width is automatic to
// preserve the logo's own aspect ratio).
export default function BrandLogo({ slug, name, className = "h-4" }) {
  const src = getBrandLogo(slug);
  if (!src) {
    // Fallback to the brand name as text if a brand ever has no logo on file.
    return <span className="font-mono text-[11px] text-text-faint uppercase tracking-wide">{name}</span>;
  }
  return (
    <img
      src={src}
      alt={name ? `${name} logo` : "Brand logo"}
      className={`w-auto object-contain ${className}`}
    />
  );
}