const articleRedirects = [
  {
    "source": "/blog/invoicingspecialists-map-the-invoice-draft-decision-to-one-accountable-owner-2026-11-03",
    "destination": "/blog/invoicingspecialists-map-the-invoice-draft-decision-to-one-accountable-owner",
    "permanent": true
  },
  {
    "source": "/blog/invoicingspecialists-map-the-invoice-draft-decision-to-one-accountable-owner-2026-11-01",
    "destination": "/blog/invoicingspecialists-map-the-invoice-draft-decision-to-one-accountable-owner-2026-11-02",
    "permanent": true
  },
  {
    "source": "/blog/invoicingspecialists-write-the-billing-schedule-intake-note-that-survives-a-later-review-2026-11-03",
    "destination": "/blog/invoicingspecialists-write-the-billing-schedule-intake-note-that-survives-a-later-review",
    "permanent": true
  },
  {
    "source": "/blog/invoicingspecialists-cut-rework-at-the-supporting-documentation-handoff-with-a-two-field-check-2026-11-03",
    "destination": "/blog/invoicingspecialists-cut-rework-at-the-supporting-documentation-handoff-with-a-two-field-check",
    "permanent": true
  },
  {
    "source": "/blog/invoicingspecialists-cut-rework-at-the-supporting-documentation-handoff-with-a-two-field-check-2026-11-01",
    "destination": "/blog/invoicingspecialists-cut-rework-at-the-supporting-documentation-handoff-with-a-two-field-check-2026-11-02",
    "permanent": true
  },
  {
    "source": "/blog/invoicingspecialists-resolve-a-conflicting-invoice-quality-review-record-without-erasing-history-2026-11-03",
    "destination": "/blog/invoicingspecialists-resolve-a-conflicting-invoice-quality-review-record-without-erasing-history",
    "permanent": true
  },
  {
    "source": "/blog/invoicingspecialists-resolve-a-conflicting-invoice-quality-review-record-without-erasing-history-2026-11-01",
    "destination": "/blog/invoicingspecialists-resolve-a-conflicting-invoice-quality-review-record-without-erasing-history-2026-11-02",
    "permanent": true
  },
  {
    "source": "/blog/invoicingspecialists-sample-customer-billing-records-quality-weekly-not-only-volume-2026-11-03",
    "destination": "/blog/invoicingspecialists-sample-customer-billing-records-quality-weekly-not-only-volume",
    "permanent": true
  },
  {
    "source": "/blog/invoicingspecialists-build-an-exception-code-list-the-billing-status-reporting-team-will-use-2026-11-03",
    "destination": "/blog/invoicingspecialists-build-an-exception-code-list-the-billing-status-reporting-team-will-use",
    "permanent": true
  },
  {
    "source": "/blog/invoicingspecialists-keep-invoice-draft-queue-evidence-durable-when-the-systems-change-2026-11-03",
    "destination": "/blog/invoicingspecialists-keep-invoice-draft-queue-evidence-durable-when-the-systems-change",
    "permanent": true
  },
  {
    "source": "/blog/invoicingspecialists-keep-invoice-draft-queue-evidence-durable-when-the-systems-change-2026-11-01",
    "destination": "/blog/invoicingspecialists-keep-invoice-draft-queue-evidence-durable-when-the-systems-change-2026-11-02",
    "permanent": true
  },
  {
    "source": "/blog/invoicingspecialists-prepare-billing-schedule-queue-work-for-month-end-without-a-scramble-2026-11-03",
    "destination": "/blog/invoicingspecialists-prepare-billing-schedule-queue-work-for-month-end-without-a-scramble",
    "permanent": true
  },
  {
    "source": "/blog/invoicingspecialists-coach-a-specialist-through-a-supporting-documentation-queue-near-miss-2026-11-01",
    "destination": "/blog/invoicingspecialists-coach-a-specialist-through-a-supporting-documentation-queue-near-miss-2026-11-02",
    "permanent": true
  },
  {
    "source": "/blog/invoicingspecialists-turn-a-customer-billing-records-queue-backlog-into-a-dated-work-plan-2026-11-01",
    "destination": "/blog/invoicingspecialists-turn-a-customer-billing-records-queue-backlog-into-a-dated-work-plan-2026-11-02",
    "permanent": true
  },
  {
    "source": "/research/invoicingspecialists-how-complete-is-the-evidence-in-the-invoice-draft-record-2026-11-03",
    "destination": "/research/invoicingspecialists-how-complete-is-the-evidence-in-the-invoice-draft-record",
    "permanent": true
  },
  {
    "source": "/research/invoicingspecialists-where-does-delay-accumulate-in-the-billing-schedule-handoff-2026-11-03",
    "destination": "/research/invoicingspecialists-where-does-delay-accumulate-in-the-billing-schedule-handoff",
    "permanent": true
  },
  {
    "source": "/research/invoicingspecialists-how-old-are-the-exceptions-in-the-supporting-documentation-queue-2026-11-03",
    "destination": "/research/invoicingspecialists-how-old-are-the-exceptions-in-the-supporting-documentation-queue",
    "permanent": true
  },
  {
    "source": "/research/invoicingspecialists-what-happens-to-invoice-quality-review-coverage-when-the-owner-is-away-2026-11-03",
    "destination": "/research/invoicingspecialists-what-happens-to-invoice-quality-review-coverage-when-the-owner-is-away",
    "permanent": true
  },
  {
    "source": "/research/invoicingspecialists-can-the-customer-billing-records-report-be-reproduced-from-its-sources-2026-11-03",
    "destination": "/research/invoicingspecialists-can-the-customer-billing-records-report-be-reproduced-from-its-sources",
    "permanent": true
  },
  {
    "source": "/research/invoicingspecialists-how-reproducible-is-the-billing-status-reporting-report-from-its-source-extracts-2026-11-03",
    "destination": "/research/invoicingspecialists-how-reproducible-is-the-billing-status-reporting-report-from-its-source-extracts",
    "permanent": true
  },
  {
    "source": "/research/invoicingspecialists-how-many-invoice-draft-queue-exceptions-lack-a-reversible-record-2026-11-03",
    "destination": "/research/invoicingspecialists-how-many-invoice-draft-queue-exceptions-lack-a-reversible-record",
    "permanent": true
  }
];

/** @type {import('next').NextConfig} */
const nextConfig = { async redirects() { return articleRedirects; }, output: 'standalone', images: { unoptimized: true, formats: ['image/avif', 'image/webp'] } };
export default nextConfig;
