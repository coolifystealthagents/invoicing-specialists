# Blader Humanizer audit: vendor-invoice-management (2026-12-16)

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Passes run in order: humanize, audit, final_fix.

## What was marked on the full pre-edit draft (before.md)
- Humanizer §12 (overused AI word): "key facts" used the banned adjective "key".
- Humanizer §voice/owner simplicity rule: formal "It is" and "does not" forms where a casual contraction sounds more natural.
- Checked the full draft for §1 not-X-but-Y contrasts, §2 one-line closers, §4 staged openers, §6 forced triads, §8 dashes, §12 stock words, §13 inflated significance, §15 shallow -ing phrases, §19 bold labels, §21 curly quotes and §22 chatbot residue. None were found.
- Rhythm check: every body paragraph already had 2-3 short sentences; no em or en dashes, no bold labels, and no raw markdown tables.

## Final-fix edits applied to the article
- Rewrote "The software reads the bill and pulls key facts." to "The software reads the bill and finds the main facts." The bill-reading claim is unchanged and the banned word "key" is gone.
- Changed "It is an add-on, so you need no new systems." to "It's an add-on, so you need no new systems." The add-on and no-new-systems claims are unchanged.
- Changed "An exception is any bill that does not match or lacks proof." to "An exception is any bill that doesn't match or lacks proof." The exception definition is unchanged.
- Frontmatter, headings, link targets, official source claims, examples, dates and all required sections were left unchanged.

## Verification after final_fix
- Every H2 and H3 heading reviewed in order (21 headings); unreviewed_sections empty.
- All facts, definitions, examples, links and source claims are preserved.
- humanizer_gate.metrics: {"words": 1205, "sentences": 134, "average_sentence_words": 8.99, "estimated_grade": 3.47, "long_sentences": 0}
- Paragraph check: 47 body prose blocks, all 2-3 sentences (sentence counts 2-3).
- Final SHA256: 15e5bf8e2599b5446a4f2173d679d366247408ddc449d8558cf1fab24910b9b7
