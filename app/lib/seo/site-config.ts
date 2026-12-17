// Central place for the values that show up across metadata, robots.txt,
// sitemap.xml and JSON-LD. Update here rather than editing individual files.

export const SITE_URL = "https://www.rentalgrowthsystems.com";
export const SITE_NAME = "Rental Growth Systems";

export const DEFAULT_TITLE =
  "Rental Growth Systems | Growth Systems for Rental Companies";

export const TITLE_TEMPLATE = `%s | ${SITE_NAME}`;

// Leads with a plain entity definition (what RGS is) before the benefit
// framing, so it reads clearly out of context — in a search snippet, a
// social share, or an AI answer citing it.
export const DEFAULT_DESCRIPTION =
  "Rental Growth Systems builds customer acquisition, digital infrastructure, and customer value systems for rental companies — helping them get discovered, run smarter operations, and grow revenue from existing customers.";

// Visible homepage definition. Organization JSON-LD uses the same sentences.
export const WHAT_IS_RGS = [
  "Rental Growth Systems is a rental-industry marketing and growth platform. It helps rental companies get found, generate inquiries, convert those inquiries into customers, and bring past customers back.",
  "It combines directory exposure, customer acquisition systems, CRM and follow-up automation, and managed marketing on higher tiers. What is included depends on the membership tier. Preferred Partner includes directory placement. Premium Partner adds a CRM, instant lead follow-up, automated review requests, and repeat-business and referral campaigns. Growth Partner adds an SEO and content management system and Google Ads management. Google ad spend is not included in the Growth Partner fee.",
] as const;

// Used as the default social share image until a dedicated OG asset exists.
export const DEFAULT_OG_IMAGE = {
  url: "/images/hero-dashboard.png",
  width: 1448,
  height: 1086,
  alt: "Rental Growth Systems dashboard showing inquiries, bookings and revenue, beside a mobile directory listing rental companies",
};
