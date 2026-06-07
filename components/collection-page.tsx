import Link from "next/link";
import { Header } from "@/components/header";
import { VideoGrid } from "@/components/video-grid";
import { Video } from "@/lib/videos";
import { getItemListJsonLd } from "@/lib/seo";

interface CollectionPageProps {
  eyebrow: string;
  title: string;
  description: string;
  path: string;
  videos: Video[];
  relatedLinks?: {
    label: string;
    href: string;
  }[];
}

export function CollectionPage({
  eyebrow,
  title,
  description,
  path,
  videos,
  relatedLinks = [],
}: CollectionPageProps) {
  const itemListJsonLd = getItemListJsonLd({
    name: title,
    description,
    path,
    videos,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <Header />
      <main>
        <section className="border-b">
          <div className="container mx-auto px-4 py-10 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-medium uppercase tracking-wide text-muted-foreground">
                {eyebrow}
              </p>
              <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                {title}
              </h1>
              <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
                {description}
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                {videos.length} {videos.length === 1 ? "video" : "videos"}
              </p>
            </div>

            {relatedLinks.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2">
                {relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-full border px-3 py-1 text-sm transition-colors hover:bg-muted"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        <VideoGrid videos={videos} />
      </main>
    </>
  );
}
