"use client";

import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getAllCategories, slugify } from "@/lib/videos";
import { useSearchParams } from "next/navigation";

function TagFilterContent() {
  const searchParams = useSearchParams();
  const categories = getAllCategories();
  const selectedCategory = searchParams.get("category") || "All";

  return (
    <div className="sticky top-12 z-40 w-full bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-12 items-center gap-2 overflow-x-auto py-2 scrollbar-hide">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "ghost"}
              size="sm"
              className={`cursor-pointer whitespace-nowrap rounded-full transition-all ${
                selectedCategory === category
                  ? "bg-foreground text-background hover:bg-foreground/90"
                  : "hover:bg-muted"
              }`}
              asChild
            >
              <Link
                href={
                  category === "All" ? "/" : `/category/${slugify(category)}`
                }
              >
                {category}
              </Link>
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
