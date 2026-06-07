import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ExternalLink, ArrowLeft, ArrowRight } from "lucide-react";
import { Header } from "@/components/header";
import { VideoPlayer } from "@/components/video-player";
import { VideoGrid } from "@/components/video-grid";
import { Button } from "@/components/ui/button";
import { ShareButton } from "@/components/share-button";
import {
  getVideoBySlug,
  getRelatedVideos,
  getAllVideos,
  slugify,
} from "@/lib/videos";
import {
  absoluteUrl,
  getOgImage,
  getVideoDescription,
  getVideoJsonLd,
  getVideoTitle,
} from "@/lib/seo";

interface VideoDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const videos = getAllVideos();
  return videos.map((video) => ({
    slug: video.slug,
  }));
}

export async function generateMetadata({
  params,
}: VideoDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const video = getVideoBySlug(slug);

  if (!video) {
    return {};
  }

  const title = getVideoTitle(video);
  const description = getVideoDescription(video);

  return {
    title,
    description,
    alternates: {
      canonical: `/video/${video.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/video/${video.slug}`,
      type: "video.other",
      images: getOgImage(title),
      videos: [
        {
          url: absoluteUrl(video.videoUrl),
          type: "video/mp4",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: getOgImage(title).map((image) => image.url),
    },
  };
}

export default async function VideoDetailPage({
  params,
}: VideoDetailPageProps) {
  const { slug } = await params;
  const video = getVideoBySlug(slug);

  if (!video) {
    notFound();
  }

  const relatedVideos = getRelatedVideos(slug);
  const allVideos = getAllVideos();
  const currentIndex = allVideos.findIndex((v) => v.slug === slug);
  const prevVideo = currentIndex > 0 ? allVideos[currentIndex - 1] : null;
  const nextVideo =
    currentIndex < allVideos.length - 1 ? allVideos[currentIndex + 1] : null;
  const videoJsonLd = getVideoJsonLd(video);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
      />
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <article className="max-w-4xl mx-auto">
          {/* Navigation */}
          <div className="mb-6 flex items-center justify-between">
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              ← Back to all videos
            </Link>
            <div className="flex items-center gap-2">
              {prevVideo && (
                <Link
                  href={`/video/${prevVideo.slug}`}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              )}
              {nextVideo && (
                <Link
                  href={`/video/${nextVideo.slug}`}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>

          {/* Title and Meta */}
          <div className="mb-6">
            <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
              {video.title}
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <Link
                href={`/category/${slugify(video.category)}`}
                className="hover:text-foreground"
              >
                {video.category}
              </Link>
              <span>•</span>
              <Link
                href={`/company/${slugify(video.creator)}`}
                className="hover:text-foreground"
              >
                {video.creator}
              </Link>
            </div>
          </div>

          {/* Video Player */}
          <div className="mb-8">
            <VideoPlayer
              videoUrl={video.videoUrl}
              thumbnailUrl={video.thumbnailUrl}
              title={video.title}
            />
          </div>

          {/* Editorial copy */}
          {(video.summary || video.analysis?.length || video.takeaways?.length) && (
            <div className="mb-8 space-y-8">
              {video.summary && (
                <p className="text-lg leading-8 text-muted-foreground">
                  {video.summary}
                </p>
              )}

              {video.analysis && video.analysis.length > 0 && (
                <section>
                  <h2 className="mb-3 text-2xl font-semibold tracking-tight">
                    Why this video works
                  </h2>
                  <div className="space-y-4 text-muted-foreground">
                    {video.analysis.map((paragraph) => (
                      <p key={paragraph} className="leading-7">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              )}

              {video.takeaways && video.takeaways.length > 0 && (
                <section>
                  <h2 className="mb-3 text-2xl font-semibold tracking-tight">
                    Takeaways
                  </h2>
                  <ul className="space-y-2 text-muted-foreground">
                    {video.takeaways.map((takeaway) => (
                      <li key={takeaway} className="leading-7">
                        {takeaway}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <ShareButton title={video.title} slug={video.slug} />
            {video.originalUrl && (
              <Button variant="outline" asChild>
                <a
                  href={video.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  Visit Original
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            )}
            {video.creatorUrl && (
              <Button variant="ghost" asChild>
                <a
                  href={video.creatorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  Visit {video.creator}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            )}
          </div>

          {/* Taxonomy */}
          {(video.tags.length > 0 || video.patterns?.length) && (
            <div className="mb-12 space-y-5">
              {video.patterns && video.patterns.length > 0 && (
                <section>
                  <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-muted-foreground">
                    Patterns
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {video.patterns.map((pattern) => (
                      <Link
                        key={pattern}
                        href={`/pattern/${slugify(pattern)}`}
                        className="rounded-full border bg-muted px-3 py-1 text-sm transition-colors hover:bg-muted/80"
                      >
                        {pattern}
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {video.tags.length > 0 && (
                <section>
                  <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-muted-foreground">
                    Tags
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {video.tags.map((tag) => (
                      <Link
                        key={tag}
                        href={`/tag/${slugify(tag)}`}
                        className="rounded-full border bg-muted px-3 py-1 text-sm transition-colors hover:bg-muted/80"
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </article>

        {relatedVideos.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-6 text-2xl font-bold">Related Videos</h2>
            <VideoGrid videos={relatedVideos} noPadding />
          </div>
        )}
      </main>
    </>
  );
}
