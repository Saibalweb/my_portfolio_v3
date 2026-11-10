import { ImageResponse } from "next/og";
import { OgCard, ogContentType, ogSize } from "@/lib/og";
import { getOgBackground } from "@/lib/og-image";
import { getProjectListing } from "@/lib/projects";

export const alt = "Saibal Kole — Selected Work";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  const { featured } = getProjectListing(1);
  const backgroundImage = await getOgBackground(featured[0]?.cover?.src);

  return new ImageResponse(
    <OgCard
      backgroundImage={backgroundImage}
      eyebrow="Portfolio"
      title="Selected Work"
      subtitle="Case studies from products I have designed and built — the problem, the decisions, and what shipped."
      meta="Work · saibal.dev"
    />,
    ogSize,
  );
}
