import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleSidebar } from '@/components/ArticleSidebar';
import { MobileToc } from '@/components/MobileToc';
import { ArticleBanner, RichBlockView, RichSectionView, headingId } from '@/components/ArticleBody';
import { blogPosts, blogBySlug } from '@/lib/content';
import { site } from '@/lib/site';

const slugify = headingId;
const displayDate = (value: string) => new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`));

export function generateStaticParams() { return blogPosts.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogBySlug(slug);
  return post ? { title: post.title, description: post.description, alternates: { canonical: `/blog/${post.slug}` }, openGraph: { type: 'article', title: post.title, description: post.description, images: post.thumbnail ? [post.thumbnail] : [site.heroImage] } } : {};
}

const banners = {
  top: {
    eyebrow: 'Invoicing support',
    heading: 'Need clean invoice drafts ready for your review?',
    body: 'Keep rates and approval in your team while a specialist prepares the draft and flags gaps.',
    ctaLabel: 'Book a free consultation',
    href: '/contact-us',
  },
  middle: {
    eyebrow: 'Service handoff',
    heading: 'Let a specialist prepare the next invoice draft',
    body: 'Send approved notes and hours. Get a source-linked draft back for your review.',
    ctaLabel: 'Explore invoice draft preparation',
    href: '/services/invoice-draft-preparation',
  },
  bottom: {
    eyebrow: 'Next step',
    heading: 'Turn billing admin into a clear handoff',
    body: 'Map one billing queue with our team and keep rates, review, and release.',
    ctaLabel: 'Book a free consultation',
    href: '/contact-us',
  },
};

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post) notFound();
  const related = blogPosts.filter(item => item.slug !== post.slug).slice(0, 3);
  const rich = post.rich;
  const items = rich
    ? rich.flatMap(section => [
        { id: slugify(section.heading), label: section.heading, level: 2 },
        ...section.subsections.map(sub => ({ id: slugify(sub.heading), label: sub.heading, level: 3 })),
      ])
    : [...post.sections.map(section => ({ id: slugify(section.heading), label: section.heading, level: 2 })), { id: 'common-questions', label: 'Common questions', level: 2 }, { id: 'next-step', label: 'Next step', level: 2 }];

  return <main className="article-page">
    <header className="article-hero">
      <div className="article-heading">
        <p className="eyebrow">Invoicing field guide · {post.category}</p>
        <h1>{post.title}</h1>
        <p>{post.description}</p>
        <p className="meta">{site.name} Editorial Team · <time dateTime={post.publishedAt}>{`Published ${displayDate(post.publishedAt)}`}</time> · {post.readTime}</p>
      </div>
      {post.thumbnail ? <Image className="article-thumbnail" src={post.thumbnail} width={1200} height={630} alt={`${post.title} editorial illustration`} priority /> : <Image className="article-thumbnail" src={site.heroImage} width={1200} height={1050} alt={site.heroAlt} priority />}
    </header>
    <section className="content-wrap article-layout">
      <div>
        <MobileToc items={items} />
        <article className="prose article-prose" data-article-body>
          {rich ? rich.map((section, index) => (
            <div className="article-rich-section" key={section.heading}>
              <RichSectionView section={section} />
              {index === 0 && <ArticleBanner {...banners.top} />}
              {index === 2 && <ArticleBanner {...banners.middle} />}
              {index === rich.length - 1 && <ArticleBanner {...banners.bottom} />}
            </div>
          )) : <>
            {post.sections.map((section, index) => <section key={section.heading} id={slugify(section.heading)}><h2>{section.heading}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}{index === 1 && <p>Use the <Link href={post.internalService}>related specialist service</Link> to translate this guidance into a scoped support role.</p>}{index === 3 && <p><a href={post.source.url} rel="noopener noreferrer">{post.source.label}</a> provides public guidance that can help your team test the workflow assumptions.</p>}{index === 4 && <p>Continue with <Link href={post.internalSibling}>the next related invoicing workflow</Link>.</p>}</section>)}
            {post.faq.length > 0 && <section id="common-questions"><h2>Common questions answered</h2>{post.faq.map(item => <div key={item.q}><h3>{item.q}</h3><p>{item.a}</p></div>)}</section>}
            <section id="next-step"><h2>Turn the guidance into a controlled handoff</h2><p>Bring the workflow that consumes the most attention. We will help you identify the source, expected output, decision boundary, review owner, and escalation triggers.</p><Link id="cta-blog-final-bookcall" className="button primary" href="/contact-us">Book a free consultation</Link></section>
          </>}
        </article>
      </div>
      <ArticleSidebar items={items} kind="Article" relatedHref="/services/invoice-draft-preparation" relatedLabel="Explore invoice draft preparation" />
    </section>
    {related.length > 0 && <section className="section"><div className="section-heading"><p className="eyebrow">Related reading</p><h2>Continue with another invoicing workflow.</h2></div><div className="article-grid">{related.map(item => <Link className="article-card" href={`/blog/${item.slug}`} key={item.slug}><h3>{item.title}</h3><p>{item.description}</p></Link>)}</div></section>}
  </main>;
}
