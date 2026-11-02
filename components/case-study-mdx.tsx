import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function CaseStudyFigure({
  src,
  alt,
  width,
  height,
  caption,
  priority = false,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
  priority?: boolean;
}) {
  return (
    <figure>
      {width && height ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes="(max-width: 960px) 100vw, 760px"
          className="h-auto w-full rounded-xl border border-border"
        />
      ) : (
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 960px) 100vw, 760px"
            className="object-cover"
          />
        </div>
      )}
      {caption ? (
        <figcaption className="mt-3 text-center text-[13px] text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function CaseStudyVideo({
  src,
  poster,
  title,
  caption,
  className,
}: {
  src: string;
  poster?: string;
  title?: string;
  caption?: string;
  className?: string;
}) {
  return (
    <figure className={cn(className)}>
      <video
        controls
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={title ?? "Project demo video"}
        className="w-full rounded-xl border border-border bg-black"
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {caption ? (
        <figcaption className="mt-3 text-center text-[13px] text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function Callout({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="rounded-xl border border-l-[3px] border-border border-l-primary bg-surface p-5">
      {title ? <p className="mb-2 text-sm font-semibold">{title}</p> : null}
      <div className="text-[15px] leading-[1.8] text-muted-foreground [&>*+*]:mt-3">{children}</div>
    </aside>
  );
}

export function MetricGrid({
  items,
}: {
  items: { value: string; label: string; note?: string }[];
}) {
  if (!items?.length) return null;
  return (
    <div className="grid grid-cols-2 gap-4 max-compact:grid-cols-1">
      {items.map((item) => (
        <div key={item.label} className="rounded-xl border border-border bg-card p-5">
          <p className="text-[28px] leading-none font-semibold tracking-[-0.03em] text-primary">
            {item.value}
          </p>
          <p className="mt-2 text-sm font-medium">{item.label}</p>
          {item.note ? (
            <p className="mt-1 text-[13px] leading-[1.7] text-muted-foreground">{item.note}</p>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export const caseStudyMdxComponents = {
  CaseStudyFigure,
  CaseStudyVideo,
  Callout,
  MetricGrid,
};
