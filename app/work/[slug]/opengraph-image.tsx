import { ImageResponse } from "next/og";
import { OgCard, ogContentType, ogSize } from "@/lib/og";
import { getOgBackground } from "@/lib/og-image";
import { getProjectBySlug } from "@/lib/projects";

export const alt = "Saibal Kole — Project case study";
export const size = ogSize;
export const contentType = ogContentType;

type Props = { params: Promise<{ slug: string }> };

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const backgroundImage = await getOgBackground(project?.cover?.src);

  return new ImageResponse(
    <OgCard
      backgroundImage={backgroundImage}
      eyebrow={project?.category || "Selected work"}
      title={project?.name ?? "Selected Work"}
      subtitle={project?.title || undefined}
      meta={project?.stack.length ? project.stack.slice(0, 3).join(" · ") : "Work · saibal.dev"}
    />,
    ogSize,
  );
}
