"use client";

import { Video } from "@/lib/videos";
import { VideoCard } from "@/components/video-card";
import { cn } from "@/lib/utils";

interface VideoGridProps {
  videos: Video[];
  noPadding?: boolean;
}

export function VideoGrid({ videos, noPadding = false }: VideoGridProps) {
  if (videos.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p className="text-muted-foreground">No videos found.</p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "container mx-auto px-4 sm:px-6 lg:px-8 py-8",
        noPadding ? "px-0 sm:px-0 lg:px-0" : ""
      )}
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {videos.map((video) => (
          <VideoCard key={video.slug} video={video} />
        ))}
      </div>
    </div>
  );
}
