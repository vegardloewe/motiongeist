import videosData from "@/data/videos.json";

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
}

export function getAllVideos(): Video[] {
  return videosData as Video[];
}

export function getVideoBySlug(slug: string): Video | undefined {
  return videosData.find((video) => video.slug === slug) as Video | undefined;
}

export function getVideosByCategory(category: string): Video[] {
  if (category === "All") {
    return getAllVideos();
  }
  return videosData.filter((video) => video.category === category) as Video[];
}

export function searchVideos(query: string): Video[] {
  const lowerQuery = query.toLowerCase();
  return videosData.filter(
    (video) =>
      video.title.toLowerCase().includes(lowerQuery) ||
      video.creator.toLowerCase().includes(lowerQuery) ||
      video.description?.toLowerCase().includes(lowerQuery) ||
      video.tags.some((tag) => tag.toLowerCase().includes(lowerQuery)) ||
      video.category.toLowerCase().includes(lowerQuery)
  ) as Video[];
}

export function getRelatedVideos(
  currentSlug: string,
  limit: number = 6
): Video[] {
  const currentVideo = getVideoBySlug(currentSlug);
  if (!currentVideo) return [];

  const related = videosData
    .filter(
      (video) =>
        video.slug !== currentSlug &&
        (video.category === currentVideo.category ||
          video.tags.some((tag) => currentVideo.tags.includes(tag)))
    )
    .slice(0, limit) as Video[];

  return related;
}

export function getAllCategories(): string[] {
  const categories = new Set(videosData.map((video) => video.category));
  return ["All", ...Array.from(categories).sort()];
}

export function getAllTags(): string[] {
  const tags = new Set(
    videosData.flatMap((video) => video.tags.map((tag) => tag.toLowerCase()))
  );
  return Array.from(tags).sort();
}

