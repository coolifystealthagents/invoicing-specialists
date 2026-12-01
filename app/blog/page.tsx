import type { Metadata } from "next";
import Image from "next/image";
import { blogPosts } from "@/lib/content";
import { BlogIndex } from "@/components/BlogIndex";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical guides for designing, delegating, and reviewing specialist invoicing support.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <main>
      <header className="index-hero editorial-index-hero blog-index-hero">
        <div>
          <p className="eyebrow">Practical field notes</p>
          <h1>Clearer invoice operations.</h1>
          <p>
            Guides for finance leaders who want to delegate recurring
            preparation without losing source evidence, approval control, or a
            visible exception path.
          </p>
        </div>
        <div className="index-hero-image">
          <Image
            src="/editorial/invoicing-workflow-hero.jpg"
            alt="Organized invoice draft, supporting papers, calculator, and review folders on a finance operations desk"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
      </header>
      <BlogIndex
        posts={blogPosts.map(
          ({ slug, title, description, category, publishedAt, thumbnail }) => ({
            slug,
            title,
            description,
            category,
            publishedAt,
            thumbnail,
          }),
        )}
      />
    </main>
  );
}
