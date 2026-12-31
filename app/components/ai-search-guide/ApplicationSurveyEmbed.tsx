import Script from "next/script";

// Nebula's native GHL application survey — "Rental Growth Systems
// Application". Like the provider-network survey, each slide has a
// different height; the official embed script (loaded below) resizes the
// iframe live via postMessage as the visitor moves between slides. This is
// only a reasonable starting height for the first slide before that script
// takes over.
//
// NO application-start / application-submit tracking exists here (confirmed
// 2026-12-30 by instrumenting window.addEventListener("message") and
// attaching CDP directly to this iframe to advance a real question): the
// only postMessage traffic this widget ever sends is the iframe-resizer
// handshake/resize protocol plus two internal GHL data-fetch calls on load
// — selecting an answer and advancing a full question (verified "1 of 6" ->
// "2 of 6") produced zero additional messages. There is no documented event
// for "started" or "submitted" to hook into from this page. The only way to
// get a genuine signal would be a GHL-side change — e.g. configuring this
// survey to redirect to a dedicated completion page on submit, the same
// pattern the main lead-capture form uses (see FormSubmitTracking) — which
// is outside this codebase's front-end scope.
const GHL_SURVEY_ID = "KFWNd2nelQdtInwR1Lom";

const INITIAL_HEIGHT = 500;

export default function ApplicationSurveyEmbed() {
  return (
    <div className="rounded-2xl border border-gray-200/70 bg-white p-4 shadow-[0_12px_32px_-16px_rgba(15,27,45,0.18)] sm:p-6">
      <iframe
        src={`https://api.leadconnectorhq.com/widget/survey/${GHL_SURVEY_ID}`}
        id={GHL_SURVEY_ID}
        title="Rental Growth Systems Application"
        scrolling="no"
        style={{
          border: "none",
          width: "100%",
          height: `${INITIAL_HEIGHT}px`,
        }}
        data-cookie-consent="true"
        data-cookie-consent-provider="auto"
      />
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
    </div>
  );
}
