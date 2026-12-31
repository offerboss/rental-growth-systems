import type { Metadata } from "next";

import ApplicationSurveyEmbed from "../../components/ai-search-guide/ApplicationSurveyEmbed";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import TrackedCta from "../../components/TrackedCta";
import FormSubmitTracking from "./FormSubmitTracking";
import VslPlayer from "./VslPlayer";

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

        <section className="bg-white py-10 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:items-start lg:gap-14">
              {/* Left column (~40%): guide confirmation */}
              <div className="text-center lg:text-left">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 lg:mx-0">
                  <svg
                    className="h-7 w-7 text-orange-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>

                <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                  You&apos;re One Step Ahead of the Competition.
                </h1>
                <p className="mt-4 text-lg leading-relaxed text-gray-500">
                  Your copy of The AI Search Revolution is on its way to your inbox. You can also
                  download it directly below.
                </p>

                <div className="mt-6">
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

              {/* Right column (~60%): VSL */}
              <div>
                <h2 className="text-xl font-bold tracking-tight text-navy-900 sm:text-2xl">
                  Discover How to Win More High-Value Rental Jobs.
                </h2>
                <div className="mt-4">
                  <VslPlayer src={VSL_VIDEO_URL} />
                </div>
                <p className="mt-3 text-center text-sm text-gray-400">Watch the 5-minute video.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold tracking-tight text-navy-900 sm:text-2xl">
              See If Rental Growth Systems Is a Fit for Your Company
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-gray-500">
              Complete the brief application below. We&apos;ll review your market, service area,
              and current growth goals before recommending the right next step.
            </p>

            <div className="mx-auto mt-6 max-w-[700px]">
              <ApplicationSurveyEmbed />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
