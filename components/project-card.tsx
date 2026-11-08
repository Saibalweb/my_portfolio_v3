import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { GitHubIcon } from "@/components/brand-icons";
import { ProjectPreview } from "@/components/project-preview";
import { profile } from "@/lib/portfolio";
import type { ProjectMeta } from "@/lib/projects";

export function ProjectCard({ project, index }: { project: ProjectMeta; index: number }) {
  const href = `/work/${project.slug}`;
  const secondaryHref = project.liveUrl ?? profile.github;
  const secondaryLabel = project.liveUrl
    ? project.liveNote
      ? "View private demo"
      : "View live site"
    : "GitHub Profile";

  return (
    <Card className="group relative grid grid-cols-[1.42fr_1fr] overflow-hidden shadow-none transition-shadow hover:border-primary/30 hover:shadow-[0_8px_24px_rgb(var(--shadow-color)_/_0.04)] max-mobile:grid-cols-[1.2fr_1fr] max-compact:grid-cols-1">
      <Link
        href={href}
        aria-label={`View ${project.name} case study`}
        className="absolute inset-0 z-10 rounded-2xl"
      />
      <div className="flex flex-col items-start p-[38px] max-tablet:p-7 max-mobile:p-[25px] max-compact:p-[25px_22px]">
        <div className="flex w-full flex-wrap items-center gap-[7px]">
          <Badge className="px-2 py-[3px] text-xs">{project.category}</Badge>
          <Badge
            variant="secondary"
            className="px-2 py-[3px] text-xs max-tablet:hidden max-compact:inline-flex"
          >
            {project.status}
          </Badge>
          <span className="ml-auto text-[13px] text-muted-foreground">0{index + 1}</span>
        </div>
        <h3 className="mt-4 text-[26px] leading-[1.3] font-semibold tracking-[-0.6px] max-tablet:text-[24px] max-mobile:text-[22px] max-compact:mt-[17px] max-compact:text-[22px]">
          <Link
            href={href}
            className="relative z-20 transition-colors group-hover:text-primary hover:text-primary"
          >
            {project.name} <span>— {project.title}</span>
          </Link>
        </h3>
        <p className="mt-[13px] text-[15px] leading-[1.8] text-muted-foreground">
          {project.description}
        </p>
        <ul className="my-[21px] grid list-none grid-cols-2 gap-x-3.5 gap-y-2.5 p-0 max-tablet:grid-cols-1 max-tablet:gap-2 max-compact:my-5 max-compact:grid-cols-2 max-compact:gap-2.5 max-tiny:grid-cols-1 max-compact:[&>li:nth-child(n+3)]:hidden">
          {project.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-[7px] text-[13px] leading-normal max-compact:gap-[5px]"
            >
              <CheckCircle2 className="size-[14px] shrink-0 stroke-[1.6] text-primary max-compact:size-3" />
              {feature}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <Badge key={tech} variant="secondary" className="px-2 py-[3px] text-xs">
              {tech}
            </Badge>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-6 pt-7 max-tablet:gap-[15px] max-compact:gap-6">
          <Button asChild variant="link" className="relative z-20 h-auto p-0 text-sm">
            <Link href={href}>
              View Case Study <ArrowRight />
            </Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            className="relative z-20 h-auto p-0 text-sm text-muted-foreground hover:bg-transparent max-compact:hidden"
          >
            <a href={secondaryHref} target="_blank" rel="noreferrer">
              {project.liveUrl ? null : <GitHubIcon />}
              {secondaryLabel} <ArrowUpRight className="size-3!" />
            </a>
          </Button>
        </div>
      </div>
      <ProjectPreview project={project} />
    </Card>
  );
}
