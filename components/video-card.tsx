"use client";

import Link from "next/link";
import { useRef, useEffect } from "react";
import { Video } from "@/lib/videos";

interface VideoCardProps {
  video: Video;
}

export function VideoCard({ video }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    videoElement.play().catch(() => {
      // Ignore autoplay errors - browser may block autoplay
    });
  }, []);

  return (
    <Link
      href={`/video/${video.slug}`}
      className="group relative block overflow-hidden border rounded-lg bg-card transition-all duration-300"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        <video
          ref={videoRef}
          src={video.videoUrl}
          className="h-full w-full object-cover"
          muted
          loop
          autoPlay
          playsInline
          preload="auto"
        />
        <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/60 pointer-events-none">
          <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <h3 className="text-lg font-semibold text-white leading-tight mb-1">
              {video.title}
            </h3>
            <p className="text-sm text-white/80">by {video.creator}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}
