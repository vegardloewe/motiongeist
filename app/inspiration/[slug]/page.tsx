import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialPage } from "@/components/editorial-page";
import {
  getAllSearchIntentSlugs,
  getSearchIntentPageBySlug,
} from "@/lib/search-intent-pages";
import { getVideosBySlugs } from "@/lib/videos";
import { getOgImage } from "@/lib/seo";

interface InspirationPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllSearchIntentSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: InspirationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getSearchIntentPageBySlug(slug);

  if (!page) {
    return {};
  }

  const title = `${page.title} | Motiongeist`;

  return {
    title,
    description: page.description,
    alternates: {
      canonical: `/inspiration/${page.slug}`,
    },
    openGraph: {
      title,
      description: page.description,
      url: `/inspiration/${page.slug}`,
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

export default async function InspirationPage({
  params,
}: InspirationPageProps) {
  const { slug } = await params;
  const page = getSearchIntentPageBySlug(slug);

  if (!page) {
    notFound();
  }

  return (
    <EditorialPage
      eyebrow="Inspiration"
      title={page.title}
      description={page.description}
      path={`/inspiration/${page.slug}`}
      intro={page.intro}
      sections={page.sections}
      videos={getVideosBySlugs(page.videoSlugs)}
      relatedLinks={[
        {
          label: "Best AI product demo videos",
          href: "/editorial/best-ai-product-demo-videos",
        },
        {
          label: "Motion breakdowns",
          href: "/editorial/motion-breakdowns",
        },
      ]}
    />
  );
}
