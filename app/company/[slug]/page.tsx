import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionPage } from "@/components/collection-page";
import { getCreatorDescription } from "@/lib/collection-copy";
import {
  getAllCreatorSlugs,
  getCreatorBySlug,
  getVideosByCreatorSlug,
  slugify,
} from "@/lib/videos";
import { getOgImage } from "@/lib/seo";

interface CompanyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllCreatorSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CompanyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const creator = getCreatorBySlug(slug);

  if (!creator) {
    return {};
  }

  const title = `${creator} video examples | Motiongeist`;
  const description = getCreatorDescription(creator);

  return {
    title,
    description,
    alternates: {
      canonical: `/company/${slugify(creator)}`,
    },
    openGraph: {
      title,
      description,
      url: `/company/${slugify(creator)}`,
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

export default async function CompanyPage({ params }: CompanyPageProps) {
  const { slug } = await params;
  const creator = getCreatorBySlug(slug);

  if (!creator) {
    notFound();
  }

  return (
    <CollectionPage
      eyebrow="Company"
      title={`${creator} video examples`}
      description={getCreatorDescription(creator)}
      path={`/company/${slugify(creator)}`}
      videos={getVideosByCreatorSlug(slug)}
    />
  );
}
