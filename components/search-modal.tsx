"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Video, searchVideos } from "@/lib/videos";

interface SearchModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchModal({ open, onOpenChange }: SearchModalProps) {
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState<Video[]>([]);

  React.useEffect(() => {
    if (query.trim()) {
      setResults(searchVideos(query));
    } else {
      setResults([]);
    }
  }, [query]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape") {
        onOpenChange(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-0">
        <DialogHeader className="border-b px-4 py-3">
          <DialogTitle className="sr-only">Search videos</DialogTitle>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search videos, creators, tags..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9 pr-9"
              autoFocus
            />
          </div>
        </DialogHeader>
        <div className="max-h-[60vh] overflow-y-auto p-4">
          {query.trim() && results.length === 0 ? (
            <div className="py-8 text-center text-sm text-muted-foreground">
              No videos found matching &quot;{query}&quot;
            </div>
          ) : query.trim() && results.length > 0 ? (
            <div className="space-y-2">
              {results.map((video) => (
                <Link
                  key={video.slug}
                  href={`/video/${video.slug}`}
                  onClick={() => onOpenChange(false)}
                  className="block rounded-lg border p-4 transition-colors hover:bg-muted"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold">{video.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        by {video.creator} • {video.category}
                      </p>
                      {video.description && (
                        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                          {video.description}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-sm text-muted-foreground">
              Start typing to search videos...
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
