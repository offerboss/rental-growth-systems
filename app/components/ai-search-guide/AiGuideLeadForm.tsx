import Script from "next/script";

// Nebula's native GHL form — "RGS — AI Search Revolution Guide". Built with
// First Name*, Business Name*, Email*, Rental Industry Category (optional
// dropdown); redirects to /ai-search-guide/thank-you on success. See
// GHL_INTEGRATION.md in this directory for the full field mapping, tag, and
// redirect this form is configured with.
//
// HOLD: this component renders the real, live GHL form. Per the 2026-12-27
// rollout plan, do not deploy app/ai-search-guide/page.tsx (the only page
// that uses this component) until Nebula's synthetic testing is complete —
// keep this change staged locally/uncommitted until then.
const GHL_FORM_ID = "6jkiidPY2t07L0pdNiN6";
const IS_CONFIGURED = true;

const INITIAL_HEIGHT = 655;

export default function AiGuideLeadForm() {
  if (!IS_CONFIGURED) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-6 text-center">
        <p className="text-sm font-semibold text-navy-900">Lead form not yet connected</p>
        <p className="mt-2 text-sm leading-relaxed text-gray-500">
          This form will embed the GHL-hosted lead-capture form once it&apos;s built and its ID is
          added here. See <code className="text-xs">GHL_INTEGRATION.md</code> for the required
          fields, tag, and redirect.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-gray-200/70 bg-white p-4 shadow-[0_12px_32px_-16px_rgba(15,27,45,0.18)] sm:p-6">
      <iframe
        src={`https://api.leadconnectorhq.com/widget/form/${GHL_FORM_ID}`}
        id={`inline-${GHL_FORM_ID}`}
        title="RGS — AI Search Revolution Guide"
        scrolling="no"
        style={{
          border: "none",
          width: "100%",
          height: `${INITIAL_HEIGHT}px`,
          borderRadius: "8px",
        }}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name="RGS — AI Search Revolution Guide"
        data-height={INITIAL_HEIGHT}
        data-layout-iframe-id={`inline-${GHL_FORM_ID}`}
        data-form-id={GHL_FORM_ID}
        data-cookie-consent="true"
        data-cookie-consent-provider="auto"
      />
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
    </div>
  );
}
