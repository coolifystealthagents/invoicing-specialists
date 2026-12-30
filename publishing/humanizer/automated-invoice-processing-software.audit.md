# Humanizer audit: automated-invoice-processing-software

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Passes run: humanize, audit, final_fix
Source reviewed: publishing/articles/automated-invoice-processing-software.md (frontmatter and all 28 Markdown headings)
Pre-edit copy: publishing/humanizer/automated-invoice-processing-software.before.md

## Tells found and fixed

- **Dense paragraphs over three sentences.** "Read data and code bills" had four sentences after the field list, "Pay and sync with your accounting system" had four, "Check the full cost" had four, and "Plan the service handoff" had four. Split each at a natural idea boundary so every body paragraph has two or three sentences. No facts, prices, links, or labels were dropped.
- **Meta description of the page layout.** "The table compares features and listed prices. Each short note below adds detail on one vendor." described how the page was assembled instead of the subject. Cut both sentences; the table and vendor notes now speak for themselves.
- **Long run-on sentences.** Several 19-20 word sentences joined two ideas with "and" or "then" (OCR and field extraction, ledger coding and review, payment method and cost, Ramp fees and team testing). Split each into two direct sentences without changing any claim.
- **Aphoristic simile.** "Think of the tool as a digital mailroom that also checks the math." was a staged metaphor. Rewrote to the direct fact: the tool keeps a copy for the audit trail, like a mail room that checks the math. The copy-for-audit fact is preserved.
- **Ramp paragraph shape.** The Ramp note became four sentences after the split. Split it into two two-sentence paragraphs so the paragraph limit holds and the plan and pricing facts remain exact.

## Checks on the final text

- Paragraphs are 2-3 sentences throughout; no packing or padding of captions, headings, table cells, or CTA text.
- The required sheet outline headings, vendor names, comparison table, metadata, slug, and internal service link are unchanged.
- All verified prices and facts are preserved: BILL $49/$65/$89 and custom Enterprise; Ramp free core, $15 per user/month for Plus plus platform fee, $0.59 ACH fee; Tipalti AP plans from $99/month, 200+ countries and territories, 120 currencies, 50+ payment methods; Medius quote-only AP packages, 100+ ERP links, 8-12 week go-live; DocuWare quote-only, paper/email/XML capture.
- The illustrative example stays labeled "This is a made-up example, not a vendor result." and keeps the same 800 bills, four minutes, 53 hours, and 18 hours numbers.
- No em dashes, en dashes, curly quotes, inline bold labels, or chat residue.
- Humanizer gate metrics on the final file: prose words 1,157; sentences 104; average sentence length 11.12; estimated Flesch-Kincaid grade 3.26; long sentences over 25 words: 0.
- Read every section in order (28 headings) for plain-language clarity; no unreviewed sections.
