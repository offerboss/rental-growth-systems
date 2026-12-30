import Image from "next/image";

import guideCoverSrc from "../../../public/images/ai-search-revolution-guide-book.png";

const GUIDE_COVER_ALT =
  "The AI Search Revolution — Rental Growth Systems 2027–2028 Industry Playbook.";

// Display widths only — each container's aspect-ratio is derived from the
// source file's real dimensions, so the book's own proportions never
// distort. "promo" matches the homepage section's original footprint;
// "heroMobile"/"heroDesktop" are ~30% larger, per the 2026-12-29 request to
// give the book more visual presence on the landing page specifically.
const WIDTHS = {
  promo: 220,
  heroMobile: 286,
  heroDesktop: 365,
} as const;

export default function GuideCoverImage({ size = "heroDesktop" }: { size?: keyof typeof WIDTHS }) {
  const width = WIDTHS[size];

  return (
    <div
      className="relative mx-auto"
      style={{
        width,
        aspectRatio: `${guideCoverSrc.width} / ${guideCoverSrc.height}`,
      }}
    >
      <Image
        src={guideCoverSrc}
        alt={GUIDE_COVER_ALT}
        fill
        sizes={`${width}px`}
        className="object-contain"
      />
    </div>
  );
}
