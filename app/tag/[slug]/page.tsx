import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionPage } from "@/components/collection-page";
import { getTagDescription } from "@/lib/collection-copy";
import {
  getAllTagSlugs,
  getTagBySlug,
  getVideosByTagSlug,
  slugify,
} from "@/lib/videos";
import { getOgImage } from "@/lib/seo";

interface TagPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllTagSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: TagPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tag = getTagBySlug(slug);

  if (!tag) {
    return {};
  }

  const title = `${tag} video examples | Motiongeist`;
  const description = getTagDescription(tag);

  return {
    title,
    description,
    alternates: {
      canonical: `/tag/${slugify(tag)}`,
    },
    openGraph: {
      title,
      description,
      url: `/tag/${slugify(tag)}`,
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

export default async function TagPage({ params }: TagPageProps) {
  const { slug } = await params;
  const tag = getTagBySlug(slug);

  if (!tag) {
    notFound();
  }

  return (
    <CollectionPage
      eyebrow="Tag"
      title={`${tag} video examples`}
      description={getTagDescription(tag)}
      path={`/tag/${slugify(tag)}`}
      videos={getVideosByTagSlug(slug)}
    />
  );
}
