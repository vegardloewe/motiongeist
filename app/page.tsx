"use client";

import { useState, Suspense } from "react";
import { Header } from "@/components/header";
import { TagFilter } from "@/components/tag-filter";
import { VideoGrid } from "@/components/video-grid";
import { SearchModal } from "@/components/search-modal";
import { getVideosByCategory } from "@/lib/videos";
import { useSearchParams } from "next/navigation";

function HomePageContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || "All";
  const [searchOpen, setSearchOpen] = useState(false);

  const videos = getVideosByCategory(category);

  return (
    <>
      <Header onSearchClick={() => setSearchOpen(true)} />
      <TagFilter />
      <VideoGrid videos={videos} />
      <SearchModal open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomePageContent />
    </Suspense>
  );
}
