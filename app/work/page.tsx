import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { ProjectCta } from "@/components/project-cta";
import { Container, textLinkClass } from "@/components/primitives";
import { getAllProjects } from "@/lib/projects";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Work — Saibal Kole",
  description:
    "Case studies from React Native mobile apps, web platforms, and backend systems built for founders and growing businesses.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work — Saibal Kole",
    description:
      "Case studies from React Native mobile apps, web platforms, and backend systems built for founders and growing businesses.",
    type: "website",
    url: "/work",
  },
};

export default function WorkPage() {
  const projects = getAllProjects();

  return (
    <main id="main-content">
      <section className="w-full pt-[76px] pb-[100px] max-mobile:pt-[60px] max-mobile:pb-[76px] max-compact:pt-[54px] max-compact:pb-[60px]">
        <Container>
          <div className="mb-11 flex items-end justify-between gap-10 max-compact:mb-7 max-compact:block">
            <SectionHeading
              className="mb-0 max-compact:mb-0"
              eyebrow="Portfolio"
              title="Selected Work"
              description="Case studies from products I have designed and built — the problem, the decisions, and what shipped."
            />
            <a
              className={textLinkClass + " mb-1.5 whitespace-nowrap max-compact:mt-[18px]"}
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              Explore my GitHub <ArrowUpRight />
            </a>
          </div>
          <div className="grid gap-8 max-compact:gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
          <ProjectCta
            className="mt-14"
            title="Want results like these?"
            description="Share your scope and timeline. I will tell you what is realistic, what to build first, and how we would work together."
          />
        </Container>
      </section>
    </main>
  );
}
