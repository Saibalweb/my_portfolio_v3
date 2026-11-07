import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CoverArt } from "@/components/cover-art";
import { formatPostDate, type PostMeta } from "@/lib/posts";

export function CompactPostCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[border-color,box-shadow] hover:border-primary/35 hover:shadow-[0_10px_28px_-18px_rgb(var(--shadow-color)_/_0.35)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-preview">
        {post.cover ? (
          <Image
            src={post.cover.src}
            alt={post.cover.alt || post.title}
            fill
            sizes="(max-width: 700px) 45vw, 300px"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <CoverArt
            seed={post.slug}
            label={post.title}
            kicker={post.tags[0]}
            className="absolute inset-0 transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4 compact:p-5">
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] tracking-[0.01em] text-muted-foreground compact:text-xs">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          {post.readingTime && (
            <>
              <span aria-hidden="true" className="max-compact:hidden">
                ·
              </span>
              <span className="max-compact:hidden">{post.readingTime}</span>
            </>
          )}
        </div>
        <h3 className="line-clamp-2 text-[15px] leading-[1.4] font-semibold tracking-[-0.02em] transition-colors group-hover:text-primary compact:text-[17px]">
          {post.title}
        </h3>
        <span className="mt-auto inline-flex items-center gap-1 pt-1 text-[12px] font-semibold text-primary [&_svg]:size-3.5 [&_svg]:transition-transform group-hover:[&_svg]:translate-x-0.5 group-hover:[&_svg]:-translate-y-0.5">
          Read <ArrowUpRight />
        </span>
      </div>
    </Link>
  );
}
