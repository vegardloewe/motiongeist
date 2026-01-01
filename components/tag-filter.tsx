"use client";

import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { getAllCategories } from "@/lib/videos";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

function TagFilterContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const categories = getAllCategories();
  const selectedCategory = searchParams.get("category") || "All";

  const handleCategoryChange = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category === "All") {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    const queryString = params.toString();
    router.push(`${pathname}${queryString ? `?${queryString}` : ""}`);
  };

  return (
    <div className="sticky top-12 z-40 w-full bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-12 items-center gap-2 overflow-x-auto py-2 scrollbar-hide">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "ghost"}
              size="sm"
              onClick={() => handleCategoryChange(category)}
              className={`cursor-pointer whitespace-nowrap rounded-full transition-all ${
                selectedCategory === category
                  ? "bg-foreground text-background hover:bg-foreground/90"
                  : "hover:bg-muted"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TagFilter() {
  return (
    <Suspense fallback={<div className="h-14" />}>
      <TagFilterContent />
    </Suspense>
  );
}
