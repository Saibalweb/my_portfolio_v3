import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Play,
  Plus,
  Search,
  Stethoscope,
  Users,
  Wifi,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { IconBox } from "@/components/primitives";
import type { ProjectMeta } from "@/lib/projects";

const posterClass = ["bg-secondary", "bg-accent", "bg-preview"];

export function ProjectPreview({ project }: { project: ProjectMeta }) {
  if (project.cover) {
    return (
      <div className="relative min-h-[280px] overflow-hidden bg-preview">
        <Image
          src={project.cover.src}
          alt={project.cover.alt || project.name + " project preview"}
          fill
          sizes="(max-width: 700px) 100vw, (max-width: 1200px) 40vw, 480px"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className="flex min-w-0 flex-col items-center justify-center bg-preview px-8 pt-10 pb-[23px] max-tablet:px-6 max-compact:p-[32px_30px_22px]"
      aria-label={project.name + " illustrative interface preview"}
    >
      <div className="w-full max-w-[315px] overflow-hidden rounded-xl border border-[color-mix(in_srgb,var(--border)_75%,transparent)] bg-card shadow-[0_12px_22px_-9px_rgb(var(--shadow-color)_/_0.13)] max-compact:max-w-[300px]">
        <div className="flex h-[29px] items-center gap-2.5 border-b border-border px-3 text-[8px] text-muted-foreground">
          <span className="flex gap-[3px]">
            <i className="size-1 rounded-full bg-border" />
            <i className="size-1 rounded-full bg-border" />
            <i className="size-1 rounded-full bg-border" />
          </span>
          <span>{project.name.toLowerCase()}.app</span>
          <ArrowUpRight className="ml-auto size-3" />
        </div>
        {project.slug === "docrx" ? (
          <div className="p-[19px] text-[10px]">
            <div className="flex items-center gap-2">
              <IconBox size="mock">
                <Stethoscope />
              </IconBox>
              <div>
                <strong className="block text-[11px] tracking-[-0.2px]">DocRx Clinic</strong>
                <span className="block text-[8px] text-muted-foreground">
                  Your practice, connected.
                </span>
              </div>
              <Wifi className="ml-auto size-4 text-primary" />
            </div>
            <div className="my-4 h-px bg-border" />
            <div className="flex items-center justify-between">
              <span className="text-[8px] tracking-[0.06em] text-muted-foreground">
                PATIENT RECORD
              </span>
              <Badge variant="secondary" className="px-[5px] py-0 text-[8px] leading-none">
                Today
              </Badge>
            </div>
            <div className="my-3 flex items-center gap-[9px]">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-[9px] font-bold text-primary">
                AM
              </span>
              <div>
                <strong className="block text-[10px]">Alex Morgan</strong>
                <span className="mt-[2px] block text-[8px] text-muted-foreground">
                  Patient #2041 · Consultation
                </span>
              </div>
            </div>
            <div className="rounded-lg border border-border p-3">
              <div className="flex items-center justify-between">
                <strong className="text-[9px] font-medium">Prescription</strong>
                <span className="text-lg text-primary">℞</span>
              </div>
              <div className="mt-2 h-1 w-4/5 rounded-sm bg-secondary" />
              <div className="mt-[5px] h-1 w-[58%] rounded-sm bg-secondary" />
              <div className="mt-3 flex items-center gap-1 text-[8px] text-primary">
                <Check className="size-3" />
                Digital record saved
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-[8px] text-primary">
              <span>All records in one place</span>
              <ArrowUpRight className="size-4" />
            </div>
          </div>
        ) : project.slug === "friendly" ? (
          <div className="p-[19px] text-[10px]">
            <div className="flex items-center gap-2">
              <IconBox size="mock">
                <Users />
              </IconBox>
              <div>
                <strong className="block text-[11px] tracking-[-0.2px]">Community Feed</strong>
                <span className="block text-[8px] text-muted-foreground">
                  Your people. Your space.
                </span>
              </div>
              <Badge className="ml-auto px-1.5 py-px text-[8px] leading-none">Live</Badge>
            </div>
            <div className="mt-3.5 flex items-center gap-[7px] rounded-md bg-muted px-2.5 py-2 text-[9px] text-muted-foreground">
              <Search className="size-3.5" />
              What&apos;s happening?
            </div>
            {[
              {
                initials: "AR",
                name: "Alex Rivera",
                time: "2m",
                text: "Just shipped our new design system. Small details, big difference.",
                likes: "24",
              },
              {
                initials: "SC",
                name: "Sarah Chen",
                time: "14m",
                text: "A little progress, every single day. Building something good.",
                likes: "18",
              },
            ].map((post) => (
              <div
                className="border-b border-border py-3.5 last:border-0 last:pb-0"
                key={post.name}
              >
                <div className="flex gap-2.5">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-[9px] font-bold text-primary">
                    {post.initials}
                  </span>
                  <div className="grow">
                    <div className="flex justify-between">
                      <strong className="text-[9px]">{post.name}</strong>
                      <span className="text-[8px] tracking-[0.06em] text-muted-foreground">
                        {post.time}
                      </span>
                    </div>
                    <p className="mt-1 text-[9px] leading-[1.6] text-muted-foreground">
                      {post.text}
                    </p>
                    <div className="mt-2 flex items-center gap-[13px] text-[8px] text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Heart className="size-2.5" />
                        {post.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="size-2.5" />
                        Reply
                      </span>
                      <MoreHorizontal className="ml-auto size-2.5" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-[19px] text-[10px]">
            <div className="flex items-center gap-2">
              <div>
                <strong className="block text-[17px] font-semibold tracking-[-0.7px]">
                  nadplay<span className="text-primary">+</span>
                </strong>
                <span className="block text-[8px] text-muted-foreground">
                  Your next great watch.
                </span>
              </div>
              <Search className="ml-auto size-4" />
            </div>
            <div className="relative mt-[15px] h-[130px] overflow-hidden rounded-lg bg-portrait p-3 text-portrait-foreground">
              <div className="absolute top-2 right-[-40px] h-20 w-[200px] rotate-[-30deg] rounded-full border border-[color-mix(in_srgb,var(--portrait-foreground)_20%,transparent)]" />
              <div className="absolute top-[-40px] right-[-30px] size-[150px] rotate-[-30deg] rounded-full border border-[color-mix(in_srgb,var(--portrait-foreground)_20%,transparent)]" />
              <span className="relative text-[6px] tracking-[0.2em]">EXPLORE SOMETHING NEW</span>
              <div className="absolute right-[13px] bottom-[14px] left-[13px] flex items-end justify-between">
                <span className="text-[19px] leading-[1.1] font-bold tracking-[-0.5px]">
                  BEYOND
                  <br />
                  THE HORIZON
                </span>
                <span className="flex size-[26px] items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Play className="size-4" fill="currentColor" />
                </span>
              </div>
            </div>
            <div className="mt-3 mb-[7px] flex items-center justify-between text-[9px]">
              <strong>Your watchlist</strong>
              <Plus className="size-3" />
            </div>
            <div className="grid grid-cols-3 gap-[7px]">
              {["Discovery", "Adventure", "Drama"].map((title, i) => (
                <div key={title}>
                  <div
                    className={`relative h-[51px] overflow-hidden rounded-[4px] text-muted-foreground ${posterClass[i]} after:absolute after:-top-2.5 after:-right-2.5 after:h-[70px] after:w-[45px] after:rotate-[35deg] after:rounded-full after:border after:border-current after:opacity-[0.18] after:content-['']`}
                  >
                    <span className="absolute bottom-[3px] left-1.5 text-base opacity-30">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <span className="mt-[3px] block text-[7px] text-muted-foreground">{title}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <span className="mt-[18px] text-[8px] tracking-[0.2em] text-muted-foreground opacity-70">
        INTERFACE PREVIEW
      </span>
    </div>
  );
}
