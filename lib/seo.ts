import { Video } from "@/lib/videos";

export const SITE_URL = "https://motiongeist.com";
export const SITE_NAME = "Motiongeist";
export const DEFAULT_OG_IMAGE = "/motiongeist-og.png";

export function absoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function getOgImage(title: string) {
  return [
    {
      url: DEFAULT_OG_IMAGE,
      width: 1200,
      height: 630,
      alt: title,
    },
  ];
}

export function getVideoTitle(video: Video): string {
  return `${video.title} by ${video.creator} | ${SITE_NAME}`;
}

export function getVideoDescription(video: Video): string {
  return (
    video.summary ??
    video.description ??
    `A curated product and brand video example from ${video.creator}.`
  );
}

export function getVideoJsonLd(video: Video) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: getVideoDescription(video),
    thumbnailUrl: [absoluteUrl(DEFAULT_OG_IMAGE)],
    contentUrl: absoluteUrl(video.videoUrl),
    embedUrl: absoluteUrl(`/video/${video.slug}`),
    url: absoluteUrl(`/video/${video.slug}`),
    genre: video.category,
    keywords: [...video.tags, ...(video.patterns ?? [])].join(", "),
    creator: {
      "@type": "Organization",
      name: video.creator,
      ...(video.creatorUrl ? { url: video.creatorUrl } : {}),
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(DEFAULT_OG_IMAGE),
      },
    },
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function getItemListJsonLd({
  name,
  description,
  path,
  videos,
}: {
  name: string;
  description: string;
  path: string;
  videos: Video[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    description,
    url: absoluteUrl(path),
    numberOfItems: videos.length,
    itemListElement: videos.map((video, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/video/${video.slug}`),
      name: video.title,
      description: getVideoDescription(video),
    })),
  };
}

export function getArticleJsonLd({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(DEFAULT_OG_IMAGE),
      },
    },
    image: absoluteUrl(DEFAULT_OG_IMAGE),
  };
}
