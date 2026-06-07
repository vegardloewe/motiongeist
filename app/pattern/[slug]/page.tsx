import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionPage } from "@/components/collection-page";
import { getPatternDescription } from "@/lib/collection-copy";
import {
  getAllPatternSlugs,
  getPatternBySlug,
  getVideosByPatternSlug,
  slugify,
} from "@/lib/videos";
import { getOgImage } from "@/lib/seo";

interface PatternPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPatternSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PatternPageProps): Promise<Metadata> {
  const { slug } = await params;
  const pattern = getPatternBySlug(slug);

  if (!pattern) {
    return {};
  }

  const title = `${pattern} video examples | Motiongeist`;
  const description = getPatternDescription(pattern);

  return {
    title,
    description,
    alternates: {
      canonical: `/pattern/${slugify(pattern)}`,
    },
    openGraph: {
      title,
      description,
      url: `/pattern/${slugify(pattern)}`,
      type: "website",
      images: getOgImage(title),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: getOgImage(title).map((image) => image.url),
    },
  };
}

export default async function PatternPage({ params }: PatternPageProps) {
  const { slug } = await params;
  const pattern = getPatternBySlug(slug);

  if (!pattern) {
    notFound();
  }

  return (
    <CollectionPage
      eyebrow="Pattern"
      title={`${pattern} video examples`}
      description={getPatternDescription(pattern)}
      path={`/pattern/${slugify(pattern)}`}
      videos={getVideosByPatternSlug(slug)}
    />
  );
}
