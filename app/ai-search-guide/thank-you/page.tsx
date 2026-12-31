import type { Metadata } from "next";

import Footer from "../../components/Footer";
import Header from "../../components/Header";
import TrackedCta from "../../components/TrackedCta";
import { BOOKING_URL } from "../../lib/links";
import FormSubmitTracking from "./FormSubmitTracking";

// Nebula's hosted PDF — delivered automatically by the GHL email workflow;
// this link is the on-page fallback for visitors who don't see that email.
const GUIDE_PDF_URL =
  "https://files.leadconnectorhq.com/file/6b31191d666e5342570a66e4/rgs-the-ai-search-revolution-2027-2028.pdf";

// Optimized web MP4 (confirmed 2026-12-31): video/mp4, ~88MB, decodes and
// plays correctly in Chrome (1280x720, real frames decoding during
// playback) — unlike the earlier .mov source, which never rendered video.
const VSL_VIDEO_URL =
  "https://files.leadconnectorhq.com/file/6b35c427e0163742deae3fa6/rgs-vsl-web.mp4";

const PAGE_TITLE = "Thank You — Your AI Search Revolution Guide";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  // Intentionally excluded from search results and the sitemap — this is a
  // post-submission confirmation page, not content worth indexing.
  robots: { index: false, follow: false },
  alternates: { canonical: "/ai-search-guide/thank-you" },
};

export default function AiSearchGuideThankYouPage() {
  return (
    <>
      <Header />
      <main>
        {/* Reaching this page is the only confirmation this codebase has
            that the GHL-hosted form actually succeeded (the form itself is
            a cross-origin iframe) — see FormSubmitTracking for the one-time
            ai_guide_form_submit push this relies on. */}
        <FormSubmitTracking />

        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-100">
              <svg
                className="h-8 w-8 text-orange-500"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              You&apos;re One Step Ahead of the Competition.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-gray-500">
              We&apos;ve received your request and your copy of The AI Search Revolution is on its
              way to your inbox. If it doesn&apos;t arrive in a few minutes, check your spam
              folder — or just download it directly below.
            </p>

            <div className="mt-8">
              <TrackedCta
                href={GUIDE_PDF_URL}
                event="ai_guide_download"
                newTab
                className="inline-flex items-center rounded-lg bg-orange-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-orange-600 hover:shadow-xl active:scale-[0.98]"
              >
                Download Your Guide
              </TrackedCta>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-16 sm:py-20">
          <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Want Help Putting These Strategies Into Action?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-500">
              Rental Growth Systems helps rental companies build practical systems for visibility,
              trust, customer acquisition, repeat revenue and operational efficiency.
            </p>

            <div className="mx-auto mt-8 w-full max-w-[960px]">
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-navy-900 shadow-[0_12px_32px_-16px_rgba(15,27,45,0.28)]">
                <video
                  controls
                  preload="none"
                  playsInline
                  className="absolute inset-0 h-full w-full object-contain"
                >
                  <source src={VSL_VIDEO_URL} type="video/mp4" />
                  Your browser does not support playback of this video.
                </video>
              </div>
            </div>

            <div className="mt-8">
              <TrackedCta
                href={BOOKING_URL}
                event="ai_guide_fit_call_click"
                newTab
                className="inline-flex items-center rounded-lg border-2 border-navy-900 px-8 py-3.5 text-base font-semibold text-navy-900 transition-all hover:bg-navy-900 hover:text-white active:scale-[0.98]"
              >
                Book a Quick Fit Call
              </TrackedCta>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
