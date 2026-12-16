import { getPublicUrl } from "../ui";
import type { WorkView } from "./work-views";

/**
 * schema.org VideoObject data for the case studies' videos, so search engines can list
 * them. Google needs a thumbnail and a date for a video: one without a
 * `poster`, or in a case study without a `date`, is left out.
 */
export function getWorkVideoSchemas(
  works: WorkView[],
  site: URL | undefined,
): WorkVideoSchema[] {
  return works.flatMap((work) =>
    work.media.flatMap((item) => {
      if (item.type === "image" || !item.poster || !work.dateTime) return [];
      return {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: item.type === "embed" ? item.title : work.title,
        description: item.caption ?? work.summary,
        thumbnailUrl: new URL(getPublicUrl(item.poster), site).href,
        uploadDate: work.dateTime,
        contentUrl:
          item.type === "video"
            ? new URL(getPublicUrl(item.src), site).href
            : undefined,
        embedUrl: item.type === "embed" ? item.url : undefined,
      };
    }),
  );
}

export type WorkVideoSchema = {
  "@context": "https://schema.org";
  "@type": "VideoObject";
  name: string;
  description: string;
  thumbnailUrl: string;
  uploadDate: string;
  contentUrl?: string;
  embedUrl?: string;
};
