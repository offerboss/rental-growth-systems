"use client";

import { useEffect } from "react";

import { pushDataLayerEvent } from "../../lib/analytics";

// Fires ai_guide_form_submit exactly once, on arrival at this page. This is
// the only trustworthy signal this codebase has that the GHL-hosted lead
// form actually succeeded — the form lives in a cross-origin iframe, so we
// can't observe its submission directly, and the GHL form is expected to
// redirect here only on a real success (see GHL_INTEGRATION.md). Nothing
// here simulates a submission; it just reports one that already happened.
export default function FormSubmitTracking() {
  useEffect(() => {
    pushDataLayerEvent("ai_guide_form_submit");
  }, []);

  return null;
}
