---
description: Review a chapter in rounds — fix only safe, source-confirmed errors, re-review — until no critical or major findings remain (max 3 rounds). Every change is logged for the author.
argument-hint: <chapter number, e.g. 09>
---

Run a review loop on chapter **$ARGUMENTS** (`manuscript/ch$ARGUMENTS.md`). Follow `CLAUDE.md` and `manuscript/UPDATE_BRIEF.md`.

## Stop condition
Stop when a fresh review round finds **no critical or major findings**, or after **3 rounds**, whichever comes first.

## Each round
1. **Review.** Do exactly what `/review-chapter $ARGUMENTS` does (three independent parallel checkers, then the false-positive filter). Save the round's findings in `reviews/ch$ARGUMENTS_review.md` under "## Round N".
2. **Fix only safe items** — corrections that make the text match its own source, with no judgement about content:
   - wrong reference details (authors, title, journal, year, volume, issue, pages, DOI) → correct them from PubMed;
   - an "Epub ahead of print" item that now has volume/pages → complete it;
   - a number or result that differs from the cited abstract → change it to what the abstract says;
   - a wrong study-type label → correct it from the abstract;
   - a number that differs between text, table, clinical box and takeaways, where the source settles which is right → make them consistent.
3. **Do not fix — leave for the author** (mark "Author decision" in the review file): rewording overstatement, adding, replacing or removing references or content, brand-name decisions, retracted papers, changes of scope, structure or conclusions, or anything where two readings are reasonable. A claim that cannot be confirmed goes to section (e) of the change log as **UNVERIFIED**; do not delete it.
4. After fixing: citations must run 1..n in order of first appearance and match the reference list; all `![](figures/...)` lines intact.
5. Log every fix in the review file (finding number, old text, new text, PMID) and append a dated section "Review loop YYYY-MM-DD" to `manuscript/changes/ch$ARGUMENTS_changes.md` in the usual (a)–(e) format. Commit the round: `Review loop ch $ARGUMENTS, round N: <k> fixes`.

## End
- Add the remaining "Author decision" items for this chapter to `output/AUTHOR_ACTION_ITEMS.md`.
- Report to the author in English: rounds run, why it stopped, fixes made (count by type), UNVERIFIED items, and the "Author decision" list. Then use `/apply-review $ARGUMENTS` for the ones the author approves.
