# Humanizer audit: invoice-processing-automation

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Passes run: humanize, audit, final_fix
Source reviewed: publishing/articles/invoice-processing-automation.md (frontmatter and all 37 Markdown headings)
Pre-edit copy: publishing/humanizer/invoice-processing-automation.before.md

## Tells found and fixed

- **Split contrast in the payments section.** "Faster approval does not mean paying early. It means paying on the right date with less chase work. That helps you keep good terms with sellers." used a not-X/it-means-Y pattern. Replaced with two direct sentences: faster approval lets you pay on the right date with less chase work, and you keep good terms without paying early.
- **Split contrast after the illustrative example.** "That is not a promise of savings. It shows how to judge a tool for your own firm." argued with a point no one made. Rewritten to state the real limit: results vary by bill type and team, and readers should track their own time before and after switching.
- **Negative contrast in the e-invoice subsection.** "Some sellers send bills as data files, not paper or PDFs." was flattened to "instead of paper or PDFs" while keeping the same claim.
- **Dense paragraph in workflow rules.** The paragraph had four sentences, above the owner limit of three. Merged the two examples into one sentence: "Small bills may go to a team lead, while large bills may need two approvals." The rule examples and all facts are unchanged.
- **Overstated quantity in billing tools.** "Half of billing work sits on the sales side." was unsupported by the cited sources. Changed to "Some billing work sits on the sales side." without adding a claim.

## Checks on the final text

- Paragraph shape: every body paragraph has 2 or 3 sentences. Captions, headings, and FAQ items were not padded.
- No em dashes or en dashes, no forced triads, no bold-label lists, no chatbot residue, no inflated claims.
- Headings follow the sheet outline and name the section contents. Sentence case is kept except for the exact sheet heading "Benefits for Businesses in 2025".
- All factual claims, vendor names, the IRS recordkeeping summary, the illustrative example labeled as made up, the internal link to https://invoicingspecialists.com/services/invoice-draft-preparation, and all six FAQ answers are preserved.
- Sources were checked in December 2026 on Nintex, the IRS recordkeeping page, BILL, Zoho Invoice, and Wave. The illustrative time example uses 80 bills a month and 6, 2, and 8 minutes per bill and is labeled illustrative in the article; it is not presented as a measured result.
- Metrics from humanizer_gate.metrics on the final file: words 2671, sentences 263, average sentence words 10.16, estimated grade 3.65, zero sentences over 25 words.
- Plain-language review: every section was read for clarity and plain wording. No unreviewed sections.
