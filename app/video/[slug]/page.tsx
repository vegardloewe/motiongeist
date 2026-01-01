import { notFound } from "next/navigation";
import Link from "next/link";
import { ExternalLink, ArrowLeft, ArrowRight } from "lucide-react";
import { Header } from "@/components/header";
import { VideoPlayer } from "@/components/video-player";
import { VideoGrid } from "@/components/video-grid";
import { Button } from "@/components/ui/button";
import { ShareButton } from "@/components/share-button";
import { getVideoBySlug, getRelatedVideos, getAllVideos } from "@/lib/videos";

interface VideoDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const videos = getAllVideos();
  return videos.map((video) => ({
    slug: video.slug,
  }));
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

  return (
    <>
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
                href={`/?category=${encodeURIComponent(video.category)}`}
                className="hover:text-foreground"
              >
                {video.category}
              </Link>
              <span>•</span>
              {video.creatorUrl ? (
                <a
                  href={video.creatorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-foreground"
                >
                  {video.creator}
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                <span>{video.creator}</span>
              )}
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

          {/* Description */}
          {video.description && (
            <div className="mb-8">
              <p className="text-muted-foreground leading-relaxed">
                {video.description}
              </p>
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
          </div>

          {/* Tags */}
          {video.tags.length > 0 && (
            <div className="mb-12">
              <div className="flex flex-wrap gap-2">
                {video.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/?q=${encodeURIComponent(tag)}`}
                    className="rounded-full border bg-muted px-3 py-1 text-sm transition-colors hover:bg-muted/80"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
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
