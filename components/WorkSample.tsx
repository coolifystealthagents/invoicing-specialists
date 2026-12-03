import Link from 'next/link';
import { site } from '@/lib/site';

const needs: Record<string, string> = {
  "invoice-draft-preparation": "Build a review-ready draft",
  "billing-schedule-support": "Track the next billing date",
  "supporting-documentation": "Gather agreement and delivery records",
  "invoice-quality-review": "Check draft line items",
  "customer-billing-records": "Maintain customer billing details",
  "billing-status-reporting": "Report pending invoices"
};

export function WorkSample({ directory = false }: { directory?: boolean }) {
  if (directory) return (
    <nav className="scope-index" aria-label="Service directory shortcuts">
      <h2>Explore the work behind each invoice.</h2>
      <ul>{site.services.map(role => <li key={role.slug}><Link href={`/services/${role.slug}`}><div><small>{needs[role.slug]}</small>{role.name}</div><span aria-hidden="true"> ↗</span></Link></li>)}</ul>
    </nav>
  );
  return (
    <section className="work-sample" aria-label="Illustrative workflow">
      <div><small>Invoice preparation · Example</small><h2>What goes into a review-ready draft</h2><p>Trace a billable line from the source agreement to the draft your finance team reviews.</p></div>
      <div className="invoice"><small>Draft invoice · Example</small><dl><div><dt>Source</dt><dd>Approved service agreement</dd></div><div><dt>Monthly service</dt><dd>$1,200.00</dd></div><div><dt>Draft subtotal</dt><dd>$1,200.00</dd></div></dl><aside>Release owner · Finance reviewer</aside></div>
    </section>
  );
}
