"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import vslThumbnailSrc from "../../../public/images/rgs-vsl-thumbnail.webp";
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-navy-900 shadow-[0_12px_32px_-16px_rgba(15,27,45,0.28)]">
      <video
        ref={videoRef}
        controls
        preload="none"
        playsInline
        className="absolute inset-0 h-full w-full object-contain"
        onPlay={() => {
          setHasStarted(true);
          if (hasFiredRef.current) return;
          hasFiredRef.current = true;
          pushDataLayerEvent("ai_guide_vsl_play");
        }}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support playback of this video.
      </video>

      {!hasStarted && (
        <button
          type="button"
          onClick={() => videoRef.current?.play()}
          aria-label="Play video: Win More High-Value Rental Jobs"
          className="group absolute inset-0 flex items-center justify-center"
        >
          <Image
            src={vslThumbnailSrc}
            alt="Rental Growth Systems video thumbnail — win more high-value rental jobs"
            fill
            sizes="(min-width: 1024px) 900px, 100vw"
            className="object-cover"
            priority
          />
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 shadow-[0_8px_24px_-4px_rgba(0,0,0,0.5)] transition-transform group-hover:scale-105 sm:h-20 sm:w-20">
            <svg
              className="ml-1 h-7 w-7 text-white sm:h-8 sm:w-8"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
