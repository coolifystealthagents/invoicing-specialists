
import { WorkSample } from '@/components/WorkSample';
import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';
import { blogPosts } from '@/lib/content';
import proof from '@/content/stealth-agents-proof.json';
import {
  ArrowIcon,
  AccountableReviewIcon,
  CheckIcon,
  ClipboardAlertIcon,
  DocumentSearchIcon,
  DocumentSendIcon,
  InboxReceiveIcon,
  PreparationIcon,
  QueueFlowIcon,
  ShieldCheckIcon,
  SparkIcon,
} from './Icons';

const CTA = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <Link id={id} className="button primary" href="/contact-us">
    {children} <ArrowIcon />
  </Link>
);

const serviceCardDetails: Record<string, string> = {
  'invoice-draft-preparation': 'A source-linked draft with the billing trigger, period, and required PO.',
  'billing-schedule-support': 'A dated queue of recurring or milestone triggers, owners, and open conflicts.',
  'supporting-documentation': 'An indexed packet linking POs, time records, and delivery evidence to invoice lines.',
  'invoice-quality-review': 'A pre-approval checklist with mismatches and duplicate candidates routed.',
  'customer-billing-records': 'An approved billing-field update with its source and effective date recorded.',
  'billing-status-reporting': 'A dated view of invoice stage, owner, aging, and exceptions.',
};

const engagementSteps = [
  {
    Icon: QueueFlowIcon,
    title: 'Map one billing queue',
    copy: 'Bring a redacted example, the billing calendar, common exceptions, and the people who own each decision.',
  },
  {
    Icon: ShieldCheckIcon,
    title: 'Set the role and boundaries',
    copy: 'Agree on inputs, outputs, review points, escalation owners, system permissions, and what stays with finance.',
  },
  {
    Icon: AccountableReviewIcon,
    title: 'Meet a matched specialist',
    copy: 'Review a candidate against your systems, billing cadence, documentation standards, and coordination needs.',
  },
  {
    Icon: PreparationIcon,
    title: 'Review the first handoffs',
    copy: 'Your team provides written instructions and role-based access. Start with an approved queue, then review early samples together before widening scope.',
  },
];

const invoiceWorkflowSteps = [
  {
    Icon: InboxReceiveIcon,
    title: 'Receive the billing details',
    copy: 'The queue shows Cedar Ridge Studio, April support, a PO reference, and a requested 32 hours at the approved $150 rate.',
  },
  {
    Icon: DocumentSearchIcon,
    title: 'Check the sources',
    copy: 'Compare the customer record, billing terms, service period, PO, approved time record, required fields, arithmetic, and duplicate history.',
  },
  {
    Icon: ClipboardAlertIcon,
    title: 'Record what is missing',
    copy: 'The approved time record is not in the source folder. Note the gap, ask its named owner, and keep the draft out of the approval queue until it is resolved.',
  },
  {
    Icon: DocumentSendIcon,
    title: 'Hand off for approval',
    copy: 'Once the source is confirmed, attach its link and route the complete draft to your finance reviewer. Your authorized approver decides whether it is approved and released.',
  },
];

function ServiceCards() {
  return (
    <div className="service-grid">
      {site.services.map((service) => (
        <Link className="service-card" href={`/services/${service.slug}`} key={service.slug}>
          <h3>{service.name}</h3>
          <p>{service.short}</p>
          <p className="service-card-detail">{serviceCardDetails[service.slug]}</p>
          <span className="text-link">Explore the role <ArrowIcon /></span>
        </Link>
      ))}
    </div>
  );
}

function Latest() {
  return (
    <div className="article-grid">
      {blogPosts.slice(0, 3).map((post) => (
        <Link href={`/blog/${post.slug}`} className="article-card" key={post.slug}>
          <span className="pill">{post.category}</span>
          <h3>{post.title}</h3>
          <p>{post.description}</p>
          <span className="text-link">Read the guide <ArrowIcon /></span>
        </Link>
      ))}
    </div>
  );
}

export function HomePage() {
  const featuredReview = proof.reviews[0];

  return (
    <main data-work-design="invoicingspecialists" className={`home design-${site.design}`}>
      <section className="art-hero" aria-labelledby="home-hero-title">
      <div className="art-copy">
          <p className="eyebrow">{site.eyebrow}</p>
          <h1 id="home-hero-title">{site.hero} <em>{site.heroAccent}</em></h1>
          <p className="hero-body">
            For controllers, finance leaders, and business owners, a specialist can prepare recurring invoice drafts,
            track billing dates, organize support, follow up exceptions, and report status. Your finance team keeps
            pricing decisions, approval, and release.
          </p>
          <div className="hero-actions">
            <CTA id="cta-home-hero-bookcall">Book a discovery call</CTA>
            <Link className="quiet-link" href="/services">Explore services</Link>
          </div>
          <div className="principles" aria-label="How the role works">
            {['Approved sources', 'Visible exceptions', 'Finance approves release'].map((item) => (
              <div key={item}><CheckIcon /><span>{item}</span></div>
            ))}
          </div>
        </div>
      <figure className="art-photo">
        <Image src="/brand-studio/cover.webp" alt="A copper adding machine and a curling strip of billing paper" width={1360} height={768} priority sizes="(max-width: 760px) 100vw, 55vw" />
        <figcaption><SparkIcon /><span>Preparation stays separate from approval.</span></figcaption>
      </figure>
    </section>
    <WorkSample />

      <section className="section intro" aria-labelledby="billing-capacity-title">
        <div className="intro-label"><p className="eyebrow">Specialist support shaped around invoice work</p></div>
        <div className="intro-content">
          <figure className="home-support-image">
            <Image
              src="/editorial/home/billing-capacity.webp"
              alt="Two finance colleagues review billing documents together in a modern office"
              fill
              sizes="(max-width: 700px) 90vw, (max-width: 900px) 42vw, 560px"
            />
            <figcaption>Capacity that stays visible, reviewable, and accountable.</figcaption>
          </figure>
          <div className="intro-copy">
            <h2 id="billing-capacity-title">Give the recurring queue a clear owner.</h2>
            <p>
              Your specialist works from approved records and documented priorities, keeps draft status and open
              questions visible, and hands exceptions to their named owner. Finance retains the decisions that change
              terms, approve an invoice, or release it.
            </p>
          </div>
        </div>
      </section>

      <section className="section services" aria-labelledby="home-services-title">
        <div className="home-section-inner">
          <div className="section-heading">
            <p className="eyebrow">Published services</p>
            <h2 id="home-services-title">Choose the billing work you can delegate.</h2>
            <p>Start with one repeatable task. Keep the source, owner, and next review easy to see.</p>
          </div>
          <ServiceCards />
        </div>
      </section>

      <section className="section workflow-example" aria-labelledby="workflow-example-title">
        <div className="home-section-inner">
          <div className="section-heading">
            <p className="eyebrow">A fictional example</p>
            <h2 id="workflow-example-title">From billing details to a finance-ready draft.</h2>
            <p>Here is how a recurring invoice can move through a documented handoff while the approval boundary stays clear.</p>
          </div>
          <div className="workflow-example-layout">
            <ol className="workflow-example-steps">
              {invoiceWorkflowSteps.map(({ Icon, title, copy }) => (
                <li key={title}>
                  <span className="workflow-example-icon" aria-hidden="true"><Icon /></span>
                  <div><h3>{title}</h3><p>{copy}</p></div>
                </li>
              ))}
            </ol>

            <aside className="invoice-sample" aria-label="Fictional invoice draft example">
              <div className="invoice-sample-topline"><span>Draft review</span><span>Fictional data</span></div>
              <div className="invoice-sample-title"><div><p className="eyebrow">Cedar Ridge Studio</p><h3>Invoice draft</h3></div><span className="invoice-status">Held · source needed</span></div>
              <dl className="invoice-sample-fields">
                <div><dt>Service period</dt><dd>April 1 to 30</dd></div>
                <div><dt>Purchase order</dt><dd>CR-204</dd></div>
                <div><dt>Requested work</dt><dd>32 hours × $150</dd></div>
                <div><dt>Provisional subtotal</dt><dd>$4,800.00</dd></div>
              </dl>
              <div className="invoice-exception"><strong>Open exception</strong><p>Approved time record not received. Project owner to confirm before finance review.</p></div>
              <p className="invoice-sample-foot">Specialist prepares and documents. Finance decides and releases.</p>
            </aside>
          </div>
        </div>
      </section>

      <section className="section engagement" aria-labelledby="engagement-title">
        <div className="home-section-inner engagement-layout">
          <div className="engagement-copy">
            <p className="eyebrow">How an engagement starts</p>
            <h2 id="engagement-title">Agree on the handoff before the work begins.</h2>
            <p className="engagement-lede">The launch is shaped around your billing cycle, systems, access rules, and review owners. No timing is assumed before the workflow is scoped.</p>
            <ol className="engagement-steps">
              {engagementSteps.map(({ Icon, title, copy }) => (
                <li key={title}>
                  <span className="engagement-step-icon" aria-hidden="true"><Icon /></span>
                  <div><h3>{title}</h3><p>{copy}</p></div>
                </li>
              ))}
            </ol>
            <p className="engagement-access"><strong>Your team provides:</strong> a redacted example, written instructions, source owners, and role-based system access under your security and retention rules.</p>
            <CTA id="cta-home-method-consultation">Plan the first handoff</CTA>
          </div>
          <figure className="engagement-visual">
            <Image src="/editorial/home/delegation-workflow.webp" alt="A specialist and client review a workflow together at a desk" fill sizes="(max-width: 900px) 90vw, 43vw" />
            <figcaption>Clear owners, scoped access, and a reviewable first queue.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section proof-and-notes" aria-labelledby="proof-title">
        <div className="home-section-inner proof-layout">
          <div className="proof-copy">
            <p className="eyebrow">Managed support behind the role</p>
            <h2 id="proof-title">Good handoffs make room for higher-value work.</h2>
            <blockquote>“{featuredReview.quote}”</blockquote>
            <p className="proof-attribution">{featuredReview.name} · testimonial published by <a href={featuredReview.sourceUrl} target="_blank" rel="noreferrer">Stealth Agents</a></p>
            <p className="proof-limit">This first-party testimonial is not specific to an invoicing engagement; the reviewer and outcome have not been independently verified.</p>
          </div>
          <div className="field-notes" aria-labelledby="field-notes-title">
            <p className="eyebrow">Field notes</p>
            <h2 id="field-notes-title">Practical guidance for invoice teams.</h2>
            <Latest />
          </div>
        </div>
      </section>

      <section className="closing" aria-labelledby="home-role-title">
        <div className="closing-copy">
          <p className="eyebrow">A practical next step</p>
          <h2 id="home-role-title">Have a recurring billing backlog?</h2>
          <p>Bring one queue, a redacted example, and the people who approve the work. We will map a clear first handoff together.</p>
          <CTA id="cta-home-closing-schedulecall">Book a discovery call</CTA>
        </div>
      </section>
    </main>
  );
}
