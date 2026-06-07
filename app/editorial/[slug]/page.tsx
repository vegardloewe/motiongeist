import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialPage } from "@/components/editorial-page";
import {
  getAllEditorialSlugs,
  getEditorialPageBySlug,
} from "@/lib/editorial-pages";
import { getVideosBySlugs } from "@/lib/videos";
import { getOgImage } from "@/lib/seo";

interface EditorialRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllEditorialSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: EditorialRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getEditorialPageBySlug(slug);

  if (!page) {
    return {};
  }

  const title = `${page.title} | Motiongeist`;

  return {
    title,
    description: page.description,
    alternates: {
      canonical: `/editorial/${page.slug}`,
    },
    openGraph: {
      title,
      description: page.description,
      url: `/editorial/${page.slug}`,
      type: "article",
      images: getOgImage(title),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: page.description,
      images: getOgImage(title).map((image) => image.url),
    },
  };
}

export default async function EditorialRoute({ params }: EditorialRouteProps) {
  const { slug } = await params;
  const page = getEditorialPageBySlug(slug);

  if (!page) {
    notFound();
  }

  return (
    <EditorialPage
      eyebrow="Editorial"
      title={page.title}
      description={page.description}
      path={`/editorial/${page.slug}`}
      intro={page.intro}
      sections={page.sections}
      videos={getVideosBySlugs(page.videoSlugs)}
      takeaways={page.takeaways}
      relatedLinks={[
        {
          label: "Best SaaS product launch videos",
          href: "/inspiration/best-saas-product-launch-videos",
        },
        {
          label: "AI product demo video examples",
          href: "/inspiration/ai-product-demo-video-examples",
        },
      ]}
    />
  );
}
