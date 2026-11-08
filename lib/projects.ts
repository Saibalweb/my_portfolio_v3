import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const projectsDirectory = path.join(process.cwd(), "content", "work");

export type ProjectMedia = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
};

export type ProjectVideo = {
  src: string;
  poster?: string;
  title?: string;
};

export type ProjectMeta = {
  slug: string;
  name: string;
  title: string;
  category: string;
  status: string;
  description: string;
  role: string;
  timeline: string;
  year: string;
  featured: boolean;
  order: number;
  stack: string[];
  features: string[];
  liveUrl?: string;
  liveNote?: string;
  repoUrl?: string;
  cover?: ProjectMedia;
  video?: ProjectVideo;
  gallery: ProjectMedia[];
};

export type Project = ProjectMeta & { content: string };

function asString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function asStringArray(value: unknown) {
  return Array.isArray(value) ? value.map(asString).filter(Boolean) : [];
}

function parseMedia(value: unknown): ProjectMedia | undefined {
  if (!value || typeof value !== "object") return undefined;
  const media = value as Record<string, unknown>;
  const src = asString(media.src);
  if (!src) return undefined;
  return {
    src,
    alt: asString(media.alt),
    width: Number.isFinite(Number(media.width)) ? Number(media.width) : undefined,
    height: Number.isFinite(Number(media.height)) ? Number(media.height) : undefined,
    caption: asString(media.caption) || undefined,
  };
}

function parseGallery(value: unknown): ProjectMedia[] {
  if (!Array.isArray(value)) return [];
  return value.map(parseMedia).filter((item): item is ProjectMedia => Boolean(item));
}

function parseVideo(value: unknown): ProjectVideo | undefined {
  if (!value || typeof value !== "object") return undefined;
  const video = value as Record<string, unknown>;
  const src = asString(video.src);
  if (!src) return undefined;
  return {
    src,
    poster: asString(video.poster) || undefined,
    title: asString(video.title) || undefined,
  };
}

function getSlugs() {
  if (!fs.existsSync(projectsDirectory)) return [];
  return fs
    .readdirSync(projectsDirectory)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .map((file) => file.replace(/\.mdx?$/, ""));
}

function readProject(slug: string): Project {
  const filePath = [".mdx", ".md"]
    .map((ext) => path.join(projectsDirectory, `${slug}${ext}`))
    .find((candidate) => fs.existsSync(candidate));

  if (!filePath) throw new Error(`Project not found: ${slug}`);

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    name: asString(data.name) || slug,
    title: asString(data.title),
    category: asString(data.category),
    status: asString(data.status),
    description: asString(data.description),
    role: asString(data.role),
    timeline: asString(data.timeline),
    year: data.year != null ? String(data.year) : "",
    featured: data.featured === true,
    order: Number.isFinite(Number(data.order)) ? Number(data.order) : 0,
    stack: asStringArray(data.stack),
    features: asStringArray(data.features),
    liveUrl: asString(data.liveUrl) || undefined,
    liveNote: asString(data.liveNote) || undefined,
    repoUrl: asString(data.repoUrl) || undefined,
    cover: parseMedia(data.cover),
    video: parseVideo(data.video),
    gallery: parseGallery(data.gallery),
    content,
  };
}

export function getProjectSlugs() {
  return getSlugs();
}

export function getAllProjects(): ProjectMeta[] {
  return getSlugs()
    .map((slug) => {
      const { content: _content, ...meta } = readProject(slug);
      return meta;
    })
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}

export function getFeaturedProjects(limit = 3): ProjectMeta[] {
  return getAllProjects()
    .filter((project) => project.featured)
    .slice(0, limit);
}

export function getProjectListing(limit = 2): { featured: ProjectMeta[]; rest: ProjectMeta[] } {
  const projects = getAllProjects();
  const flagged = projects.filter((project) => project.featured);
  const unflagged = projects.filter((project) => !project.featured);
  const featured = [...flagged, ...unflagged].slice(0, limit);
  const featuredSlugs = new Set(featured.map((project) => project.slug));

  return {
    featured,
    rest: projects.filter((project) => !featuredSlugs.has(project.slug)),
  };
}

export function getProjectBySlug(slug: string): Project | null {
  try {
    return readProject(slug);
  } catch {
    return null;
  }
}

export function getAdjacentProjects(slug: string) {
  const projects = getAllProjects();
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: null, next: null };
  const total = projects.length;
  return {
    previous: total > 1 ? projects[(index - 1 + total) % total] : null,
    next: total > 1 ? projects[(index + 1) % total] : null,
  };
}
