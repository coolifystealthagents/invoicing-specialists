import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { researchPosts } from '@/lib/content';
const displayDate = (value: string) => new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`));

export const metadata: Metadata = { title: 'Research', description: 'Source-led operational research for leaders designing specialist invoicing support roles.', alternates: { canonical: '/research' } };

export default function ResearchPage() {
  return <main><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/improving-billing-accuracy-and-speed\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(64, 40, 32);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/improving-billing-accuracy-and-speed.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Instrument Sans', Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Which checks do billing jobs mention?</strong><span>Read the study &rarr;</span></span></a></div>"}} />
    <header className="index-hero editorial-index-hero research-index-hero">
      <div><p className="eyebrow">Research library</p><h1>Evidence for better billing controls.</h1><p>Source-led briefs that translate public guidance into testable invoice administration methods, measures, and role boundaries.</p></div>
      <div className="index-hero-image"><Image src="/editorial/billing-research-hero.jpg" alt="Printed billing trend charts and analysis materials arranged for an evidence review" fill priority sizes="(max-width: 900px) 100vw, 50vw" /></div>
    </header>
    <section className="content-wrap content-grid research-index-grid">{researchPosts.map(post => <Link className="content-card" href={`/research/${post.slug}`} key={post.slug}>{post.thumbnail && <Image className="content-thumbnail" src={post.thumbnail} alt={`${post.title} research thumbnail`} width={640} height={360} sizes="(max-width: 700px) 100vw, 33vw" />}<span className="pill">{post.cluster}</span><h2>{post.title}</h2><p>{post.summary}</p><p className="meta"><time dateTime={post.publishedAt}>{`Published ${displayDate(post.publishedAt)}`}</time></p><span className="text-link">Review the brief</span></Link>)}</section>
  </main>;
}
