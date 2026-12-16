import type { Metadata } from 'next';
import Script from 'next/script';
import { Header, Footer } from '@/components/SiteChrome';
import { ScrollToTop } from '@/components/ScrollToTop';
import { site } from '@/lib/site';
import './globals.css';
import './work-sample.css';
import './edition.css';

import "./site-chrome-fixes.css";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.domain}`),
  title: { default: `${site.name} | Specialist remote staff`, template: `%s | ${site.name}` },
  description: site.heroBody,
  icons: { icon: '/logo.svg', shortcut: '/logo.svg', apple: '/logo.svg' },
  openGraph: { type: 'website', siteName: site.name, images: [site.heroImage] },
  alternates: { canonical: '/' }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-design={site.design}><body data-edition="invoicingspecialists" style={{ '--primary': site.primary, '--secondary': site.secondary, '--accent': site.accent, '--canvas': site.canvas, '--ink': site.ink, '--display': site.displayFont, '--body': site.bodyFont } as React.CSSProperties}><Header /><ScrollToTop /><div id="main-content" tabIndex={-1}>{children}</div><Footer /><Script id="acr-tracker-config" strategy="beforeInteractive">{`window.ACR_TRACKER_CONFIG={siteId:'${site.siteId}',endpoint:'/ingest/track',debug:false};`}</Script><Script src="https://acrtracking.stealthagents.us/v1/tracker.js" strategy="afterInteractive" />
  <Script
    id="databull-analytics"
    src="https://databull.stealthagents.us/js/script.js"
    data-website-id="dc_ycp5e4o47dlpr2"
    data-domain="invoicingspecialists.com"
    strategy="afterInteractive"
  /><PostCoverAssets /></body></html>;
}

import PostCoverAssets from "./PostCoverAssets";
