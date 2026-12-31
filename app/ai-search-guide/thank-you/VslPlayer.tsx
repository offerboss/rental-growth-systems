"use client";

import { useRef } from "react";

import { pushDataLayerEvent } from "../../lib/analytics";

type VslPlayerProps = {
  src: string;
};

// Fires ai_guide_vsl_play exactly once, the first time the visitor actually
// starts playback — this is a same-origin <video> element we fully control,
// unlike the GHL survey below it, so this signal is genuinely reliable (see
// the code comment on ApplicationSurveyEmbed for why no equivalent event
// exists for that widget).
export default function VslPlayer({ src }: VslPlayerProps) {
  const hasFiredRef = useRef(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-navy-900 shadow-[0_12px_32px_-16px_rgba(15,27,45,0.28)]">
      <video
        controls
        preload="none"
        playsInline
        className="absolute inset-0 h-full w-full object-contain"
        onPlay={() => {
          if (hasFiredRef.current) return;
          hasFiredRef.current = true;
          pushDataLayerEvent("ai_guide_vsl_play");
        }}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support playback of this video.
      </video>
    </div>
  );
}
