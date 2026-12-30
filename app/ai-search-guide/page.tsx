import type { Metadata } from "next";
import Link from "next/link";

import AiGuideLeadForm from "../components/ai-search-guide/AiGuideLeadForm";
import GuideCoverImage from "../components/ai-search-guide/GuideCoverImage";
import Breadcrumbs from "../components/content/Breadcrumbs";
import Footer from "../components/Footer";
import Header from "../components/Header";
import JsonLd from "../components/JsonLd";
import TrackedCta from "../components/TrackedCta";
import { breadcrumbJsonLd } from "../lib/seo/json-ld";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "../lib/seo/site-config";

const PAGE_TITLE = "The AI Search Revolution: Free Guide for Rental Businesses";
const PAGE_DESCRIPTION =
  "Seven ways AI is changing how customers discover, evaluate and choose rental companies — and how to position your business to win in 2027 and beyond. Free guide for rental business owners.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/ai-search-guide" },
  openGraph: {
    type: "website",
    title: `${PAGE_TITLE} | ${SITE_NAME}`,
    description: PAGE_DESCRIPTION,
    url: "/ai-search-guide",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | ${SITE_NAME}`,
    description: PAGE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const DISCOVERIES = [
  "Why AI-powered search is changing customer acquisition.",
  "How accurate business information can improve discoverability.",
  "Why trust and online reputation increasingly matter.",
  "How to reduce friction between discovery and booking.",
  "How AI and automation can help independent rental companies compete.",
  "How to build a customer retention moat.",
  "How to take advantage of the early-mover opportunity.",
];

const INDUSTRIES = [
  { name: "Portable Toilet & Restroom Trailer Rentals", href: "/industries/portable-toilet-rental" },
  { name: "Roll-Off Dumpster Rentals", href: "/industries/dumpster-rental" },
  { name: "Construction Equipment Rentals", href: "/industries/equipment-rental" },
  { name: "Event & Party Rentals", href: "/industries/event-rental" },
];

export default function AiSearchGuidePage() {
  return (
    <>
      <Header />
      <main>
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "The AI Search Revolution Guide", url: "/ai-search-guide" },
          ])}
        />

        {/* Hero + lead capture */}
        <section className="bg-white pt-16 pb-16 sm:pt-24 sm:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[{ name: "Home", href: "/" }, { name: "The AI Search Revolution Guide" }]}
            />

            <div className="mt-8 grid items-start gap-12 lg:grid-cols-5 lg:gap-10">
              <div className="lg:col-span-3">
                <span className="inline-flex items-center rounded-full border border-orange-300 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-500">
                  Free Guide for Rental Business Owners
                </span>
                <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-5xl">
                  The AI Search Revolution Is Here. Don&apos;t Let Your Competitors Get There
                  First.
                </h1>
                <p className="mt-5 text-lg leading-relaxed text-gray-500">
                  Seven ways AI is changing how customers discover, evaluate and choose rental
                  companies — and how to position your business to win in 2027 and beyond.
                </p>

                <div className="mt-6 lg:hidden">
                  <GuideCoverImage size="heroMobile" />
                </div>

                <div id="get-guide" className="mt-8 scroll-mt-24">
                  <AiGuideLeadForm />
                </div>
              </div>

              <div className="hidden lg:col-span-2 lg:block">
                <GuideCoverImage size="heroDesktop" />
              </div>
            </div>
          </div>
        </section>

        {/* What you'll discover */}
        <section className="bg-gray-50 py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              What You&apos;ll Discover
            </h2>
            <ol className="mt-8 grid gap-5 sm:grid-cols-2">
              {DISCOVERIES.map((item, index) => (
                <li key={item} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-[0_8px_24px_-16px_rgba(15,27,45,0.18)]">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-500">
                    {index + 1}
                  </span>
                  <span className="text-base leading-relaxed text-gray-600">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Built specifically for rental businesses */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Built Specifically for Rental Businesses
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-500">
              The guide draws on examples and strategies relevant to the categories Rental Growth
              Systems works with every day.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {INDUSTRIES.map((industry) => (
                <Link
                  key={industry.href}
                  href={industry.href}
                  className="rounded-xl border border-gray-200/70 bg-gray-50 p-5 text-base font-semibold text-navy-900 transition-colors hover:border-orange-300 hover:bg-orange-50"
                >
                  {industry.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Warning and opportunity */}
        <section className="bg-gray-50 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              A Threat for Some. An Opportunity for Others.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-gray-600">
              <p>
                Search is evolving from simply presenting a list of websites toward actively
                helping customers evaluate their options and take action — summarizing providers,
                answering questions directly, and pointing people toward businesses that are easy
                to find, easy to trust, and easy to book with.
              </p>
              <p>
                For rental companies that keep doing things the way they always have, that shift
                is a real competitive threat. For companies willing to adapt their visibility,
                trust signals and customer systems now, it&apos;s an opportunity to get ahead
                while most competitors are still catching up.
              </p>
              <p>
                This guide won&apos;t promise guaranteed AI recommendations, rankings, or revenue
                increases — no one honestly can. What it offers is a practical look at what&apos;s
                changing and what rental business owners can reasonably do about it.
              </p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative overflow-hidden bg-navy-900 py-16 sm:py-20">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-32 right-0 h-[380px] w-[380px] rounded-full bg-orange-500/10 blur-3xl" />
          </div>
          <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Get Your Free Guide
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-gray-300">
              19 pages of research, practical strategies and actionable insights — delivered
              straight to your inbox.
            </p>
            <div className="mt-8">
              <TrackedCta
                href="#get-guide"
                event="ai_guide_cta_click"
                className="inline-flex items-center rounded-lg bg-orange-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-orange-600 hover:shadow-xl active:scale-[0.98]"
              >
                Get Your Free Guide
              </TrackedCta>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
