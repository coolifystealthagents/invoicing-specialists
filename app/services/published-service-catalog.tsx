import { serviceBySlug } from "@/lib/content";
import {
  AccountableReviewIcon,
  HandoffIcon,
  PreparationIcon,
  SourceRecordsIcon,
} from "@/components/Icons";
import handoffs from "./additional-service-handoffs.json";
import Image from "next/image";
import Link from "next/link";
import { serviceBriefs, type ServiceBrief } from "./published-service-data";
import "./published-service-catalog.css";

const groups: Record<string, string> = {"billing": "Invoice preparation and accounts", "review": "Review, disputes and exceptions", "collections": "Payments and follow-up", "reporting": "Close and reporting", "payroll": "Specialized payroll and practice billing"};
type ServiceHandoff = {
  heading: string;
  setup: string;
  review: string;
  question: string;
  answer: string;
  detail?: {
    steps: { title: string; description: string }[];
    example: string;
    questions: { question: string; answer: string }[];
  };
};
const additionalServiceHandoffs: Record<string, ServiceHandoff> = handoffs;
const catalog = Object.entries(serviceBriefs);
const contact = "/contact-us";

export function PublishedServiceDirectory() {
  return (
    <section className="sp-directory" id="mapped-service-catalog" data-service-catalog="invoice">
      <header className="sp-directory-heading">
        <h2>Browse the billing cycle</h2>
        <nav aria-label="Browse service categories">
          {Object.entries(groups).map(([id, name]) => <a key={id} href={`#catalog-${id}`}>{name}</a>)}
        </nav>
      </header>
      {Object.entries(groups).map(([id, name]) => (
        <section id={`catalog-${id}`} className="sp-category" key={id} aria-labelledby={`catalog-${id}-heading`}>
          <h3 id={`catalog-${id}-heading`}>{name}</h3>
          <ul>
            {catalog.filter(([, entry]) => entry.group === id).map(([slug, entry]) => (
              <li key={slug}>
                <Link href={`/services/${slug}`} className="sp-card">
                  <span className="sp-card-photo"><Image src={entry.photo} alt="" width={720} height={480} /></span>
                  <span className="sp-card-copy"><strong>{entry.title}</strong><span>{entry.deliverable}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}

function ServiceWorkflow({ service }: { service: ServiceBrief }) {
  return (
    <>
      <nav className="sp-jumps" aria-label="Service section links">
        <a href="#mapped-workflow">Workflow</a><a href="#mapped-example">Example</a>
        <a href="#mapped-handoff">Handoff</a><a href="#mapped-faq">FAQ</a>
      </nav>
      <section id="mapped-workflow" className="sp-band" aria-labelledby="mapped-workflow-title">
        <h2 id="mapped-workflow-title">Scope and working sequence</h2>
        <p>{service.intro}</p>
        <ol>{service.workflow.map((item) => <li key={item.title}><strong>{item.title}</strong><p>{item.description}</p></li>)}</ol>
      </section>
      <section id="mapped-example" className="sp-band sp-example" aria-labelledby="mapped-example-title">
        <h2 id="mapped-example-title">A worked example</h2>
        <p>{service.example}</p>
      </section>
      <section id="mapped-handoff" className="sp-band" aria-labelledby="mapped-handoff-title">
        <h2 id="mapped-handoff-title">What comes back to your team</h2>
        <p>{service.deliverable}</p>
        <p>{service.owner}</p>
      </section>
      <ScopeExample id={service.title}/><section id="mapped-faq" className="sp-band sp-faq" aria-labelledby="mapped-faq-title">
        <h2 id="mapped-faq-title">Questions before you start</h2>
        {service.questions.map(({ question, answer }) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </section>
      <section className="sp-band sp-close" aria-labelledby="mapped-cta-title">
        <h2 id="mapped-cta-title">Scope the first handoff</h2>
        <p>{service.start}</p>
        <Link href={contact} className="sp-action">Discuss this service</Link>
      </section>
    </>
  );
}

const guideWorkflowIcons = [SourceRecordsIcon, PreparationIcon, HandoffIcon, AccountableReviewIcon];

export function NewPublishedService({ service }: { service: ServiceBrief }) {
  const guide = service.guide;
  const related = guide?.related.flatMap((slug) => {
    const brief = serviceBriefs[slug];
    if (brief) return [{ slug, title: brief.title, description: brief.deliverable }];
    const original = serviceBySlug(slug);
    return original ? [{ slug, title: original.name, description: original.short }] : [];
  }) ?? [];

  return (
    <>
      <nav className="service-breadcrumbs" aria-label="Breadcrumb">
        <ol><li><Link href="/">Home</Link></li><li><Link href="/services">Services</Link></li><li aria-current="page">{service.title}</li></ol>
      </nav>
      <header className="service-hero">
        <div>
          <p className="eyebrow">Invoicing specialist service</p>
          <h1>{service.title}</h1>
          <p>{service.deliverable}</p>
          <Link className="button primary" href={contact}>Plan your workflow</Link>
        </div>
        <div className="service-hero-image">
          <Image src={service.photo} alt={service.alt} fill preload sizes="(max-width: 900px) 100vw, min(48vw, 820px)" />
        </div>
      </header>

      <div className="content-wrap service-detail invoice-guide-content">
        <nav className="invoice-guide-jump" aria-label="Service sections">
          {guide && <a href="#mapped-overview">Overview</a>}
          <a href="#mapped-handoff">Scope</a>
          <a href="#mapped-workflow">Workflow</a>
          <a href="#mapped-example">Examples</a>
          {guide && <a href="#mapped-quality">Quality</a>}
          <a href="#mapped-faq">FAQ</a>
          <Link href="/services#service-directory">All services</Link>
        </nav>

        {guide && (
          <section id="mapped-overview" className="service-overview-grid" aria-labelledby="mapped-overview-title">
            <p className="eyebrow">Buyer fit</p>
            <div><h2 id="mapped-overview-title">Who this service is for</h2><p>{guide.audience}</p></div>
          </section>
        )}

        <div id="mapped-handoff" className="service-detail-grid">
          <section className="service-detail-block service-scope">
            <h2>What the specialist handles</h2>
            <ul>{service.workflow.map(({ title }) => <li key={title}>{title}</li>)}</ul>
          </section>
          <section className="service-detail-block service-deliverables">
            <h2>What comes back to your team</h2>
            <p>{service.deliverable}</p>
          </section>
        </div>

        {guide && (
          <section className="service-onboarding" aria-labelledby="mapped-inputs-title">
            <p className="eyebrow">Onboarding inputs</p>
            <h2 id="mapped-inputs-title">What the team provides to begin</h2>
            <ul className="service-onboarding-list">{guide.inputs.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        )}

        <section id="mapped-workflow" className="service-workflow" aria-labelledby="mapped-workflow-title">
          <h2 id="mapped-workflow-title">Scope and working sequence</h2>
          <p>{service.intro}</p>
          <ol>
            {service.workflow.map(({ title, description }, index) => {
              const StepIcon = guideWorkflowIcons[index % guideWorkflowIcons.length];
              return (
                <li key={title}>
                  <span className="workflow-step-icon" aria-hidden="true"><StepIcon /></span>
                  <strong className="workflow-step-title">{title}</strong>
                  <p>{description}</p>
                </li>
              );
            })}
          </ol>
        </section>

        <section id="mapped-example" className="service-workflow-example" aria-labelledby="mapped-example-title">
          <h2 id="mapped-example-title">{guide ? "Worked examples" : "A worked example"}</h2>
          <p>{service.example}</p>
          {guide && <><h3>{guide.scenario.title}</h3><p>{guide.scenario.description}</p></>}
        </section>

        <section className="service-responsibilities" aria-labelledby="mapped-owner-title">
          <p className="service-boundary-note"><strong id="mapped-owner-title">Approval boundary.</strong> {service.owner}</p>
        </section>

        <ScopeExample id={service.title} />

        {guide && (
          <section id="mapped-quality" className="service-quality">
            <div><h2>Quality controls</h2></div>
            <ul>{guide.quality.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        )}

        <section id="mapped-faq" className="service-detail-faq" aria-labelledby="mapped-faq-title">
          <p className="eyebrow">Frequently asked questions</p>
          <h2 id="mapped-faq-title">Questions before you start</h2>
          {service.questions.map(({ question, answer }) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </section>

        {related.length > 0 && (
          <section className="service-related" aria-labelledby="mapped-related-title">
            <h2 id="mapped-related-title">Related services</h2>
            <div className="related-service-links">
              {related.map(({ slug, title, description }) => (
                <Link href={`/services/${slug}`} key={slug}><strong>{title}</strong><span>{description}</span></Link>
              ))}
            </div>
          </section>
        )}

        <section className="service-final-cta" aria-labelledby="mapped-cta-title">
          <h2 id="mapped-cta-title">Scope the first handoff</h2>
          <p>{service.start}</p>
          <Link className="button primary" href={contact}>Discuss this service</Link>
        </section>
      </div>
    </>
  );
}

export function MappedServiceBrief({ slug }: { slug: string }) {
  const service = serviceBriefs[slug];
  if (!service) {
    const handoff = additionalServiceHandoffs[slug];
    if (!handoff) return null;

    return (
      <article className="sp-service sp-existing" data-service-catalog="invoice" aria-labelledby="additional-handoff-title">
        <section id="additional-handoff" className="sp-band">
          <h2 id="additional-handoff-title">{handoff.heading}</h2>
          <p>{handoff.setup}</p>
          <p>{handoff.review}</p>
        </section>
        {handoff.detail && (
          <>
            <section className="sp-band" aria-labelledby="additional-workflow-title">
              <h2 id="additional-workflow-title">How the handoff works</h2>
              <ol>
                {handoff.detail.steps.map(({ title, description }) => (
                  <li key={title}><strong>{title}</strong><p>{description}</p></li>
                ))}
              </ol>
            </section>
            <section className="sp-band sp-example" aria-labelledby="additional-example-title">
              <h2 id="additional-example-title">A worked example</h2>
              <p>{handoff.detail.example}</p>
            </section>
          </>
        )}
        <section className="sp-band sp-faq" aria-label="Service handoff questions">
          <details><summary>{handoff.question}</summary><p>{handoff.answer}</p></details>
          {handoff.detail?.questions.map(({ question, answer }) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </section>
      </article>
    );
  }
  if (!service.existing) return null;
  return (
    <article className="sp-service sp-existing" data-service-catalog="invoice" aria-label="Detailed service brief">
      <header className="sp-brief-heading"><h2>{service.title}</h2></header>
      <ServiceWorkflow service={service} />
    </article>
  );
}
import ScopeExample from "./ScopeExample";
