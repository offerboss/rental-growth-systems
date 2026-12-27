"use client";

import type { ReactNode } from "react";

import { pushDataLayerEvent } from "../lib/analytics";

type TrackedCtaProps = {
  href: string;
  event: string;
  className?: string;
  children: ReactNode;
  /** Set for links that should open in a new tab (file downloads, external sites). */
  newTab?: boolean;
};

// A link that fires a GTM dataLayer event on click before navigating.
export default function TrackedCta({ href, event, className, children, newTab }: TrackedCtaProps) {
  return (
    <a
      href={href}
      className={className}
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={() => pushDataLayerEvent(event)}
    >
      {children}
    </a>
  );
}
