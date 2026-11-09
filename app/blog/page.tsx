import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { CompactPostCard } from "@/components/compact-post-card";
import { FeaturedPostCard } from "@/components/featured-post-card";
import { CollectionLabel, Container } from "@/components/primitives";
import { getPostListing } from "@/lib/posts";
import { baseOpenGraph } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog — Saibal Kole",
  description:
    "Notes on mobile and full-stack development, interface design, and building reliable products.",
  alternates: { canonical: "/blog" },
  openGraph: {
    ...baseOpenGraph,
    title: "Blog — Saibal Kole",
    description:
      "Notes on mobile and full-stack development, interface design, and building reliable products.",
    type: "website",
    url: "/blog",
  },
};

export default function BlogPage() {
  const { featured, rest } = getPostListing(2);

  return (
    <main id="main-content">
      <section className="w-full pt-[76px] pb-[100px] max-mobile:pt-[76px] max-mobile:pb-[76px] max-compact:pt-[54px] max-compact:pb-[60px]">
        <Container>
          <SectionHeading
            className="mx-auto max-w-[860px]"
            eyebrow="Writing"
            title="Notes from building things"
            description="Practical write-ups on mobile and web engineering, interface decisions, and the details that make products hold up."
          />
          {featured.length > 0 || rest.length > 0 ? (
            <div className="mx-auto max-w-[860px]">
              {featured.length > 0 && (
                <div>
                  <CollectionLabel>Featured writing</CollectionLabel>
                  <div className="grid gap-6 max-compact:gap-5">
                    {featured.map((post) => (
                      <FeaturedPostCard key={post.slug} post={post} />
                    ))}
                  </div>
                </div>
              )}
              {rest.length > 0 && (
                <div className={featured.length > 0 ? "mt-14 max-compact:mt-10" : undefined}>
                  <CollectionLabel>
                    {featured.length > 0 ? "More writing" : "All writing"}
                  </CollectionLabel>
                  <div className="grid grid-cols-2 gap-4 tablet:grid-cols-3 tablet:gap-5">
                    {rest.map((post) => (
                      <CompactPostCard key={post.slug} post={post} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="text-muted-foreground">No posts published yet — check back soon.</p>
          )}
        </Container>
      </section>
    </main>
  );
}
