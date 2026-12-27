// Small helper for pushing custom GTM dataLayer events from client
// components. GTM itself (see app/layout.tsx) already initializes
// window.dataLayer — this just pushes onto it defensively, since the
// container script may not have loaded yet when an early click fires.

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function pushDataLayerEvent(event: string, extra?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...extra });
}
