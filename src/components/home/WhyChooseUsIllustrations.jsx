import { forwardRef } from "react";

// Hand-drawn, line-art style illustrations for the "Why Dreams Network"
// cards — mirrors the reference card composition (a single centered
// black line-art visual per card) but themed to networking/e-commerce
// products instead of the reference's lifestyle icons. Pure inline SVG,
// no external image assets or new dependencies. Strokes only (no solid
// fills) so they sit naturally on top of the translucent glass card
// background, the same way the reference illustrations sit on their
// flat color cards.

// Card 1 — router/access point with a floating authenticity check badge.
export const GenuineIllustration = forwardRef(function GenuineIllustration(props, ref) {
  return (
    <svg ref={ref} viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      {/* router body */}
      <rect x="40" y="80" width="120" height="34" rx="8" stroke="currentColor" strokeWidth="4" />
      <circle cx="58" cy="97" r="4" fill="currentColor" />
      <circle cx="74" cy="97" r="4" fill="currentColor" />
      {/* antennas */}
      <path d="M70 80 L58 46" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M110 80 L118 44" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <circle cx="57" cy="41" r="5" stroke="currentColor" strokeWidth="4" />
      <circle cx="119" cy="39" r="5" stroke="currentColor" strokeWidth="4" />
      {/* wifi signal arcs */}
      <path d="M128 96 a14 14 0 0 1 20 0" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M133 102 a7 7 0 0 1 10 0" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      {/* floating authenticity badge */}
      <g transform="translate(140,108)">
        <path
          d="M18 0 L34 6 V18 C34 30 26 37 18 40 C10 37 2 30 2 18 V6 Z"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M10 20 L16 26 L27 13" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
});

// Card 2 — a single boxed unit next to a stacked pallet of boxes,
// visualizing "retail (one) to bulk (many)".
export const RetailToBulkIllustration = forwardRef(function RetailToBulkIllustration(props, ref) {
  return (
    <svg ref={ref} viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      {/* single retail box, left */}
      <g transform="translate(18,70)">
        <rect x="0" y="10" width="46" height="40" rx="3" stroke="currentColor" strokeWidth="4" />
        <path d="M0 22 H46" stroke="currentColor" strokeWidth="4" />
        <path d="M23 10 L23 50" stroke="currentColor" strokeWidth="3" />
      </g>
      {/* bulk stack, right — three boxes staggered like a pallet */}
      <g transform="translate(96,34)">
        <rect x="0" y="52" width="42" height="34" rx="3" stroke="currentColor" strokeWidth="4" />
        <rect x="46" y="52" width="42" height="34" rx="3" stroke="currentColor" strokeWidth="4" />
        <rect x="23" y="14" width="42" height="34" rx="3" stroke="currentColor" strokeWidth="4" />
        <path d="M0 64 H42 M46 64 H88 M23 26 H65" stroke="currentColor" strokeWidth="3" />
      </g>
      {/* arrow from single to bulk */}
      <path d="M68 92 H92" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M85 85 L94 92 L85 99" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
});

// Card 3 — a delivery box in transit with signal/connectivity waves,
// tying "nationwide delivery" back to the networking theme.
export const DeliveryIllustration = forwardRef(function DeliveryIllustration(props, ref) {
  return (
    <svg ref={ref} viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      {/* ground line */}
      <path d="M20 128 H180" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 10" />
      {/* delivery box */}
      <g transform="translate(66,58)">
        <rect x="0" y="14" width="60" height="46" rx="4" stroke="currentColor" strokeWidth="4" />
        <path d="M0 32 H60" stroke="currentColor" strokeWidth="4" />
        <path d="M30 14 L30 60" stroke="currentColor" strokeWidth="3" />
        <path d="M14 14 L22 0 H38 L46 14" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      </g>
      {/* motion lines behind box */}
      <path d="M40 76 H56" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M36 90 H52" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      {/* connectivity waves above, arcing over the box like a signal */}
      <path d="M92 44 a22 22 0 0 1 32 0" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M100 52 a12 12 0 0 1 16 0" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <circle cx="108" cy="60" r="3.5" fill="currentColor" />
      {/* small map-pin marking the destination */}
      <g transform="translate(148,72)">
        <path d="M10 0 C16 0 20 4 20 10 C20 17 10 28 10 28 C10 28 0 17 0 10 C0 4 4 0 10 0 Z" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
        <circle cx="10" cy="10" r="3.5" stroke="currentColor" strokeWidth="3" />
      </g>
    </svg>
  );
});

// Card 4 — headset engineer at a workstation with a router/device on
// the desk, chat bubble confirming the "technical support" line.
export const SupportIllustration = forwardRef(function SupportIllustration(props, ref) {
  return (
    <svg ref={ref} viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      {/* desk */}
      <path d="M24 118 H176" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      {/* device/router on the desk */}
      <g transform="translate(34,92)">
        <rect x="0" y="8" width="44" height="18" rx="5" stroke="currentColor" strokeWidth="4" />
        <circle cx="10" cy="17" r="2.6" fill="currentColor" />
        <circle cx="20" cy="17" r="2.6" fill="currentColor" />
        <path d="M14 8 L10 -6" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M30 8 L34 -6" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {/* engineer with headset, simplified bust */}
      <g transform="translate(96,40)">
        <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="4" />
        {/* headset band + ear cup + mic */}
        <path d="M4 16 a16 16 0 0 1 32 0" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        <rect x="0" y="14" width="8" height="14" rx="4" stroke="currentColor" strokeWidth="3.5" />
        <path d="M4 26 Q -6 34 8 38" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        {/* shoulders */}
        <path d="M-4 62 C-4 42 44 42 44 62" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* support chat bubble */}
      <g transform="translate(140,18)">
        <rect x="0" y="0" width="42" height="28" rx="8" stroke="currentColor" strokeWidth="3.5" />
        <path d="M10 28 L6 38 L18 28 Z" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
        <circle cx="12" cy="14" r="2.4" fill="currentColor" />
        <circle cx="21" cy="14" r="2.4" fill="currentColor" />
        <circle cx="30" cy="14" r="2.4" fill="currentColor" />
      </g>
    </svg>
  );
});