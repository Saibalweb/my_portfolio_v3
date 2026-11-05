import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content", "blog");

export type PostMedia = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  readingTime: string;
  featured: boolean;
  cover?: PostMedia;
};

export type Post = PostMeta & { content: string };

function estimateReadingTime(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

function parseMedia(value: unknown): PostMedia | undefined {
  if (typeof value === "string") {
    const src = value.trim();
    return src ? { src, alt: "" } : undefined;
  }
  if (!value || typeof value !== "object") return undefined;

  const media = value as Record<string, unknown>;
  const src = typeof media.src === "string" ? media.src.trim() : "";
  if (!src) return undefined;

  return {
    src,
    alt: typeof media.alt === "string" ? media.alt.trim() : "",
    width: Number.isFinite(Number(media.width)) ? Number(media.width) : undefined,
    height: Number.isFinite(Number(media.height)) ? Number(media.height) : undefined,
  };
}

function getSlugs() {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .map((file) => file.replace(/\.mdx?$/, ""));
}

function readPost(slug: string): Post {
  const filePath = [".mdx", ".md"]
    .map((ext) => path.join(postsDirectory, `${slug}${ext}`))
    .find((candidate) => fs.existsSync(candidate));

  if (!filePath) throw new Error(`Post not found: ${slug}`);

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title ?? slug,
    description: String(data.description ?? data.subtitle ?? ""),
    date: data.date ? String(data.date) : "",
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingTime: data.readingTime ? String(data.readingTime) : estimateReadingTime(content),
    featured: data.featured === true,
    cover: parseMedia(data.cover ?? data.image),
    content,
  };
}

export function getPostSlugs() {
  return getSlugs();
}

export function getAllPosts(): PostMeta[] {
  return getSlugs()
    .map((slug) => {
      const { content: _content, ...meta } = readPost(slug);
      return meta;
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getPostListing(limit = 2): { featured: PostMeta[]; rest: PostMeta[] } {
  const posts = getAllPosts();
  const flagged = posts.filter((post) => post.featured);
  const unflagged = posts.filter((post) => !post.featured);
  const featured = [...flagged, ...unflagged].slice(0, limit);
  const featuredSlugs = new Set(featured.map((post) => post.slug));

  return {
    featured,
    rest: posts.filter((post) => !featuredSlugs.has(post.slug)),
  };
}

export function getPostBySlug(slug: string): Post | null {
  try {
    return readPost(slug);
  } catch {
    return null;
  }
}

export function formatPostDate(date: string) {
  if (!date) return "";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parsed);
}
