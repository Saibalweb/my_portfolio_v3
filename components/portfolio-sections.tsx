import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/icon";
import {
  CollectionLabel,
  Container,
  Section,
  IconBox,
  textLinkClass,
} from "@/components/primitives";
import { experience, process, profile, services, stack } from "@/lib/portfolio";
import { getProjectListing } from "@/lib/projects";

const grid4 =
  "grid grid-cols-4 gap-5 max-tablet:gap-3.5 max-mobile:grid-cols-2 max-mobile:gap-5 max-compact:gap-3.5 max-xs:grid-cols-1";
const cardPad =
  "p-[26px_24px_22px] max-tablet:p-[24px_20px_20px] max-mobile:p-[24px_22px_20px] max-compact:p-[22px_20px_20px]";
const cardTitle = "text-[17px] leading-[1.4] max-mobile:text-[18px] max-compact:text-[16px]";
const cardDescription = "mt-[7px] text-sm leading-[1.8] max-compact:leading-[1.75] ";

export function FeaturedWorkSection() {
  const { featured } = getProjectListing(2);

  return (
    <Section id="work">
      <Container>
        <div className="mb-11 flex items-end justify-between gap-10 max-compact:mb-7 max-compact:block">
          <SectionHeading
            className="mb-0 max-compact:mb-0"
            eyebrow="Featured Projects"
            title="Selected Work"
            description="A selection of applications and products I've built, with intuitive design, solid architecture, and seamless cross-platform experiences."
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
        {featured.length > 0 && (
          <div>
            <CollectionLabel>Featured work</CollectionLabel>
            <div className="grid gap-8 max-compact:gap-6">
              {featured.map((project, index) => (
                <ProjectCard key={project.slug} project={project} index={index} />
              ))}
            </div>
          </div>
        )}
        <div className="mt-[42px] text-center max-compact:mt-7">
          <Button asChild variant="outline" className="text-sm">
            <Link href="/work">
              View All Works <ArrowRight />
            </Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}

export function ServicesSection() {
  return (
    <Section id="services" surface>
      <Container>
        <SectionHeading
          centered
          eyebrow="Capabilities & Value"
          title={
            <>
              What I Can Build <span className="text-cta-text">for You</span>
            </>
          }
          description="Helping businesses and founders build practical, reliable digital products with thoughtful engineering from the start."
        />
        <div className={grid4}>
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col bg-background shadow-none">
              <CardHeader className={cardPad}>
                <IconBox size="service" className="mb-[15px]">
                  <Icon name={service.icon} />
                </IconBox>
                <CardTitle className={cardTitle}>{service.title}</CardTitle>
                <CardDescription className={cardDescription}>{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto px-6 pt-0 pb-[26px] max-tablet:hidden max-tablet:px-5 max-tablet:pb-5 max-mobile:px-[22px] max-compact:px-5">
                <p className="mb-[7px] text-[13px] font-semibold">Key deliverables</p>
                <ul className="grid list-none gap-[5px] p-0">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-[7px] text-[13px] text-muted-foreground max-compact:items-baseline max-compact:gap-[5px]"
                    >
                      <span className="size-[3px] shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function ProcessSection() {
  return (
    <Section id="process">
      <Container>
        <SectionHeading
          centered
          eyebrow="Collaborative Workflow"
          title="From Idea to Launch"
          description="A clear, iterative process designed for useful feedback, predictable delivery, and complete visibility."
        />
        <div className={grid4}>
          {process.map((step, index) => (
            <Card key={step.title} className="flex flex-col shadow-none">
              <CardHeader className={cardPad}>
                <div className="mb-3.5 flex items-center justify-between">
                  <span className="text-[32px] leading-none font-semibold tracking-[-1px] text-[color-mix(in_srgb,var(--primary)_40%,var(--card))] max-compact:text-[28px]">
                    0{index + 1}
                  </span>
                  <Icon name={step.icon} className="size-[17px] stroke-[1.5] text-primary" />
                </div>
                <CardTitle className={cardTitle}>{step.title}</CardTitle>
                <CardDescription className={cardDescription}>{step.description}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto px-6 pt-0 max-tablet:hidden">
                <span className="flex items-center justify-between gap-2 text-[13px] font-medium text-primary max-compact:gap-[5px]">
                  {step.detail}
                  <ArrowRight className="size-[13px] shrink-0 max-compact:size-[11px]" />
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function ExperiencePoints({ points }: { points: readonly string[] }) {
  return (
    <ul className="grid list-none gap-2.5 p-0">
      {points.map((point) => (
        <li
          key={point}
          className="flex items-start gap-2 text-sm leading-[1.75] text-muted-foreground"
        >
          <Check className="mt-[3px] size-[13px] shrink-0 text-primary" />
          {point}
        </li>
      ))}
    </ul>
  );
}

export function ExperienceSection() {
  return (
    <Section id="experience" surface>
      <Container>
        <SectionHeading
          eyebrow="Track Record"
          title="Experience & Real-World Work"
          description="Hands-on experience across freelance product work, open-source tooling, and commercial mobile app engineering."
        />
        <div className="relative mx-auto max-w-[900px]">
          <span
            aria-hidden="true"
            className="absolute top-[26px] bottom-[26px] left-[18px] w-px bg-border"
          />
          <div className="grid gap-5 max-compact:gap-4">
            {experience.map((entry) => (
              <article key={entry.title} className="relative pl-[62px] max-compact:pl-[54px]">
                <IconBox
                  size="sm"
                  className="absolute top-[18px] left-0 z-10 rounded-full border border-border bg-card shadow-[0_0_0_4px_var(--surface)]"
                >
                  <Icon name={entry.icon} />
                </IconBox>
                <Card className="bg-background shadow-none transition-colors hover:border-primary/25">
                  <CardHeader className="p-[26px_26px_18px] max-compact:p-[22px_20px_16px]">
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                      <CardTitle className="text-[18px] leading-[1.4] max-compact:text-[17px]">
                        {entry.title}
                      </CardTitle>
                      <Badge
                        variant={entry.current ? "default" : "secondary"}
                        className="gap-2 px-2 py-[3px] text-xs whitespace-nowrap"
                      >
                        {entry.current ? (
                          <>
                            <span className="inline-block size-1.5 rounded-full bg-primary" />
                            {entry.period}
                          </>
                        ) : (
                          entry.period
                        )}
                      </Badge>
                    </div>
                    <p className="mt-[3px] text-[13px] font-medium text-primary">{entry.company}</p>
                  </CardHeader>
                  <CardContent className="px-[26px] pt-0 pb-[24px] max-compact:px-5 max-compact:pb-5">
                    {entry.roles ? (
                      <>
                        <p className="mb-4 text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                          {entry.progressionLabel}
                        </p>
                        <div className="grid gap-5">
                          {entry.roles.map((role, index) => (
                            <div
                              key={role.title}
                              className={index > 0 ? "border-t border-border pt-5" : undefined}
                            >
                              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                                <h4 className="text-[15px] leading-[1.5] font-semibold">
                                  {role.title}
                                </h4>
                                <span className="text-xs text-muted-foreground">{role.period}</span>
                              </div>
                              <div className="mt-3">
                                <ExperiencePoints points={role.points} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    ) : (
                      <ExperiencePoints points={entry.points ?? []} />
                    )}
                  </CardContent>
                </Card>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function StackSection() {
  return (
    <Section id="stack">
      <Container>
        <SectionHeading
          centered
          eyebrow="Technical Stack"
          title="Technologies I Work With"
          description="A practical set of modern technologies for fast development, reliable performance, and long-term maintainability."
        />
        <div className="grid grid-cols-3 gap-6 max-tablet:gap-3.5 max-compact:grid-cols-1 max-compact:gap-4">
          {stack.map((category) => (
            <Card key={category.title} className="shadow-none">
              <CardHeader className="p-[28px_26px_23px] max-tablet:p-[24px_22px_20px] max-compact:p-[24px_22px_20px]">
                <div className="flex items-center gap-3 max-tablet:flex-col max-tablet:items-start max-compact:flex-row max-compact:items-center">
                  <IconBox>
                    <Icon name={category.icon} />
                  </IconBox>
                  <div>
                    <CardTitle className="text-[17px] max-tablet:text-[16px] max-compact:text-[18px]">
                      {category.title}
                    </CardTitle>
                    <CardDescription className="mt-[3px] text-[13px]">
                      {category.subtitle}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="px-[26px] pt-0 pb-[28px] max-tablet:px-[22px] max-compact:px-[22px] max-compact:pb-6">
                <div className="flex flex-wrap gap-2 [&_[data-slot=badge]]:px-2 [&_[data-slot=badge]]:py-[5px] [&_[data-slot=badge]]:text-xs">
                  {category.items.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
