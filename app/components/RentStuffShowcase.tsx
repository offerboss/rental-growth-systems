import Image from "next/image";
import type { ComponentType } from "react";
import rentStuffScreenshot from "../../public/images/RentStuff-App-Home-Page-Screenshot.jpg";

type Benefit = {
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
};

function RepeatIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 9.75 19.5 6.75m0 0L16.5 3.75M19.5 6.75H8.25A4.5 4.5 0 0 0 3.75 11.25v1.5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25 4.5 17.25m0 0 3 3M4.5 17.25h11.25a4.5 4.5 0 0 0 4.5-4.5v-1.5" />
    </svg>
  );
}

function UsersIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
      <circle cx="9" cy="8" r="3" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <circle cx="17" cy="9" r="2.4" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19a4.2 4.2 0 0 1 6.5-3.5" />
    </svg>
  );
}

function ShareIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
      <circle cx="6" cy="12" r="2.25" />
      <circle cx="18" cy="6" r="2.25" />
      <circle cx="18" cy="18" r="2.25" />
      <path strokeLinecap="round" d="M8.1 10.9 15.9 7.1M8.1 13.1l7.8 3.8" />
    </svg>
  );
}

function RocketIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.63 8.39m5.96 5.98a14.926 14.926 0 0 1-5.84 2.58m0 0a6 6 0 0 1-7.38-5.84h4.8m2.58 5.84a14.927 14.927 0 0 1-2.58-5.84m0 0a14.98 14.98 0 0 1 12.12-6.16" />
    </svg>
  );
}

const BENEFITS: Benefit[] = [
  {
    title: "Repeat Rentals",
    description: "Make it easy for past customers to book again.",
    icon: RepeatIcon,
  },
  {
    title: "Customer Retention",
    description: "Stay connected beyond the first rental.",
    icon: UsersIcon,
  },
  {
    title: "Cross-category referrals",
    description: "Referral revenue across rental categories is planned for later releases. It is not available now.",
    icon: ShareIcon,
  },
];

export default function RentStuffShowcase() {
  return (
    <section className="bg-white pb-12 pt-5 sm:pb-16 sm:pt-7">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2.5rem] border border-gray-200/70 bg-[#fdfbf9] shadow-[0_12px_32px_-16px_rgba(15,27,45,0.14)]">
          <div className="grid items-center gap-10 p-8 sm:p-10 md:grid-cols-5 md:gap-8 md:p-14 lg:p-16">
            {/* Left column — copy and benefits (~60%) */}
            <div className="md:col-span-3">
              <span className="inline-flex items-center rounded-full border border-orange-300 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-500">
                Included With Every Partnership
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl">
                Turn One-Time Renters Into Repeat Customers.
              </h2>

              <p className="mt-4 text-lg leading-relaxed text-gray-500">
                RentStuff is the app included with every partnership. A past customer can see a
                previous rental and rent again from that same provider. It is not a launched
                marketplace across rental categories.
              </p>

              <div className="mt-8 space-y-5">
                {BENEFITS.map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50">
                      <benefit.icon className="h-6 w-6 text-orange-500" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-navy-900">{benefit.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-gray-500">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-8 flex items-center gap-2 text-sm italic text-gray-400">
                <RocketIcon className="h-4 w-4 shrink-0 text-orange-400" />
                <span>Referral revenue and additional network features are coming in future releases.</span>
              </p>
            </div>

            {/* Right column — phone mockup (~40%) */}
            <div className="md:col-span-2">
              <div className="relative mx-auto flex max-w-[260px] justify-center md:max-w-none md:justify-end">
                <div
                  aria-hidden="true"
                  className="absolute -inset-6 -z-10 rounded-full bg-gradient-to-br from-orange-100 via-orange-50 to-transparent blur-2xl"
                />

                <div className="relative w-[230px] rounded-[2.75rem] border-[6px] border-gray-900 bg-gray-900 p-2 shadow-[0_24px_60px_-20px_rgba(15,27,45,0.45)] sm:w-[250px]">
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-2 z-10 h-1.5 w-14 -translate-x-1/2 rounded-full bg-gray-700"
                  />
                  <div
                    className="relative overflow-hidden rounded-[2.1rem] bg-white"
                    style={{ aspectRatio: "706 / 1390" }}
                  >
                    <Image
                      src={rentStuffScreenshot}
                      alt="RentStuff mobile app showing a customer's previous Throne Ranger restroom trailer rental and the option to rent again."
                      fill
                      sizes="(min-width: 768px) 250px, 230px"
                      className="object-cover"
                      style={{ objectPosition: "center 36%" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
