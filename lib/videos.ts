import videosData from "@/data/videos.json";
import { videoEditorial } from "@/lib/video-editorial";

export interface Video {
  slug: string;
  title: string;
  creator: string;
  creatorUrl?: string;
  category: string;
  tags: string[];
  videoUrl: string;
  thumbnailUrl?: string;
  description?: string;
  originalUrl?: string;
  summary?: string;
  analysis?: string[];
  takeaways?: string[];
  patterns?: string[];
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function enrichVideo(video: Video): Video {
  const editorial = videoEditorial[video.slug];

  if (!editorial) {
    return video;
  }

  return {
    ...video,
    ...editorial,
  };
}

export function getAllVideos(): Video[] {
  return (videosData as Video[]).map(enrichVideo);
}

export function getVideoBySlug(slug: string): Video | undefined {
  const video = (videosData as Video[]).find((video) => video.slug === slug);
  return video ? enrichVideo(video) : undefined;
}

export function getVideosBySlugs(slugs: string[]): Video[] {
  const videos = getAllVideos();
  return slugs
    .map((slug) => videos.find((video) => video.slug === slug))
    .filter((video): video is Video => Boolean(video));
}

export function getVideosByCategory(category: string): Video[] {
  if (category === "All") {
    return getAllVideos();
  }
  return getAllVideos().filter((video) => video.category === category);
}

export function getVideosByCategorySlug(slug: string): Video[] {
  return getAllVideos().filter((video) => slugify(video.category) === slug);
}

export function getVideosByTagSlug(slug: string): Video[] {
  return getAllVideos().filter((video) =>
    video.tags.some((tag) => slugify(tag) === slug)
  );
}

export function getVideosByCreatorSlug(slug: string): Video[] {
  return getAllVideos().filter((video) => slugify(video.creator) === slug);
}

export function getVideosByPatternSlug(slug: string): Video[] {
  return getAllVideos().filter((video) =>
    video.patterns?.some((pattern) => slugify(pattern) === slug)
  );
}

export function searchVideos(query: string): Video[] {
  const lowerQuery = query.toLowerCase();
  return getAllVideos().filter(
    (video) =>
      video.title.toLowerCase().includes(lowerQuery) ||
      video.creator.toLowerCase().includes(lowerQuery) ||
      video.description?.toLowerCase().includes(lowerQuery) ||
      video.summary?.toLowerCase().includes(lowerQuery) ||
      video.analysis?.some((paragraph) =>
        paragraph.toLowerCase().includes(lowerQuery)
      ) ||
      video.takeaways?.some((takeaway) =>
        takeaway.toLowerCase().includes(lowerQuery)
      ) ||
      video.patterns?.some((pattern) =>
        pattern.toLowerCase().includes(lowerQuery)
      ) ||
      video.tags.some((tag) => tag.toLowerCase().includes(lowerQuery)) ||
      video.category.toLowerCase().includes(lowerQuery)
  );
}

export function getRelatedVideos(
  currentSlug: string,
  limit: number = 6
): Video[] {
  const currentVideo = getVideoBySlug(currentSlug);
  if (!currentVideo) return [];

  const related = getAllVideos()
    .filter(
      (video) =>
        video.slug !== currentSlug &&
        (video.category === currentVideo.category ||
          video.tags.some((tag) => currentVideo.tags.includes(tag)) ||
          video.patterns?.some((pattern) =>
            currentVideo.patterns?.includes(pattern)
          ))
    )
    .slice(0, limit);

  return related;
}

export function getAllCategories(): string[] {
  const categories = new Set(videosData.map((video) => video.category));
  return ["All", ...Array.from(categories).sort()];
}

export function getAllCategorySlugs(): string[] {
  return getAllCategories()
    .filter((category) => category !== "All")
    .map(slugify);
}

export function getAllTags(): string[] {
  const tags = new Set(
    videosData.flatMap((video) => video.tags.map((tag) => tag.toLowerCase()))
  );
  return Array.from(tags).sort();
}

export function getAllTagSlugs(): string[] {
  return getAllTags().map(slugify);
}

export function getAllCreators(): string[] {
  const creators = new Set(videosData.map((video) => video.creator));
  return Array.from(creators).sort();
}

export function getAllCreatorSlugs(): string[] {
  return getAllCreators().map(slugify);
}

export function getAllPatterns(): string[] {
  const patterns = new Set(
    getAllVideos().flatMap((video) => video.patterns ?? [])
  );
  return Array.from(patterns).sort();
}

export function getAllPatternSlugs(): string[] {
  return getAllPatterns().map(slugify);
}

export function getCategoryBySlug(slug: string): string | undefined {
  return getAllCategories().find((category) => slugify(category) === slug);
}

export function getTagBySlug(slug: string): string | undefined {
  return getAllTags().find((tag) => slugify(tag) === slug);
}

export function getCreatorBySlug(slug: string): string | undefined {
  return getAllCreators().find((creator) => slugify(creator) === slug);
}

export function getPatternBySlug(slug: string): string | undefined {
  return getAllPatterns().find((pattern) => slugify(pattern) === slug);
}
