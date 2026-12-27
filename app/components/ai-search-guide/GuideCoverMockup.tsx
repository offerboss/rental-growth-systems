// Placeholder 3D-style cover mockup for "The AI Search Revolution" guide —
// built with CSS only (no stock photography or generic AI/robot imagery).
// Swap this out for a mockup using the real cover artwork once the PDF and
// its cover design are supplied; the surrounding layout does not need to
// change when that happens.

const SIZES = {
  md: { width: 220, height: 304 },
  lg: { width: 280, height: 386 },
} as const;

export default function GuideCoverMockup({ size = "lg" }: { size?: keyof typeof SIZES }) {
  const { width, height } = SIZES[size];

  return (
    <div className="mx-auto" style={{ width, perspective: "1400px" }} aria-hidden="true">
      <div
        className="relative"
        style={{
          width,
          height,
          transformStyle: "preserve-3d",
          transform: "rotateY(-20deg) rotateX(2deg)",
        }}
      >
        {/* Page-edge strip, suggesting the book's depth */}
        <div
          className="absolute top-1.5 bottom-1.5 rounded-sm bg-gradient-to-b from-gray-100 via-white to-gray-200"
          style={{
            left: "100%",
            width: 16,
            transform: "rotateY(58deg) translateX(-2px)",
            transformOrigin: "left center",
            boxShadow: "inset -3px 0 6px rgba(15,23,42,0.18)",
          }}
        />

        {/* Front cover */}
        <div
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-r-2xl rounded-l-sm border-l-[6px] border-orange-500 bg-gradient-to-br from-navy-900 via-navy-800 to-[#0b1830] p-6 shadow-[0_35px_70px_-24px_rgba(5,10,25,0.65)]"
        >
          <div>
            <span className="inline-flex items-center rounded-full border border-orange-400/60 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-orange-300">
              Free Guide
            </span>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-300">
              2027–2028 Edition
            </p>
            <h3 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-white">
              The AI Search Revolution
            </h3>
            <p className="mt-3 text-sm leading-snug text-gray-300">
              7 Ways AI Is Changing How Customers Find Rental Businesses
            </p>
          </div>

          <div className="flex items-center gap-2 border-t border-white/10 pt-3">
            <div className="h-6 w-6 shrink-0 rounded bg-orange-500" />
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-300">
              Rental Growth Systems
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
