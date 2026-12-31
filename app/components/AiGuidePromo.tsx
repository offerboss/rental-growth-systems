import GuideCoverImage from "./ai-search-guide/GuideCoverImage";
import TrackedCta from "./TrackedCta";

const BENEFITS = [
  "Understand how AI is changing search and customer decisions.",
  "Discover how to build lasting competitive advantages.",
  "Learn how to turn one-time renters into long-term customers.",
  "Get a practical 90-day action plan and AI readiness scorecard.",
];

export default function AiGuidePromo() {
  return (
    <section
      id="ai-search-guide"
      className="relative scroll-mt-20 overflow-hidden bg-navy-900 py-16 sm:scroll-mt-[88px] sm:py-20"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute -bottom-32 left-0 h-[360px] w-[360px] rounded-full bg-navy-700/50 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-5 lg:gap-10">
          {/* Left column — copy and CTA (~60%) */}
          <div className="lg:col-span-3">
            <span className="inline-flex items-center rounded-full border border-orange-400/60 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
              Free 2027–2028 Industry Guide
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              AI Is Changing How Customers Find Rental Businesses. Are You Ready?
            </h2>

            <p className="mt-5 text-lg leading-relaxed text-gray-300">
              The rules of customer acquisition are changing. Rental companies that learn to
              leverage AI, improve their digital visibility and build stronger customer retention
              systems today could gain a significant competitive advantage over the next two
              years.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-gray-300">
              Discover seven major shifts reshaping the rental industry and what you can do right
              now to get ahead.
            </p>

            <ul className="mt-6 space-y-3">
              {BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-gray-200">
                  <svg
                    className="mt-0.5 h-5 w-5 shrink-0 text-orange-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span className="text-base leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <TrackedCta
                href="/ai-search-guide"
                event="ai_guide_cta_click"
                className="inline-flex items-center rounded-lg bg-orange-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-orange-600 hover:shadow-xl active:scale-[0.98]"
              >
                Get Your Free Guide
              </TrackedCta>
              <p className="mt-3 text-sm text-gray-400">
                19 pages of research, practical strategies and actionable insights for rental
                business owners.
              </p>
            </div>
          </div>

          {/* Right column — guide cover mockup (~40%) */}
          <div className="lg:col-span-2">
            <GuideCoverImage size="promo" />
          </div>
        </div>
      </div>
    </section>
  );
}
