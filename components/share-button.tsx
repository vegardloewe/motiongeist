"use client";

import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ShareButtonProps {
  title: string;
  slug: string;
}

export function ShareButton({ title, slug }: ShareButtonProps) {
  const handleShare = async () => {
    const url = `${window.location.origin}/video/${slug}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          url: url,
        });
      } catch {
        // User cancelled or error occurred
      }
    } else {
      // Fallback: copy to clipboard
      await navigator.clipboard.writeText(url);
      // You could add a toast notification here
    }
  };

  return (
    <Button onClick={handleShare} className="flex items-center gap-2">
      <Share2 className="h-4 w-4" />
      Share
    </Button>
  );
}


