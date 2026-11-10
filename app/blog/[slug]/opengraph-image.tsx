import { ImageResponse } from "next/og";
import { OgCard, ogContentType, ogSize } from "@/lib/og";
import { getOgBackground } from "@/lib/og-image";
import { formatPostDate, getPostBySlug } from "@/lib/posts";

export const alt = "Saibal Kole — Blog post";
export const size = ogSize;
export const contentType = ogContentType;

type Props = { params: Promise<{ slug: string }> };

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const backgroundImage = await getOgBackground(post?.cover?.src);
  const published = post?.date ? formatPostDate(post.date) : "";

  return new ImageResponse(
    <OgCard
      backgroundImage={backgroundImage}
      eyebrow="Writing"
      title={post?.title ?? "Notes from building things"}
      subtitle={post?.description || undefined}
      meta={published ? `${published} · saibal.dev` : "Blog · saibal.dev"}
    />,
    ogSize,
  );
}
