import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CoverArt } from "@/components/cover-art";
import type { ProjectMeta } from "@/lib/projects";

export function CompactProjectCard({ project }: { project: ProjectMeta }) {
  const category = project.category.split("·")[0]?.trim() || project.category;

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[border-color,box-shadow] hover:border-primary/35 hover:shadow-[0_10px_28px_-18px_rgb(var(--shadow-color)_/_0.35)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-preview">
        {project.cover ? (
          <Image
            src={project.cover.src}
            alt={project.cover.alt || `${project.name} project cover`}
            fill
            sizes="(max-width: 700px) 45vw, (max-width: 1200px) 45vw, 360px"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <CoverArt
            seed={project.slug}
            label={project.name}
            kicker={category}
            className="absolute inset-0 transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
        {category && (
          <span className="absolute top-3 left-3 rounded-full bg-card/90 px-2 py-1 font-heading text-[10px] font-semibold tracking-[0.02em] text-foreground backdrop-blur-sm">
            {category}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4 compact:p-5">
        <h3 className="line-clamp-1 text-[15px] leading-[1.4] font-semibold tracking-[-0.02em] transition-colors group-hover:text-primary compact:text-[17px]">
          {project.name}
        </h3>
        <p className="line-clamp-2 text-[11px] leading-[1.55] text-muted-foreground compact:text-[13px]">
          {project.title}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2 text-[11px] text-muted-foreground compact:text-xs">
          <span className="truncate">{project.year || project.stack[0]}</span>
          <ArrowUpRight className="size-3.5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}
