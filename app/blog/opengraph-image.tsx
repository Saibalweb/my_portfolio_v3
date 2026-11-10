import { ImageResponse } from "next/og";
import { OgCard, ogContentType, ogSize } from "@/lib/og";
import { getOgBackground } from "@/lib/og-image";
import { getPostListing } from "@/lib/posts";

export const alt = "Saibal Kole — Blog";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  const { featured } = getPostListing(1);
  const backgroundImage = await getOgBackground(featured[0]?.cover?.src);

  return new ImageResponse(
    <OgCard
      backgroundImage={backgroundImage}
      eyebrow="Writing"
      title="Notes from building things"
      subtitle="Practical write-ups on mobile and web engineering, interface decisions, and the details that make products hold up."
      meta="Blog · saibal.dev"
    />,
    ogSize,
  );
}
