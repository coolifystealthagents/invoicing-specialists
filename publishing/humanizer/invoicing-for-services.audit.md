# Blader Humanizer audit: invoicing-for-services (2026-12-15)

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Passes run in order: humanize, audit, final_fix.

## What was marked on the full pre-edit draft (before.md)
- AI tell 1 (not-X-but-Y): "It is not just a bill maker." and "Read the fee page, not just the pricing table."
- AI tell 4/12 (staged wording and stock phrasing): "The key word is simple." and "with quiet ease".
- AI tell 15/voice (plain-language owner rule, December 8): only one contraction in 5,223 words; many formal "do not / does not / it is / that is / you will / you are" forms where a casual contraction is natural.
- Rhythm check: paragraphs were already 2-3 sentences each; no em/en dashes, no curly quotes, no bold labels, no chatbot residue, no forced triads found.

## Final-fix edits applied to the article
- Rewrote "It is not just a bill maker. Its pricing page also lists payroll through Gusto as an add-on." to "It also handles bookkeeping. Its pricing page also lists payroll through Gusto as an add-on." Kept the Gusto payroll add-on claim and the Xero bookkeeping point.
- Rewrote "They can also make a wrong guess with quiet ease." to "They can also make a wrong guess without warning." Same review warning, plainer words.
- Removed the staged opener "The key word is simple." and kept "A portal should be easy for a client to open and use."
- Rewrote "Read the fee page, not just the pricing table." to "Read the full fee page along with the pricing table." Kept the instruction to check fees and pricing.
- Added 25 natural contractions across 26 changed lines: do not -> don't, does not -> doesn't, is not -> isn't, are not -> aren't, will not -> won't, that is -> that's, it is -> it's, you will -> you'll, you are -> you're. Frontmatter, headings, link targets, table cells, prices, plan limits, card fees, dates, and source URLs were not changed by these replacements (verified by line diff).

## Verification after final_fix
- Every H2 and H3 heading reviewed in order (48 headings); unreviewed_sections empty.
- All facts, prices, plan caps, fee percentages, examples, links and the comparison table are preserved.
- humanizer_gate.metrics: {"words": 5192, "sentences": 521, "average_sentence_words": 9.97, "estimated_grade": 3.24, "long_sentences": 0}
- Paragraph check: 189 body prose blocks, all 2-3 sentences.
- Final SHA256: d61cd3370d197a6e253a826eb72e3e38d43295eae2a08cbd9b94fb3e1f297def

## Post-Humanizer keyword-coverage check
- Added the secondary phrase "billing software" by combining the overview sentences: "It covers common billing problems and what good billing software can do." and "It compares popular invoicing software with real source links."
- Facts, links, headings and structure are unchanged. Post-edit metrics: {"words": 5192, "sentences": 520, "average_sentence_words": 9.98, "estimated_grade": 3.26, "long_sentences": 0}. Final_sha256 regenerated after this edit.
