'use client';

import { useEffect, useState } from 'react';

type Review = { name: string; quote: string };

export function ReviewMarquee({ reviews }: { reviews: Review[] }) {
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPaused(preference.matches);

    const handlePreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) setPaused(true);
    };

    preference.addEventListener('change', handlePreferenceChange);
    return () => preference.removeEventListener('change', handlePreferenceChange);
  }, []);

  return <div className="review-marquee-wrap">
    <div className="review-controls">
      <button
        type="button"
        className="review-toggle"
        aria-controls="review-marquee"
        aria-label={paused ? 'Play automatic review movement' : 'Pause automatic review movement'}
        aria-pressed={paused}
        onClick={() => setPaused((current) => !current)}
      >
        {paused ? 'Play reviews' : 'Pause reviews'}
      </button>
      <span className="sr-only" aria-live="polite">Reviews are {paused ? 'paused' : 'playing'}.</span>
    </div>
    <div id="review-marquee" className={`review-marquee ${paused ? 'is-paused' : 'is-playing'}`} aria-label="StealthAgents reviews">
      <div className="review-track">
        {[...reviews, ...reviews].map((review, index) => <article
          className="review-card"
          key={`${review.name}-${index}`}
          aria-hidden={index >= reviews.length || undefined}
        >
          <blockquote>“{review.quote}”</blockquote>
          <cite>{review.name}</cite>
        </article>)}
      </div>
    </div>
  </div>;
}
