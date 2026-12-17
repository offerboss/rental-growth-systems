// Centralized industry-vertical content for /industries and /industries/[slug].
//
// Follows the same pattern as content/resources.ts: a page is a plain data
// object appended to INDUSTRIES below, rendered by app/industries pages and
// app/components/industries/*. Reuses ContentBlock (and its "[label](url)"
// inline-link syntax) from content/resources.ts instead of a second system.

import { PLATFORM_URLS } from "../app/lib/links";
import type { ContentBlock } from "./resources";
import { getResourceBySlug, link, type Resource } from "./resources";

export type ChallengeItem = {
  title: string;
  description: string;
};

export type RelatedPlatform = {
  name: string;
  description: string;
  status: "live" | "coming-soon";
  /** Present only when status is "live". */
  url?: string;
};

export type Industry = {
  slug: string;
  /**
   * YYYY-MM-DD of the last substantive copy change. Used only for sitemap
   * <lastmod>. Update it when this page's copy changes; omit it if the
   * date cannot be established. Never set it to the build date.
   */
  contentUpdated?: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  /** Answer-first opening, rendered right under the hero. */
  intro: ContentBlock[];
  challenges: ChallengeItem[];
  /** Body content under the "Acquire More Customers" pillar. */
  acquisitionSystems: ContentBlock[];
  /** Body content under the "Run a Smarter Operation" pillar. */
  infrastructureSystems: ContentBlock[];
  /** Body content under the "Make Every Customer Worth More" pillar. */
  customerValueSystems: ContentBlock[];
  /** Optional paid-search section. Omit on pages that do not discuss Google Ads. */
  paidSearch?: { heading: string; blocks: ContentBlock[] };
  relatedPlatform?: RelatedPlatform;
  /** Resource slugs, resolved via getRelatedResourcesForIndustry(). */
  relatedResources: string[];
  ctaHeadline: string;
  ctaCopy: string;
};

const INDUSTRIES: Industry[] = [
  {
    slug: "dumpster-rental",
    contentUpdated: "2026-12-17",
    name: "Dumpster Rental",
    metaTitle: "Dumpster Rental Marketing & Lead Generation",
    metaDescription:
      "Dumpster rental marketing and lead generation — acquire more customers, streamline quoting and follow-up, and build repeat contractor relationships.",
    heroHeadline: "Marketing and Lead Generation for Dumpster Rental Companies",
    heroSubheadline:
      "Rental Growth Systems helps dumpster rental companies acquire more local customers, streamline quoting and dispatch, and turn one-time haulers into repeat contractor accounts.",
    intro: [
      {
        type: "paragraph",
        text: "Dumpster rental is one of the most local, most commoditized rental categories there is — which means the companies that win are usually the ones that are easiest to find, easiest to get a price from, and fastest to follow up. Rental Growth Systems builds the specific systems that make that possible, instead of generic marketing that doesn't account for how this business actually runs.",
      },
    ],
    challenges: [
      {
        title: "Hyper-Local, Multi-Quote Shopping",
        description:
          "Customers routinely compare two or three haulers in the same local service area and book with whichever one responds first with a clear price.",
      },
      {
        title: "Size and Pricing Confusion",
        description:
          "Customers don't always know what yard size they need, so quote pages have to make that decision easy instead of assuming prior knowledge.",
      },
      {
        title: "Missed Calls During Drop-Off and Pickup",
        description:
          "Drivers are on the road handling deliveries and swaps at exactly the times new inquiries come in, which makes those calls the hardest ones to answer live.",
      },
      {
        title: "Recurring Demand from Contractors",
        description:
          "A meaningful share of volume comes from repeat commercial and contractor accounts, but many companies have no system for staying in front of past customers between jobs.",
      },
      {
        title: "Seasonal Spikes Around Cleanup Season",
        description:
          "Spring and fall cleanup and moving season create short windows of high demand, where slow response times cost the most business.",
      },
    ],
    acquisitionSystems: [
      {
        type: "paragraph",
        text: "For dumpster rental, acquisition centers on showing up in local search results and dedicated directories at the exact moment someone needs a hauler, then making it fast to get a price by size and rental length.",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "Local search visibility by service area and dumpster size",
          "Directory presence on platforms customers already compare offers through",
          "Clear, fast online quoting instead of a \"call for pricing\" page",
        ],
      },
      {
        type: "paragraph",
        text: `See our guides on ${link("dumpster rental SEO", "/resources/seo-for-dumpster-rental-companies")} and ${link("getting more dumpster rental leads", "/resources/how-to-get-more-dumpster-rental-leads")} for the practical side of this.`,
      },
    ],
    infrastructureSystems: [
      {
        type: "paragraph",
        text: "Because drivers are often on the road during drop-off and pickup windows, the infrastructure that matters most is what happens when your team can't answer a call live.",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "Instant quote confirmation and follow-up when a form comes in",
          "Call routing or overflow coverage during busy delivery hours",
          "A simple system for tracking which leads have actually been followed up on",
        ],
      },
      {
        type: "paragraph",
        text: "In practice, this is usually a CRM paired with automation for the repetitive steps — not a single tool, and not something that requires a dedicated ops hire to run.",
      },
    ],
    customerValueSystems: [
      {
        type: "paragraph",
        text: "A meaningful share of dumpster rental volume comes from repeat contractor and property-management accounts, so the highest-leverage work is often staying in front of past customers rather than only chasing new ones.",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "Follow-up outreach after a rental wraps, timed to likely reorder cycles",
          "Review requests while the job is still fresh",
          "Simple tracking of repeat customers so they're not treated like first-time leads",
        ],
      },
    ],
    paidSearch: {
      heading: "Google Ads for Dumpster Rental Companies",
      blocks: [
        {
          type: "paragraph",
          text: "Some dumpster searches are a homeowner who needs a container this weekend. Others are a contractor pricing a job site. Google Ads can put a hauler in front of those searches in the cities they actually deliver to, while organic rankings are still building. The dumpster rental SEO guide linked above covers the unpaid side of showing up.",
        },
        {
          type: "list",
          style: "unordered",
          items: [
            "Campaigns limited to the service area the company actually serves",
            "Attention for size-specific searches, such as a 10-yard, 20-yard, or 30-yard dumpster, kept separate from broad category terms",
            "Different handling for residential cleanout intent and contractor or construction intent",
            "Regular review of the search terms that triggered the ads, so spend is not left on unrelated queries",
            "Tracking that connects a click to a quote request or a phone call",
            "Follow-up and qualification so a paid inquiry is answered while the customer is still comparing haulers",
          ],
        },
        {
          type: "paragraph",
          text: "Rental Growth Systems provides Google Ads management on the Growth Partner plan only: Google Search campaign setup, monthly management, targeting people actively searching for rentals, conversion tracking and optimization, and lead tracking with marketing ROI reporting. Google ad spend is not included. Preferred Partner and Premium Partner do not include Google Ads management. A directory listing is a placement, not a managed search campaign. CRM and instant lead follow-up automation, which matter once an ad produces a lead, are included on Premium Partner and on Growth Partner.",
        },
        {
          type: "paragraph",
          text: `For how paid search fits with SEO and directories, see ${link("which marketing channels work for rental companies", "/resources/best-marketing-channels-for-rental-companies")}.`,
        },
      ],
    },
    relatedPlatform: {
      name: "Rolloff Dumpster Finder",
      status: "live",
      url: PLATFORM_URLS.rolloffDumpsterFinder,
      description:
        "Rolloff Dumpster Finder is a dumpster rental directory operated by Rental Growth Systems. Listed companies show up in front of customers who are actively comparing dumpster rental options in their area — a complement to the acquisition systems above, not a replacement for them.",
    },
    relatedResources: [
      "how-to-get-more-dumpster-rental-leads",
      "seo-for-dumpster-rental-companies",
      "rental-company-speed-to-lead",
    ],
    ctaHeadline: "Build the Systems Behind Your Next Stage of Growth",
    ctaCopy:
      "Let's talk about your dumpster rental business and how Rental Growth Systems can help you book more jobs.",
  },
  {
    slug: "portable-toilet-rental",
    contentUpdated: "2026-12-17",
    name: "Portable Toilet Rental",
    metaTitle: "Portable Toilet Rental Marketing & Lead Generation",
    metaDescription:
      "Portable toilet rental marketing and lead generation — acquire more event and construction customers with smarter quoting, servicing, and follow-up.",
    heroHeadline: "Marketing and Lead Generation for Portable Toilet Rental Companies",
    heroSubheadline:
      "Rental Growth Systems helps portable toilet rental companies acquire more event and construction customers, build smarter quoting and servicing systems, and turn one-time rentals into repeat accounts.",
    intro: [
      {
        type: "paragraph",
        text: "Portable toilet rental serves two distinct customer types under one business, and growth usually stalls when a company markets to both with the same generic message. Rental Growth Systems builds acquisition, quoting, and follow-up systems around how event and construction customers actually search and buy.",
      },
    ],
    challenges: [
      {
        title: "Two Very Different Buyers",
        description:
          "Event customers and construction site managers evaluate offers completely differently — appearance and delivery timing versus servicing schedule and reliability — and a single generic pitch doesn't work for both.",
      },
      {
        title: "Short Booking Windows for Construction",
        description:
          "Construction site rentals are often needed within days, so a slow quote process can lose the job before it even starts.",
      },
      {
        title: "Servicing Reliability Is Part of the Sale",
        description:
          "Unlike a one-time delivery, these rentals typically involve ongoing pump-outs, so customers are also evaluating whether a company will show up reliably for the life of the rental.",
      },
      {
        title: "Seasonal Demand Swings",
        description:
          "Event-driven demand concentrates heavily in spring and summer, while construction demand is comparatively steady, which changes how marketing and staffing should flex across the year.",
      },
      {
        title: "Standing Out in a Commoditized Category",
        description:
          "From a distance, most portable toilet companies look interchangeable online, so visibility and responsiveness often matter more than any single differentiator.",
      },
    ],
    acquisitionSystems: [
      {
        type: "paragraph",
        text: "Acquisition has to work for two different buyers at once — event planners comparing appearance and delivery timing, and construction managers comparing servicing schedules and reliability.",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "Local search and directory visibility for both event and construction-style searches",
          "Separate messaging for event vs. construction customers on the same site",
          "Fast quoting that accounts for unit type, quantity, and rental length",
        ],
      },
      {
        type: "paragraph",
        text: `See our guides on ${link("portable toilet rental SEO", "/resources/seo-for-portable-toilet-rental-companies")} and ${link("getting more portable toilet rental leads", "/resources/how-to-get-more-portable-toilet-rental-leads")} for the practical side of this.`,
      },
    ],
    infrastructureSystems: [
      {
        type: "paragraph",
        text: "Construction customers often need units within days, so the systems that matter most are the ones that shorten the time between a request coming in and a confirmed quote going out.",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "Instant acknowledgment of quote requests",
          "Simple online pricing by unit type where possible",
          "A shared system that tracks servicing schedules and rental terms, not just the initial sale",
        ],
      },
      {
        type: "paragraph",
        text: "In practice, this is usually a CRM that tracks both the initial sale and the ongoing servicing schedule, paired with automation for the repetitive follow-up steps.",
      },
    ],
    customerValueSystems: [
      {
        type: "paragraph",
        text: "Because servicing is ongoing rather than one-and-done, customer value depends on renewing construction accounts project after project and staying visible to event customers ahead of next year's planning season.",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "Outreach timed to before a recurring servicing contract lapses",
          "Review generation after events and completed job-site rentals",
          "Referral outreach to contractors and event planners who've had a good experience",
        ],
      },
    ],
    paidSearch: {
      heading: "Google Ads for Portable Toilet and Restroom Trailer Rentals",
      blocks: [
        {
          type: "paragraph",
          text: "Google Ads helps a portable toilet or restroom trailer company reach people who are already searching for a rental. That includes a construction manager who needs units on a site this week and an event customer comparing weekend delivery. It is a way to show up in those searches inside a real service area, alongside the organic and directory work above, not a substitute for them.",
        },
        {
          type: "list",
          style: "unordered",
          items: [
            "Local search campaigns limited to the cities and radius the company actually serves",
            "Separate attention for construction searches and event or wedding searches, including restroom trailer inquiries, because those customers are not shopping for the same job",
            "Keywords tied to a specific rental need, rather than broad terms that pull in unrelated clicks",
            "Conversion tracking so a click can be tied to a call or a quote request",
            "A look at lead quality, not just click volume, and follow-up while the customer is still comparing companies",
          ],
        },
        {
          type: "paragraph",
          text: "Rental Growth Systems provides Google Ads management on the Growth Partner plan only: Google Search campaign setup, monthly management, targeting people actively searching for rentals, conversion tracking and optimization, and lead tracking with marketing ROI reporting. Google ad spend is not included. Preferred Partner and Premium Partner do not include Google Ads management. A directory listing is a placement, not a managed search campaign. CRM and instant lead follow-up automation, which matter once an ad produces a lead, are included on Premium Partner and on Growth Partner.",
        },
        {
          type: "paragraph",
          text: `For how paid search fits with SEO and directories, see ${link("which marketing channels work for rental companies", "/resources/best-marketing-channels-for-rental-companies")}.`,
        },
      ],
    },
    relatedPlatform: {
      name: "Portable Toilet Finder",
      status: "live",
      url: PLATFORM_URLS.portableToiletFinder,
      description:
        "Portable Toilet Finder is a portable toilet rental directory operated by Rental Growth Systems. Listed companies show up in front of customers already comparing rental options by location — a complement to the acquisition systems above, not a replacement for them.",
    },
    relatedResources: [
      "how-to-get-more-portable-toilet-rental-leads",
      "seo-for-portable-toilet-rental-companies",
      "rental-company-speed-to-lead",
    ],
    ctaHeadline: "Build the Systems Behind Your Next Stage of Growth",
    ctaCopy:
      "Let's talk about your portable toilet rental business and how Rental Growth Systems can help you book more jobs.",
  },
  {
    slug: "restroom-trailer-rental",
    contentUpdated: "2026-12-05",
    name: "Restroom Trailer Rental",
    metaTitle: "Restroom Trailer Rental Marketing",
    metaDescription:
      "Restroom trailer rental marketing — acquire more event customers, present your fleet effectively online, and build lasting referral relationships.",
    heroHeadline: "Marketing for Restroom Trailer Rental Companies",
    heroSubheadline:
      "Rental Growth Systems helps restroom trailer companies acquire more event customers, present their fleet online the way high-consideration buyers expect, and build lasting relationships with planners and venues.",
    intro: [
      {
        type: "paragraph",
        text: "Restroom trailer rentals sit at the higher end of the portable sanitation category, where presentation and reliability matter as much as price. Rental Growth Systems helps trailer companies show their fleet the way buyers expect and follow up fast enough to win the booking.",
      },
    ],
    challenges: [
      {
        title: "A Higher-Consideration Purchase",
        description:
          "Restroom trailers cost more and get scrutinized more closely than a standard portable toilet, so customers spend more time comparing photos, amenities, and reviews before reaching out.",
      },
      {
        title: "Visual Presentation Matters More",
        description:
          "Because appearance is part of the pitch, weak photography or an unclear description of a trailer's interior and amenities can cost a booking that a phone call might otherwise have saved.",
      },
      {
        title: "Event-Driven, Calendar-Sensitive Demand",
        description:
          "Weddings and larger private events book trailers well in advance, so this business runs on a booking calendar more than a same-week dispatch model.",
      },
      {
        title: "Delivery Logistics and Site Access",
        description:
          "Trailers are larger and heavier than standard units, so site access, power, and leveling questions come up early in the sales conversation and need clear answers.",
      },
      {
        title: "Limited, Higher-Value Inventory",
        description:
          "With fewer units than standard portable toilets, each trailer booking represents a bigger share of available inventory, which makes fast, well-qualified follow-up more important per lead.",
      },
    ],
    acquisitionSystems: [
      {
        type: "paragraph",
        text: "Because restroom trailers are a higher-consideration purchase, acquisition depends more on strong visual presentation and clear amenity details than on price alone.",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "High-quality photos and clear descriptions of trailer interiors and amenities",
          "Visibility in the same searches and directories where portable toilet customers are already comparing options",
          "A quote process that captures event date, site access, and guest count upfront",
        ],
      },
      {
        type: "paragraph",
        text: `See our guide on ${link("getting more restroom trailer rental leads", "/resources/how-to-get-more-restroom-trailer-rental-leads")} for the practical side of this.`,
      },
    ],
    infrastructureSystems: [
      {
        type: "paragraph",
        text: "With a smaller, higher-value fleet than standard portable toilets, the systems that matter most are the ones that make sure every inquiry is followed up on well, since each trailer represents a larger share of available inventory.",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "A booking calendar that reflects real trailer availability",
          "Prompt follow-up that addresses delivery, power, and site-access questions early",
          "Clear confirmation and reminder communication ahead of the event date",
        ],
      },
      {
        type: "paragraph",
        text: `This is the same kind of system Rental Growth Systems built with ${link("Old Pueblo Restroom Trailers", "/system/part-1")} in Tucson, Arizona — see the walkthrough for what that actually looked like in practice.`,
      },
    ],
    customerValueSystems: [
      {
        type: "paragraph",
        text: "Event-driven trailer rentals create natural opportunities for reviews and referrals, since weddings and larger events involve planners, venues, and vendors who can become repeat referral sources.",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "Review requests timed to right after the event",
          "Simple outreach to planners and venues who've booked before",
          "Tracking which referral sources are actually producing bookings",
        ],
      },
    ],
    relatedPlatform: {
      name: "Portable Toilet Finder",
      status: "live",
      url: PLATFORM_URLS.portableToiletFinder,
      description:
        "Restroom trailer companies can also be listed on Portable Toilet Finder, a portable sanitation rental directory operated by Rental Growth Systems. It puts your fleet in front of customers comparing options by location, alongside the acquisition systems above.",
    },
    relatedResources: [
      "how-to-get-more-restroom-trailer-rental-leads",
      "rental-company-speed-to-lead",
    ],
    ctaHeadline: "Build the Systems Behind Your Next Stage of Growth",
    ctaCopy:
      "Let's talk about your restroom trailer business and how Rental Growth Systems can help you book more events.",
  },
  {
    slug: "event-rental",
    contentUpdated: "2026-12-13",
    name: "Event Rental",
    metaTitle: "Event Rental Marketing & Lead Generation",
    metaDescription:
      "Event rental marketing and lead generation — get found for weddings and parties, follow up on inquiries faster, and build repeat planner relationships.",
    heroHeadline: "Marketing and Lead Generation for Event Rental Companies",
    heroSubheadline:
      "Rental Growth Systems helps party and event rental companies get found for weddings and local events, capture inquiries before the quote window closes, and turn one booking into repeat planner relationships.",
    intro: [
      {
        type: "paragraph",
        text: "Party and event rental is won in a short quoting window, usually after a planner has spent weeks comparing tents, tables, and packages. Rental Growth Systems builds marketing and lead generation for event rental companies: local search while that research is happening, a quote path that can handle a bundled order, follow-up while several vendors are still being compared, and the review and retention work that brings planners and venues back. The work is specific to this category — wedding and party demand, seasonal booking, and repeat relationships with the people who send the next event.",
      },
    ],
    challenges: [
      {
        title: "Long Planning Cycles, Compressed Decision Windows",
        description:
          "Wedding and event customers often research for weeks, then request quotes from several rental companies in the same short window once they are ready to book.",
      },
      {
        title: "Highly Seasonal, Weather-Sensitive Demand",
        description:
          "Wedding and party season concentrates bookings into a few months, and weather-driven last-minute requests add spikes on top of that. Quieter months depend on early reservations and past customers, not on a fresh campaign.",
      },
      {
        title: "Bundled, Custom Quotes",
        description:
          "Orders typically combine several categories — tents, tables, linens, and more — so a single-item quote form undersells what the company can actually provide.",
      },
      {
        title: "Vendor Comparison Is the Norm",
        description:
          "Planners routinely price the same event with more than one rental company, so the speed and clarity of the first response carries outsized weight.",
      },
      {
        title: "Repeat Planners, Venues, and Reviews",
        description:
          "Planners, venues, and caterers who had a good event become the next season's bookings, but only if someone asks for the review and stays in touch after the load-out.",
      },
    ],
    acquisitionSystems: [
      {
        type: "paragraph",
        text: "For event rental, acquisition means showing up while a planner is still researching tents, tables, or a party package in a specific city, then giving them an obvious way to request a quote for the whole order.",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "Local search and directory visibility for tents, tables, and other core categories",
          "Quote requests that can handle a bundled, multi-item order rather than a single-product form",
          "Clear presentation of package options for common event types, including weddings and parties",
        ],
      },
      {
        type: "paragraph",
        text: `See our guide on ${link("event rental SEO", "/resources/seo-for-event-rental-companies")} for how local search visibility works for tents, tables, and other event rentals.`,
      },
    ],
    infrastructureSystems: [
      {
        type: "paragraph",
        text: "Because orders are custom and bundled, the infrastructure that matters is what helps a team price a common package quickly and reply while the planner is still comparing vendors.",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "Streamlined quoting for common package combinations, so a tent-and-tables quote is not rebuilt from scratch each time",
          "Text and email follow-up when a new inquiry comes in during a delivery or setup and nobody can answer live",
          "A shared record of event dates, delivery windows, and setup requirements, so the quote and the job are not tracked in separate inboxes",
        ],
      },
      {
        type: "paragraph",
        text: `In practice, this is a CRM with quote templates and automated follow-up for new inquiries. See our guide on ${link("rental company speed-to-lead", "/resources/rental-company-speed-to-lead")} for why the first reply usually decides the comparison.`,
      },
    ],
    customerValueSystems: [
      {
        type: "paragraph",
        text: "Repeat event business usually comes from planners, venues, and customers who already had a good event. The work after the load-out is what turns that into the next booking.",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "Review requests right after a successful event, while the job is still fresh",
          "Outreach to venues and planners between seasons, before their next event is already being quoted",
          "A simple record of which referral relationships send repeat bookings",
          "Reactivation of past event customers ahead of the next booking season",
        ],
      },
      {
        type: "paragraph",
        text: `See our guide on ${link("getting more Google reviews", "/resources/how-to-get-more-google-reviews-for-a-rental-business")} for the practical side of asking after a successful event.`,
      },
    ],
    relatedPlatform: {
      name: "Event Rental Finder",
      status: "live",
      url: PLATFORM_URLS.eventRentalFinder,
      description:
        "Event Rental Finder is an event rental directory operated by Rental Growth Systems. Listed companies show up in front of customers already comparing rental options for their event — a complement to the acquisition systems above, not a replacement for them.",
    },
    relatedResources: [
      "seo-for-event-rental-companies",
      "rental-company-speed-to-lead",
      "how-to-get-more-google-reviews-for-a-rental-business",
    ],
    ctaHeadline: "Build the Systems Behind Your Next Stage of Growth",
    ctaCopy:
      "Let's talk about your event rental business and how Rental Growth Systems can help you book more events.",
  },
  {
    slug: "equipment-rental",
    contentUpdated: "2026-12-13",
    name: "Equipment Rental",
    metaTitle: "Equipment Rental Marketing & Lead Generation",
    metaDescription:
      "Equipment rental marketing and lead generation — show up for the machines contractors search, quote faster, and keep repeat job-site accounts.",
    heroHeadline: "Marketing and Lead Generation for Equipment Rental Companies",
    heroSubheadline:
      "Rental Growth Systems helps construction and equipment rental companies get found for specific machines and broader categories, turn quote requests into booked rentals, and keep repeat contractor accounts active between projects.",
    intro: [
      {
        type: "paragraph",
        text: "Equipment rental is a contractor business with a search problem. Some customers look up a specific machine, others search the category, and most of them need a date and a price before the job site moves on. Rental Growth Systems builds marketing and lead generation for equipment rental companies around that: local search, quote capture, follow-up, and reactivation of the accounts that rent again. The work is specific to this category — contractor acquisition, equipment-category search, and repeat job-site relationships.",
      },
    ],
    challenges: [
      {
        title: "Contractor Relationships Drive Volume",
        description:
          "A large share of demand comes from a relatively small number of repeat contractor and job-site accounts, so those relationships matter more than one-off transactions.",
      },
      {
        title: "Availability and Scheduling Complexity",
        description:
          "Contractors need to know what is available and when, often for a date range tied to a project schedule. A static price list does not answer that.",
      },
      {
        title: "Higher-Stakes Quote Accuracy",
        description:
          "Equipment rentals often involve delivery, operator requirements, and damage or insurance terms that need to be clear in the quote, not discovered after the equipment is booked.",
      },
      {
        title: "Job-Site Timing Pressure",
        description:
          "Equipment is frequently needed to keep a project on schedule, so a slow reply loses the job to whichever company confirms first.",
      },
      {
        title: "Broad, Fragmented Search Behavior",
        description:
          "Customers search by specific equipment type and by general category, so local visibility has to cover both the machine name and the broader category.",
      },
    ],
    acquisitionSystems: [
      {
        type: "paragraph",
        text: "For equipment rental, acquisition is showing up for both the specific machine and the broader category, then making the quote request obvious for a contractor who already knows the dates.",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "Local search visibility by equipment category and by specific machine",
          "Directory presence where contractors already compare construction rental options",
          "A quoting process that accounts for delivery, operator needs, rental length, and the requested dates",
        ],
      },
      {
        type: "paragraph",
        text: `See our guide on ${link("construction equipment rental SEO", "/resources/seo-for-construction-equipment-rental-companies")} for how local search works across equipment categories and specific machines.`,
      },
    ],
    infrastructureSystems: [
      {
        type: "paragraph",
        text: "Because a contractor is often trying to keep a job on schedule, the systems that matter are the ones that log the inquiry, answer the date-range question, and follow up if the first reply does not land.",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "A CRM record for each quote request, so contractor accounts are not tracked in a shared inbox",
          "Quote replies that cover availability for the requested dates, delivery, and rental terms in the same conversation",
          "Follow-up on quotes that go quiet, and a record of which accounts rent repeatedly versus once",
        ],
      },
      {
        type: "paragraph",
        text: `In practice, this is a CRM paired with quoting and automated follow-up. See our guide on ${link("rental company speed-to-lead", "/resources/rental-company-speed-to-lead")} for why that first response decides so many of these jobs.`,
      },
    ],
    customerValueSystems: [
      {
        type: "paragraph",
        text: "A relatively small set of contractor and job-site accounts drives a lot of equipment rental volume. Staying in front of them between projects is often the highest-leverage marketing left to do.",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "Outreach timed to typical project cycles for repeat accounts",
          "Account history that records the equipment those contractors usually rent",
          "Review and referral requests from contractors who rent regularly",
          "Reactivation when a good account goes quiet",
        ],
      },
      {
        type: "paragraph",
        text: `See our guide on ${link("customer reactivation for rental companies", "/resources/customer-reactivation-for-rental-companies")} for staying in front of contractor accounts between projects.`,
      },
    ],
    relatedPlatform: {
      name: "Construction Rental Finder",
      status: "live",
      url: PLATFORM_URLS.constructionRentalFinder,
      description:
        "Construction Rental Finder is an equipment and construction rental directory operated by Rental Growth Systems. Listed companies show up in front of customers who are actively comparing construction rental options in their area — a complement to the acquisition systems above, not a replacement for them.",
    },
    relatedResources: [
      "seo-for-construction-equipment-rental-companies",
      "rental-company-speed-to-lead",
      "customer-reactivation-for-rental-companies",
    ],
    ctaHeadline: "Build the Systems Behind Your Next Stage of Growth",
    ctaCopy:
      "Let's talk about your equipment rental business and how Rental Growth Systems can help you book more jobs.",
  },
];

export const industries: Industry[] = INDUSTRIES;

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}

export function getAllIndustrySlugs(): string[] {
  return industries.map((industry) => industry.slug);
}

export function getRelatedResourcesForIndustry(industry: Industry): Resource[] {
  return industry.relatedResources
    .map((slug) => getResourceBySlug(slug))
    .filter((resource): resource is Resource => Boolean(resource));
}
