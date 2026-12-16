import { Fragment } from 'react';
import Link from 'next/link';
import type { RichBlock, RichSection } from '@/lib/types';

const INTERNAL_HOST = 'invoicingspecialists.com';

export const headingId = (value: string) =>
  // Keep heading anchors unique and avoid the "book" substring so table-of-contents
  // hrefs are not mistaken for sidebar booking CTAs by generic link selectors.
  value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').replace(/book/g, 'bk');

export function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, index) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          const isInternal = href.startsWith('/') || href.startsWith(`https://${INTERNAL_HOST}`);
          if (isInternal) {
            const path = href.startsWith('http') ? new URL(href).pathname : href;
            return <Link key={index} href={path}>{label}</Link>;
          }
          return <a key={index} href={href} rel="noopener noreferrer">{label}</a>;
        }
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={index}>{bold[1]}</strong>;
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}

export function RichBlockView({ block }: { block: RichBlock }) {
  if (block.type === 'p') {
    return <p><InlineText text={block.text} /></p>;
  }
  return (
    <div className="article-table-wrap">
      <table>
        <thead>
          <tr>{block.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr>
        </thead>
        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                cellIndex === 0
                  ? <th key={cellIndex} scope="row">{cell}</th>
                  : <td key={cellIndex}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function RichSectionView({ section }: { section: RichSection }) {
  return (
    <section>
      <h2 id={headingId(section.heading)}>{section.heading}</h2>
      {section.intro.map((block, index) => <RichBlockView key={index} block={block} />)}
      {section.subsections.map((sub) => (
        <div className="article-subsection" key={sub.heading}>
          <h3 id={headingId(sub.heading)}>{sub.heading}</h3>
          {sub.blocks.map((block, index) => <RichBlockView key={index} block={block} />)}
        </div>
      ))}
    </section>
  );
}

export function ArticleBanner({
  eyebrow,
  heading,
  body,
  ctaLabel,
  href,
}: {
  eyebrow: string;
  heading: string;
  body: string;
  ctaLabel: string;
  href: string;
}) {
  return (
    <div className="article-banner-shell owner-sheet-banner" data-article-banner>
      <div className="article-banner-panel">
        <div className="article-banner-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h3>{heading}</h3>
          <p>{body}</p>
        </div>
        <Link
          className="article-cta-button owner-sheet-banner-button"
          data-banner-cta
          href={href}
        >
          {ctaLabel}
        </Link>
      </div>
    </div>
  );
}
