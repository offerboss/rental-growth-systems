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

function ShieldCheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3.25 19 6v5c0 5-3.5 8.5-7 9.75C8.5 19.5 5 16 5 11V6l7-2.75Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.25 11 14.25 15.25 9.5" />
    </svg>
  );
}

function DeviceIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
      <rect x="7" y="2.5" width="10" height="19" rx="2" />
      <path strokeLinecap="round" d="M11 18.5h2" />
    </svg>
  );
}

const BENEFITS: Benefit[] = [
  {
    title: "Elevate Your Brand & Build Trust",
    description: "Project the professionalism of a major rental company and stand out from local competitors.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Stay in Your Customers' Pockets",
    description: "Give customers direct access to your business from their phone's home screen.",
    icon: DeviceIcon,
  },
  {
    title: "Win More Repeat Rentals",
    description: "Make renting from you again easier than searching Google for another provider.",
    icon: RepeatIcon,
  },
  {
    title: "Unlock New Revenue Opportunities",
    description: "Connect customers with complementary rentals, with future opportunities to earn referral revenue on equipment you don't own.",
    icon: ShareIcon,
  },
];

export default function RentStuffShowcase() {
  return (
    <section
      id="rentstuff"
      className="scroll-mt-20 bg-white pb-12 pt-5 sm:scroll-mt-[88px] sm:pb-16 sm:pt-7"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2.5rem] border border-gray-200/70 bg-[#fdfbf9] shadow-[0_12px_32px_-16px_rgba(15,27,45,0.14)]">
          <div className="grid items-center gap-10 p-8 sm:p-10 md:grid-cols-5 md:gap-8 md:p-14 lg:p-16">
            {/* Left column — copy and benefits (~60%) */}
            <div className="md:col-span-3">
              <span className="inline-flex items-center rounded-full border border-orange-300 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-500">
                Included With Every Partnership
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl">
                Give Your Rental Business Its Own Branded App.
              </h2>

              <p className="mt-4 text-lg leading-relaxed text-gray-500">
                Big-company technology for independent rental businesses. Build trust, stand out
                from competitors, and generate more repeat business with a personalized mobile app
                featuring your brand.
              </p>

              <div className="mt-6 space-y-3">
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

              <p className="mt-6 text-base font-bold text-navy-900">
                Your brand. Your customers. Your competitive advantage.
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
