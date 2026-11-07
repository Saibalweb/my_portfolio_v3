import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CoverArt } from "@/components/cover-art";
import { formatPostDate, type PostMeta } from "@/lib/posts";

export function FeaturedPostCard({ post }: { post: PostMeta }) {
  return (
    <Card className="group relative grid grid-cols-[1.42fr_1fr] overflow-hidden shadow-none transition-shadow hover:border-primary/30 hover:shadow-[0_8px_24px_rgb(var(--shadow-color)_/_0.04)] max-compact:grid-cols-1">
      <Link
        href={`/blog/${post.slug}`}
        aria-label={`Read ${post.title}`}
        className="absolute inset-0 z-10 rounded-2xl"
      />
      <div className="flex flex-col items-start p-[38px] max-tablet:p-7 max-mobile:p-[25px] max-compact:p-[25px_22px]">
        <div className="flex w-full flex-wrap items-center gap-2 text-[13px] tracking-[0.01em] text-muted-foreground">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          {post.readingTime && (
            <>
              <span aria-hidden="true">·</span>
              <span>{post.readingTime}</span>
            </>
          )}
          <Badge className="ml-auto px-2 py-[3px] text-xs">Featured</Badge>
        </div>
        <h3 className="mt-4 text-[26px] leading-[1.3] font-semibold tracking-[-0.6px] max-tablet:text-[24px] max-mobile:text-[22px] max-compact:mt-[17px] max-compact:text-[22px]">
          <Link
            href={`/blog/${post.slug}`}
            className="relative z-20 transition-colors group-hover:text-primary hover:text-primary"
          >
            {post.title}
          </Link>
        </h3>
        {post.description && (
          <p className="mt-[13px] text-[15px] leading-[1.8] text-muted-foreground">
            {post.description}
          </p>
        )}
        {post.tags.length > 0 && (
          <div className="mt-[21px] flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="px-2 py-[3px] text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
        <Link
          href={`/blog/${post.slug}`}
          className="relative z-20 mt-auto inline-flex items-center gap-1.5 pt-7 text-[15px] font-semibold text-primary [&_svg]:size-[15px] [&_svg]:transition-transform hover:[&_svg]:translate-x-0.5"
        >
          Read post <ArrowRight />
        </Link>
      </div>
      <div className="relative min-h-[280px] overflow-hidden bg-preview max-compact:min-h-[220px]">
        {post.cover ? (
          <Image
            src={post.cover.src}
            alt={post.cover.alt || post.title}
            fill
            sizes="(max-width: 700px) 100vw, (max-width: 1200px) 40vw, 480px"
            className="object-cover"
          />
        ) : (
          <CoverArt
            seed={post.slug}
            label={post.title}
            kicker={post.tags[0]}
            className="absolute inset-0"
          />
        )}
      </div>
    </Card>
  );
}
