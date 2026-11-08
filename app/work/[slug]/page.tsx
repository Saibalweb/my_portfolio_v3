import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote, type MDXRemoteProps } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { rehypeTableWrapper } from "@/lib/rehype-table-wrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container, textLinkClass } from "@/components/primitives";
import { ProjectPreview } from "@/components/project-preview";
import { ProjectCta } from "@/components/project-cta";
import { CaseStudyVideo, caseStudyMdxComponents } from "@/components/case-study-mdx";
import { GitHubIcon } from "@/components/brand-icons";
import {
  getAdjacentProjects,
  getProjectBySlug,
  getProjectSlugs,
  type ProjectMedia,
} from "@/lib/projects";
import styles from "@/components/post-body.module.css";

export const dynamicParams = false;

const siteUrl = "https://www.saibal.dev";

const mdxOptions: NonNullable<MDXRemoteProps["options"]> = {
  mdxOptions: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeTableWrapper,
      rehypeSlug,
      [
        rehypeAutolinkHeadings,
        {
          behavior: "append",
          properties: {
            className: ["heading-anchor"],
            ariaHidden: true,
            tabIndex: -1,
          },
          content: { type: "text", value: "#" },
        },
      ],
      [
        rehypePrettyCode,
        {
          theme: { light: "github-light", dark: "github-dark" },
          keepBackground: false,
        },
      ],
    ],
  },
};

function splitAfterOverview(content: string) {
  const match = content.match(/^##\s+Overview[^\n]*\n(?:(?!^##\s)[\s\S])*/m);
  if (!match || match.index === undefined) {
    return { before: "", after: content };
  }
  const end = match.index + match[0].length;
  return { before: content.slice(0, end), after: content.slice(end) };
}

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const title = `${project.name} — ${project.title} — Saibal Kole`;
  const images = project.cover ? [{ url: project.cover.src, alt: project.cover.alt }] : undefined;

  return {
    title,
    description: project.description,
    keywords: project.stack,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title,
      description: project.description,
      type: "article",
      url: `/work/${project.slug}`,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.description,
      images: project.cover ? [project.cover.src] : undefined,
    },
  };
}

function GalleryItem({ item }: { item: ProjectMedia }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-card">
      {item.width && item.height ? (
        <Image
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          sizes="(max-width: 700px) 100vw, 50vw"
          className="h-auto w-full"
        />
      ) : (
        <div className="relative aspect-[4/3]">
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="(max-width: 700px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      )}
      {item.caption ? (
        <figcaption className="px-4 py-3 text-[13px] text-muted-foreground">
          {item.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { before: overviewContent, after: restContent } = project.video
    ? splitAfterOverview(project.content)
    : { before: project.content, after: "" };

  const { previous, next } = getAdjacentProjects(slug);
  const facts = [
    project.role ? { label: "Role", value: project.role } : null,
    project.timeline ? { label: "Timeline", value: project.timeline } : null,
    project.year ? { label: "Year", value: project.year } : null,
  ].filter((fact): fact is { label: string; value: string } => fact !== null);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.name} — ${project.title}`,
    description: project.description,
    url: `${siteUrl}/work/${project.slug}`,
    ...(project.cover
      ? {
          image: /^https?:\/\//.test(project.cover.src)
            ? project.cover.src
            : `${siteUrl}${project.cover.src}`,
        }
      : {}),
    ...(project.year ? { dateCreated: project.year } : {}),
    ...(project.stack.length > 0 ? { keywords: project.stack.join(", ") } : {}),
    author: { "@type": "Person", name: "Saibal Kole", url: siteUrl },
  };

  return (
    <main id="main-content">
      <article className="w-full pt-[54px] pb-[100px] max-mobile:pt-10 max-mobile:pb-[76px] max-compact:pt-8 max-compact:pb-[60px]">
        <Container>
          <Link href="/work" className={textLinkClass + " text-[13px] text-muted-foreground"}>
            <ArrowLeft className="size-[15px]!" /> All work
          </Link>

          <header className="mt-8 max-w-[880px]">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{project.category}</Badge>
              <Badge variant="secondary">{project.status}</Badge>
            </div>
            <h1 className="mt-5 text-[clamp(36px,5vw,56px)] leading-[1.05] font-bold tracking-[-0.045em] max-compact:text-[34px]">
              {project.name}
              <span className="mt-3 block text-[clamp(20px,2.4vw,28px)] leading-[1.25] font-semibold tracking-[-0.02em] text-muted-foreground">
                {project.title}
              </span>
            </h1>
            <p className="mt-5 max-w-[720px] text-[17px] leading-[1.8] text-muted-foreground max-compact:text-[15px]">
              {project.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild variant="cta" size="lg">
                <Link href="/#contact">
                  Discuss a similar project <ArrowRight />
                </Link>
              </Button>
              {project.liveUrl ? (
                <Button asChild variant="outline" size="lg">
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    {project.liveNote ? "View private demo" : "View live project"} <ArrowUpRight />
                  </a>
                </Button>
              ) : null}
              {project.repoUrl ? (
                <Button asChild variant="ghost" size="lg">
                  <a href={project.repoUrl} target="_blank" rel="noreferrer">
                    <GitHubIcon /> Source code <ArrowUpRight className="size-3!" />
                  </a>
                </Button>
              ) : null}
            </div>
          </header>

          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-preview">
            {project.cover ? (
              project.cover.width && project.cover.height ? (
                <Image
                  src={project.cover.src}
                  alt={project.cover.alt}
                  width={project.cover.width}
                  height={project.cover.height}
                  priority
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  className="h-auto w-full"
                />
              ) : (
                <div className="relative aspect-[16/9]">
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    fill
                    priority
                    sizes="(max-width: 1200px) 100vw, 1200px"
                    className="object-cover"
                  />
                </div>
              )
            ) : (
              <ProjectPreview project={project} />
            )}
          </div>

          <div className="mt-12 grid grid-cols-[minmax(0,1fr)_280px] gap-16 max-mobile:grid-cols-1 max-mobile:gap-10">
            <div className={styles.postBody}>
              {overviewContent ? (
                <MDXRemote
                  source={overviewContent}
                  components={caseStudyMdxComponents}
                  options={mdxOptions}
                />
              ) : null}

              {project.video ? (
                <section>
                  <h2>Product demo</h2>
                  <CaseStudyVideo {...project.video} />
                </section>
              ) : null}

              {restContent ? (
                <MDXRemote
                  source={restContent}
                  components={caseStudyMdxComponents}
                  options={mdxOptions}
                />
              ) : null}
            </div>

            <aside className="sticky top-[100px] self-start max-mobile:static max-mobile:border-t max-mobile:border-border max-mobile:pt-8">
              {facts.length > 0 ? (
                <>
                  <h2 className="font-heading text-[11px] font-semibold tracking-[0.15em] text-primary uppercase">
                    At a glance
                  </h2>
                  <dl className="mt-4 grid gap-3">
                    {facts.map((fact) => (
                      <div key={fact.label} className="grid gap-0.5">
                        <dt className="text-[12px] text-muted-foreground">{fact.label}</dt>
                        <dd className="text-sm font-medium">{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                </>
              ) : null}
              {project.stack.length > 0 ? (
                <>
                  <h2 className="mt-7 font-heading text-[11px] font-semibold tracking-[0.15em] text-primary uppercase">
                    Stack
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <Badge key={tech} variant="secondary" className="px-2 py-[3px] text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </>
              ) : null}
              {project.liveUrl || project.repoUrl ? (
                <div className="mt-7 flex flex-col gap-2 border-t border-border pt-5 text-sm">
                  {project.liveUrl ? (
                    <div className="grid gap-0.5">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary [&_svg]:size-3.5"
                      >
                        Live project <ArrowUpRight />
                      </a>
                      {project.liveNote ? (
                        <span className="text-xs leading-relaxed text-muted-foreground/80">
                          {project.liveNote}
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary [&_svg]:size-3.5"
                    >
                      Source code <ArrowUpRight />
                    </a>
                  ) : null}
                </div>
              ) : null}
              <div className="mt-7 border-t border-border pt-5">
                <Link href="/work" className={textLinkClass}>
                  All projects <ArrowRight />
                </Link>
              </div>
            </aside>
          </div>

          {project.gallery.length > 0 ? (
            <section className="mt-16">
              <h2 className="text-[26px] leading-[1.25] font-semibold tracking-[-0.03em]">
                Project gallery
              </h2>
              <div className="mt-6 grid grid-cols-2 gap-5 max-compact:grid-cols-1">
                {project.gallery.map((item, index) => (
                  <GalleryItem key={`${item.src}-${index}`} item={item} />
                ))}
              </div>
            </section>
          ) : null}

          {previous || next ? (
            <nav
              className="mt-16 grid grid-cols-2 gap-5 border-t border-border pt-8 max-compact:grid-cols-1"
              aria-label="More projects"
            >
              {previous ? (
                <Link
                  href={`/work/${previous.slug}`}
                  className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40 max-compact:p-5"
                >
                  <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase [&_svg]:size-3.5">
                    <ArrowLeft /> Previous project
                  </span>
                  <span className="mt-2 block text-lg font-semibold group-hover:text-primary">
                    {previous.name}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">{previous.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link
                  href={`/work/${next.slug}`}
                  className="group rounded-xl border border-border bg-card p-6 text-right transition-colors hover:border-primary/40 max-compact:p-5 max-compact:text-left"
                >
                  <span className="flex items-center justify-end gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase max-compact:justify-start [&_svg]:size-3.5">
                    Next project <ArrowRight />
                  </span>
                  <span className="mt-2 block text-lg font-semibold group-hover:text-primary">
                    {next.name}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">{next.title}</span>
                </Link>
              ) : (
                <span />
              )}
            </nav>
          ) : null}

          <ProjectCta className="mt-16" />
        </Container>
      </article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </main>
  );
}
