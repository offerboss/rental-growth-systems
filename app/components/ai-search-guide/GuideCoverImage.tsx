import Image from "next/image";

import guideCoverSrc from "../../../public/images/ai-search-revolution-guide-book.png";

const GUIDE_COVER_ALT =
  "The AI Search Revolution — Rental Growth Systems 2027–2028 Industry Playbook.";

// Each container's aspect-ratio is derived from the source file's real
// dimensions, so the book's own proportions never distort. "heroMobile"/
// "heroDesktop" (the dedicated /ai-search-guide landing page) are untouched
// here — "promo" (homepage section only) stays ~220px on mobile/tablet and
// steps up to ~390px at the lg breakpoint, where that section's layout
// itself goes two-column, per the 2026-12-29 homepage-only resize request.
const SIZES = {
  promo: { className: "w-[220px] lg:w-[390px]", sizes: "(min-width: 1024px) 390px, 220px" },
  heroMobile: { className: "w-[286px]", sizes: "286px" },
  heroDesktop: { className: "w-[365px]", sizes: "365px" },
} as const;

export default function GuideCoverImage({ size = "heroDesktop" }: { size?: keyof typeof SIZES }) {
  const { className, sizes } = SIZES[size];

  return (
    <div
      className={`relative mx-auto ${className}`}
      style={{ aspectRatio: `${guideCoverSrc.width} / ${guideCoverSrc.height}` }}
    >
      <Image
        src={guideCoverSrc}
        alt={GUIDE_COVER_ALT}
        fill
        sizes={sizes}
        className="object-contain"
      />
    </div>
  );
}
