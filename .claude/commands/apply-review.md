---
description: Apply only the author-approved findings from reviews/chNN_review.md to a chapter.
argument-hint: <chapter number, e.g. 09>
---

Apply the approved review findings for chapter **$ARGUMENTS**.

1. Read `CLAUDE.md`, `manuscript/UPDATE_BRIEF.md`, `reviews/ch$ARGUMENTS_review.md`, `manuscript/ch$ARGUMENTS.md` and its change log.
2. Apply **only** findings marked `Y` in the Approve column. Skip anything unmarked or marked `N`. If the author wrote a comment on a finding, follow the comment.
3. Re-confirm each source on PubMed before changing text. Never invent references or numbers; if a fix cannot be confirmed, list it as **UNVERIFIED** in the change log instead.
4. Renumber citations in order of first appearance and check them against the reference list. Keep every `![](figures/...)` line where it is.
5. Append a dated section "Review YYYY-MM-DD" to `manuscript/changes/ch$ARGUMENTS_changes.md` in the (a)–(e) format. Mark applied findings `Done` in the review file. Remove resolved items from `output/AUTHOR_ACTION_ITEMS.md`.
6. Commit with a message naming the chapter and the findings applied. Report to the author in English.
