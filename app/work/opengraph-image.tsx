import { ImageResponse } from "next/og";
import { OgCard, ogContentType, ogSize } from "@/lib/og";

export const alt = "Saibal Kole — Selected Work";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return new ImageResponse(
    <OgCard
      eyebrow="Portfolio"
      title="Selected Work"
      subtitle="Case studies from products I have designed and built — the problem, the decisions, and what shipped."
      meta="Work · saibal.dev"
    />,
    ogSize,
  );
}
