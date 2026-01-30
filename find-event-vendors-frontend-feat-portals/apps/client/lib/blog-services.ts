import { strapi, STRAPI_URL } from "./strapi";
import type { StrapiBlog, StrapiListResponse, StrapiImage, VideoData } from "./types";

export async function getBlogs(): Promise<StrapiListResponse<StrapiBlog>> {
  try {
    const res = await strapi.get<StrapiListResponse<StrapiBlog>>("/blogs", {
      params: {
        populate: ["coverImage", "category"],
      },
    });

    return res.data;
  } catch (error) {
    console.error("Error fetching blogs from Strapi:", error);
    return { data: [] };
  }
}

export async function getBlogBySlug(slug: string): Promise<StrapiBlog | undefined> {
  try {
    const res = await strapi.get<StrapiListResponse<StrapiBlog>>("/blogs", {
      params: {
        filters: { slug: { $eq: slug } },
        populate: ["coverImage", "category"],
      },
    });

    return res.data.data?.[0];
  } catch (error) {
    console.error("Error fetching blog by slug from Strapi:", error);
    return undefined;
  }
}

export async function getRelatedBlogs(categoryId: number, blogId: number): Promise<StrapiBlog[]> {
  try {
    const res = await strapi.get<StrapiListResponse<StrapiBlog>>("/blogs", {
      params: {
        filters: {
          category: { id: { $eq: categoryId } },
          id: { $ne: blogId },
        },
        populate: ["coverImage", "category"],
        pagination: { limit: 3 },
      },
    });

    return res.data.data;
  } catch (error) {
    console.error("Error fetching related blogs from Strapi:", error);
    return [];
  }
}

export function imageURL(image: StrapiImage | null | undefined): string {
  if (!image) return "";

  const url = image.url;
  if (!url) return "";

  return url.startsWith("/") ? `${STRAPI_URL}${url}` : url;
}

export async function getVideo(): Promise<VideoData | null> {
  try {
    const res = await strapi.get("/videos", {
      params: {
        populate: ["videoFile"],
      },
    });
    const videos = res.data?.data;
    if (!videos || videos.length === 0) return null;

    const videoEntry = videos[0]; 
    const attrs = videoEntry.attributes ?? videoEntry;

    const title = attrs.title ?? "";
    const url = attrs.videoUrl ?? undefined;

    let upload;
    if (attrs.videoFile?.data?.attributes?.url) {
      const fileUrl = attrs.videoFile.data.attributes.url.startsWith("/")
        ? `${STRAPI_URL}${attrs.videoFile.data.attributes.url}`
        : attrs.videoFile.data.attributes.url;
      upload = { data: { attributes: { url: fileUrl, mime: attrs.videoFile.data.attributes.mime ?? "" } } };
    }

    return { id: videoEntry.id, title, url, ...(upload && { upload }) };
  } catch (err) {
    console.error("Error fetching video from Strapi:", err);
    return null;
  }
}