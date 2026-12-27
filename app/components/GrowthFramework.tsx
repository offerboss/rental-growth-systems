import Link from "next/link";
import type { ReactNode } from "react";

const ICON_CLASS = "h-7 w-7 text-orange-500";

function VisibilityIcon() {
  return (
    <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path strokeLinecap="round" d="M20 20l-4.3-4.3" />
    </svg>
  );
}

function TrustIcon() {
  return (
    <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3.25 19 6v5c0 5-3.5 8.5-7 9.75C8.5 19.5 5 16 5 11V6l7-2.75Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.25 11 14.25 15.25 9.5" />
    </svg>
  );
}

function ConvertIcon() {
  return (
    <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4.75h16L14.5 12.5v6l-5-2.25v-3.75L4 4.75Z" />
    </svg>
  );
}

function RepeatIcon() {
  return (
    <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 9.75 19.5 6.75m0 0L16.5 3.75M19.5 6.75H8.25A4.5 4.5 0 0 0 3.75 11.25v1.5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25 4.5 17.25m0 0 3 3M4.5 17.25h11.25a4.5 4.5 0 0 0 4.5-4.5v-1.5" />
    </svg>
  );
}

function SystemsIcon() {
  return (
    <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.31 10.84 21.95 10.98 21.95 13.02 19.31 13.16 17.99 16.35 19.75 18.31 18.31 19.75 16.35 17.99 13.16 19.31 13.02 21.95 10.98 21.95 10.84 19.31 7.65 17.99 5.69 19.75 4.25 18.31 6.01 16.35 4.69 13.16 2.05 13.02 2.05 10.98 4.69 10.84 6.01 7.65 4.25 5.69 5.69 4.25 7.65 6.01 10.84 4.69 10.98 2.05 13.02 2.05 13.16 4.69 16.35 6.01 18.31 4.25 19.75 5.69 17.99 7.65Z"
      />
      <circle cx="12" cy="12" r="3.1" />
    </svg>
  );
}

type GrowthPillar = {
  key: string;
  label: string;
  headline: string;
  copy: string;
  solutionSlug: string;
  icon: ReactNode;
};

const GROWTH_PILLARS: GrowthPillar[] = [
  {
    key: "visibility",
    label: "Increase Visibility",
    headline: "Get Found Everywhere.",
    copy: "Increase your visibility across Google, AI-powered search, industry directories and targeted advertising.",
    solutionSlug: "customer-acquisition",
    icon: <VisibilityIcon />,
  },
  {
    key: "trust",
    label: "Build Trust",
    headline: "Become the Obvious Choice.",
    copy: "Build credibility through authentic reviews, accurate business information, professional websites and a stronger online reputation.",
    solutionSlug: "customer-acquisition",
    icon: <TrustIcon />,
  },
  {
    key: "convert",
    label: "Capture & Convert Demand",
    headline: "Turn Inquiries Into Rentals.",
    copy: "Capture more opportunities, respond faster, automate follow-up and simplify the booking process.",
    solutionSlug: "digital-infrastructure",
    icon: <ConvertIcon />,
  },
  {
    key: "repeat",
    label: "Generate Repeat Revenue",
    headline: "Build a Moat Around Your Customers.",
    copy: "Turn one-time renters into loyal, repeat customers through RentStuff, reactivation campaigns and referrals.",
    solutionSlug: "customer-value",
    icon: <RepeatIcon />,
  },
  {
    key: "systems",
    label: "Build Systems & Efficiency",
    headline: "Grow Without the Growing Pains.",
    copy: "Leverage CRM, automation and AI tools to grow your business without unnecessary operational complexity.",
    solutionSlug: "digital-infrastructure",
    icon: <SystemsIcon />,
  },
];

export default function GrowthFramework() {
  return (
    <section className="bg-gray-50 pt-12 pb-20 sm:pt-16 sm:pb-28" id="what-we-build">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
            The RGS Growth Framework
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Five Pillars. One Goal: A More Profitable Rental Business.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-500">
            Get discovered more often, earn trust faster, convert more inquiries and build a
            business customers come back to for years.
          </p>
        </div>

        {/* Cards */}
        <div className="mx-auto mt-14 grid max-w-md gap-6 sm:max-w-3xl sm:grid-cols-2 lg:max-w-none lg:grid-cols-5">
          {GROWTH_PILLARS.map((pillar) => (
            <article
              key={pillar.key}
              className="group flex flex-col items-center rounded-3xl border border-gray-200/70 bg-white p-6 text-center shadow-[0_12px_32px_-16px_rgba(15,27,45,0.18)] transition-shadow hover:shadow-[0_16px_40px_-16px_rgba(15,27,45,0.26)]"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-orange-100/80">
                {pillar.icon}
              </div>

              <p className="mt-4 text-[13px] font-semibold uppercase tracking-wide text-orange-500">
                {pillar.label}
              </p>

              <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-navy-900">
                {pillar.headline}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-500">{pillar.copy}</p>

              <Link
                href={`/solutions/${pillar.solutionSlug}`}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-500 transition-colors hover:text-orange-600"
              >
                Learn More
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
