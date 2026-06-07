import Link from "next/link";
import { Header } from "@/components/header";
import { VideoCard } from "@/components/video-card";
import { Video } from "@/lib/videos";
import { getArticleJsonLd, getItemListJsonLd } from "@/lib/seo";

interface EditorialPageProps {
  eyebrow: string;
  title: string;
  description: string;
  path: string;
  intro: string[];
  sections: {
    heading: string;
    body: string;
  }[];
  videos: Video[];
  takeaways?: string[];
  relatedLinks?: {
    label: string;
    href: string;
  }[];
}

export function EditorialPage({
  eyebrow,
  title,
  description,
  path,
  intro,
  sections,
  videos,
  takeaways = [],
  relatedLinks = [],
}: EditorialPageProps) {
  const articleJsonLd = getArticleJsonLd({
    title,
    description,
    path,
  });
  const itemListJsonLd = getItemListJsonLd({
    name: `${title} referenced videos`,
    description,
    path,
    videos,
  });
  const inlineVideos = videos.slice(0, sections.length + 1);
  const remainingVideos = videos.slice(sections.length + 1);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <Header />
      <main>
        <article className="border-b">
          <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <p className="mb-3 text-sm font-medium uppercase tracking-wide text-muted-foreground">
                {eyebrow}
              </p>
              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                {title}
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">
                {description}
              </p>
            </div>

            <div className="mt-8 max-w-3xl space-y-5 text-muted-foreground">
              {intro.map((paragraph) => (
                <p key={paragraph} className="leading-7">
                  {paragraph}
                </p>
              ))}
            </div>

            <InlineVideoCard video={inlineVideos[0]} />

            <div className="mt-12 max-w-3xl space-y-12">
              {sections.map((section, index) => (
                <div key={section.heading} className="space-y-6">
                  <section>
                    <h2 className="text-2xl font-semibold tracking-tight">
                      {section.heading}
                    </h2>
                    <p className="mt-3 leading-7 text-muted-foreground">
                      {section.body}
                    </p>
                  </section>
                  <InlineVideoCard video={inlineVideos[index + 1]} />
                </div>
              ))}
            </div>

            {(takeaways.length > 0 ||
              relatedLinks.length > 0 ||
              remainingVideos.length > 0) && (
              <aside className="mt-12 grid max-w-5xl gap-8 border-t pt-8 lg:grid-cols-3">
                {takeaways.length > 0 && (
                  <section>
                    <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-muted-foreground">
                      Takeaways
                    </h2>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {takeaways.map((takeaway) => (
                        <li key={takeaway} className="leading-6">
                          {takeaway}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {relatedLinks.length > 0 && (
                  <section>
                    <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-muted-foreground">
                      Related
                    </h2>
                    <div className="flex flex-wrap gap-2">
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
                  </section>
                )}

                {remainingVideos.length > 0 && (
                  <section>
                    <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-muted-foreground">
                      More references
                    </h2>
                    <div className="space-y-2">
                      {remainingVideos.map((video) => (
                        <Link
                          key={video.slug}
                          href={`/video/${video.slug}`}
                          className="block text-sm font-medium transition-colors hover:text-muted-foreground"
                        >
                          {video.title}
                        </Link>
                      ))}
                    </div>
                  </section>
                )}
              </aside>
            )}
          </div>
        </article>
      </main>
    </>
  );
}

function InlineVideoCard({ video }: { video?: Video }) {
  if (!video) {
    return null;
  }

  return (
    <div className="mt-6 max-w-xl">
      <VideoCard video={video} />
    </div>
  );
}
