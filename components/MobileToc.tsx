'use client';

import { useState } from 'react';

type TocItem = { id: string; label: string };

export function MobileToc({ items }: { items: TocItem[] }) {
  const [open, setOpen] = useState(false);

  return (
    <details
      className={`mobile-toc${open ? ' is-open' : ''}`}
      aria-label="Article contents"
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary
        className="mobile-toc-toggle"
        aria-expanded={open}
        aria-controls="mobile-toc-list"
      >
        <span>On this page</span>
        <span aria-hidden="true">{open ? 'Close' : 'Open'}</span>
      </summary>
      <nav id="mobile-toc-list" aria-label="Table of contents">
        {items.map((item) => (
          <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
      </nav>
    </details>
  );
}
