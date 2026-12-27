# GHL integration requirements — AI Search Revolution lead magnet

This funnel's lead-capture form is built and hosted in GHL (matching the
existing pattern used for the Provider Network survey —
`app/components/provider-network/ProviderNetworkSurveyEmbed.tsx`), then
embedded here via iframe. Nothing is built as a custom form posting to a
webhook from this codebase. No workflow, tag, or automation described below
has been created or activated — this is a spec for whoever builds it in GHL.

## Form fields (configure in the GHL form builder)

| Field | Required | Notes |
|---|---|---|
| First Name | Yes | Standard contact field |
| Business Name | Yes | Map to the contact's Company Name field |
| Email | Yes | Standard contact field |
| Rental Industry Category | No | Dropdown: Portable Toilet / Restroom Trailer, Roll-Off Dumpster, Construction Equipment, Event & Party, Other — map to a custom field, e.g. `rental_category` |

Do **not** add a phone number field, and do **not** check "enable SMS" /
auto-enroll in any SMS workflow on this form — the brief is explicit that a
phone number must not be required and contacts must not be auto-enrolled in
SMS campaigns.

**Submit button label:** "Send Me the Free Guide"

**Consent copy to include on the form** (adjust wording to your preferred
legal phrasing, but keep the substance):

> By submitting this form, you'll receive the guide by email and occasional
> educational content from Rental Growth Systems. We respect your privacy —
> see our [Privacy Policy](/privacy-policy). Unsubscribe anytime.

## Contact + CRM handling

- **Create or update, don't duplicate:** use GHL's standard "create or
  update by email" contact matching — do not create a second contact record
  for a returning lead.
- **Lead source:** set a source field (e.g. `lead_source` = "AI Search
  Revolution Guide") so this funnel is attributable separately from other
  intake forms.
- **Tag:** apply `lead-magnet-ai-search-guide` to every contact submitting
  this form.
- **UTM / attribution:** GHL forms capture UTM parameters from the page URL
  automatically when the hidden UTM fields are enabled in the form's
  tracking settings — enable that, so the existing `utm_source` /
  `utm_medium` / `utm_campaign` / `utm_content` query params used elsewhere
  on this site flow through to the contact record.

## Successful-submission redirect

Configure the form's "On Submit" action to **redirect** (not show an inline
thank-you message) to:

```
https://www.rentalgrowthsystems.com/ai-search-guide/thank-you
```

This is how the site learns a submission actually succeeded — the
`/ai-search-guide/thank-you` page view is the only trigger for the
`ai_guide_form_submit` tracking event (see `app/ai-search-guide/thank-you/page.tsx`),
since the form itself is in a cross-origin iframe this codebase can't
directly observe. Do not wire up an inline "success" state inside the iframe
instead — a redirect is required for tracking to work correctly, and so the
guide and Quick Fit Call CTA are reachable without requiring a sales call.

## Workflow (build in GHL, do not activate until approved)

On a tagged `lead-magnet-ai-search-guide` submission:

1. Create/update the contact per the mapping above.
2. Send an email immediately delivering the PDF (link to the hosted PDF —
   see the placeholder path noted in `AiGuideLeadForm.tsx` and the
   thank-you page; swap in the real hosted URL once the PDF is uploaded).
3. Enroll the contact in the existing RGS educational newsletter —
   **only** if they're eligible and have not opted out, and respect any
   existing suppression list.
4. Do not enroll in any SMS sequence.

## Before going live

- [ ] Build the form in GHL with the fields above; drop its ID into
      `GHL_FORM_ID` in `AiGuideLeadForm.tsx`.
- [ ] Upload the real PDF and update the download link on the thank-you
      page (currently a placeholder path).
- [ ] Set the form's redirect to `/ai-search-guide/thank-you`.
- [ ] Build (but do not activate) the workflow above; get sign-off before
      turning it on.
- [ ] Send a real test submission through the live form before announcing
      the funnel publicly.
