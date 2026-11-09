import { ImageResponse } from "next/og";
import { OgCard, ogContentType, ogSize } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = site.title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return new ImageResponse(
    <OgCard
      eyebrow="Freelance · India"
      title="Saibal Kole"
      subtitle="Mobile and full-stack developer building React Native apps, Next.js platforms, and reliable backend systems."
    />,
    ogSize,
  );
}
