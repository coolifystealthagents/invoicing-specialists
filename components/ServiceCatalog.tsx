import Link from 'next/link';
import { site } from '@/lib/site';

type Service = (typeof site.services)[number];
type Example = [string, string, string, string];

const examples: Record<string, Example> = {
  "invoice-draft-preparation": [
    "A milestone is ready for billing",
    "A project owner supplies an acceptance note against a contracted milestone.",
    "Build the draft line with the milestone reference and attach the acceptance evidence.",
    "Finance approves the charge before sending."
  ],
  "billing-schedule-support": [
    "A renewal falls mid-cycle",
    "A customer contract renews between two regular billing dates.",
    "Mark the dates and agreement reference on the next billing schedule.",
    "The billing owner decides any proration."
  ],
  "supporting-documentation": [
    "A billed job needs proof of delivery",
    "A draft cites a completed job with no delivery record attached.",
    "Gather the signed job sheet and match it to the draft line.",
    "The account owner confirms disputed completion."
  ],
  "invoice-quality-review": [
    "A draft includes a repeated line",
    "Two entries carry the same work-order reference and amount.",
    "Flag the potential duplicate and attach the underlying work order.",
    "The reviewer decides which line to release."
  ],
  "customer-billing-records": [
    "A customer requests a new PO reference",
    "A billing contact asks for a revised purchase-order number.",
    "Check the request against the approved record and prepare a traceable update.",
    "The client account owner confirms the revision."
  ],
  "billing-status-reporting": [
    "The weekly queue contains held drafts",
    "Several prepared invoices are waiting for different forms of evidence.",
    "Group drafts by blocker, owner and next review date in the status report.",
    "The billing lead resolves priorities and release decisions."
  ]
};

export function ServiceExample({ slug }: { slug: string }) {
  const [title, ...steps] = examples[slug];
  const labels = ["Source material", "Billing desk output", "Release authority"];
  return (
    <section className="field-example" aria-label="Illustrative service assignment">
      <div><small>Example assignment</small><h2>{title}</h2></div>
      <dl>{steps.map((step, i) => <div key={labels[i]}><dt>{labels[i]}</dt><dd>{step}</dd></div>)}</dl>
    </section>
  );
}

function Entry({ service, directory, note }: { service: Service; directory: boolean; note?: string }) {
  return (
    <Link className="studio-entry" href={`/services/${service.slug}`}>
      <img loading="lazy" decoding="async" src={`/service-studio/${service.slug}.webp`} width="640" height="360" alt="" />
      <div className="studio-copy"><h3>{service.name}</h3><p>{service.short}</p>
        {directory && <p className="studio-output"><b>Example assignment</b>{examples[service.slug][0]}</p>}
        {note && <p>{note}</p>}
        <span className="studio-link">Open service brief <span aria-hidden="true">→</span></span>
      </div>
    </Link>
  );
}

export function ServiceCatalog({ directory = false, notes }: { directory?: boolean; notes?: Record<string, string> }) {
  const entry = (service: Service) => <Entry key={service.slug} service={service} directory={directory} note={notes?.[service.slug]} />;
  return (
    <section className="studio-catalog folio" id="service-collection" aria-label="Service catalog">
      <header><h2>Inside the billing run</h2><p>Select the part of the billing cycle that needs a prepared draft, stronger evidence or a clearer status.</p></header>
      <div className="invoice-folios">{site.services.map(entry)}</div>
    </section>
  );
}

export function SelectionGuide() {
  return (
    <section className="selection-guide">
      <header><h2>What is keeping the draft from release?</h2><p>Choose a recent draft and find the first unanswered question. Delivery evidence, billing dates and release decisions belong to different owners.</p></header>
      <div><h3>The amount is supported, the date is unclear</h3><p>Start with billing schedule support. Compare the contract milestone and billing calendar, then flag any timing decision for the billing owner.</p></div>
      <div><h3>The date is clear, the evidence is missing</h3><p>Start with supporting documentation. Gather the signed job sheet or delivery record and tie it to the exact invoice line.</p></div>
    </section>
  );
}
