import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionPage } from "@/components/collection-page";
import { getCategoryDescription } from "@/lib/collection-copy";
import {
  getAllCategorySlugs,
  getCategoryBySlug,
  getVideosByCategorySlug,
  slugify,
} from "@/lib/videos";
import { getOgImage } from "@/lib/seo";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllCategorySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {};
  }

  const title = `${category} video examples | Motiongeist`;
  const description = getCategoryDescription(category);

  return {
    title,
    description,
    alternates: {
      canonical: `/category/${slugify(category)}`,
    },
    openGraph: {
      title,
      description,
      url: `/category/${slugify(category)}`,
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

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  return (
    <CollectionPage
      eyebrow="Category"
      title={`${category} video examples`}
      description={getCategoryDescription(category)}
      path={`/category/${slugify(category)}`}
      videos={getVideosByCategorySlug(slug)}
    />
  );
}
