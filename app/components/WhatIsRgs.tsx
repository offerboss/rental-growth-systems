import { WHAT_IS_RGS } from "../lib/seo/site-config";

export default function WhatIsRgs() {
  return (
    <section className="bg-white pt-12 pb-12 sm:pt-20 sm:pb-20" id="what-is-rgs">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
          What is Rental Growth Systems?
        </h2>
        <div className="mt-4 space-y-4 text-base leading-relaxed text-gray-600">
          {WHAT_IS_RGS.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
