"use client";

import { useRef, useEffect } from "react";

interface VideoPlayerProps {
  videoUrl: string;
  thumbnailUrl?: string;
  title: string;
}

export function VideoPlayer({
  videoUrl,
  title,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {
        // Ignore autoplay errors - browser may block autoplay
      });
    }
  }, [videoUrl]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted shadow-lg">
      <video
        ref={videoRef}
        src={videoUrl}
        aria-label={title}
        className="h-full w-full object-cover"
        controls
        autoPlay
        playsInline
        preload="auto"
      />
    </div>
  );
}
