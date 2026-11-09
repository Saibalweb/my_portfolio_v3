import { ImageResponse } from "next/og";
import { OgCard, ogContentType, ogSize } from "@/lib/og";

export const alt = "Saibal Kole — Blog";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return new ImageResponse(
    <OgCard
      eyebrow="Writing"
      title="Notes from building things"
      subtitle="Practical write-ups on mobile and web engineering, interface decisions, and the details that make products hold up."
      meta="Blog · saibal.dev"
    />,
    ogSize,
  );
}
