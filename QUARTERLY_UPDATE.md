# Quarterly literature update — procedure

Runs every 3 months (scheduled task). Last completed update: **2026-11-17** (full audit of all 27 chapters).

## Inputs
- Chapters: `manuscript/chNN.md`; front matter `manuscript/00_front_matter.md`; figures `manuscript/figures/`.
- Rules for editing: `manuscript/UPDATE_BRIEF.md` (style, Vancouver format, verification rules, change-log format).
- Open items: `output/AUTHOR_ACTION_ITEMS.md`.

## Steps
1. Read the "Last completed update" date above = START. Today = END.
2. Split the 27 chapters across ~9 parallel subagents (3 chapters each). Each agent, following UPDATE_BRIEF.md:
   a. Completes every reference still marked "Epub ahead of print" or missing article number/pages, using PubMed.
   b. Searches PubMed (date range START–END) for new systematic reviews, meta-analyses, RCTs, long-term clinical
      studies, guidelines, and retractions/corrections relevant to the chapter. Adds only significant, PubMed-verified
      papers (0–4 per chapter is normal; zero is fine), corrects any statement the new evidence contradicts, renumbers.
   c. Checks whether any cited paper was retracted or corrected (PubMed "Retracted Publication"/"Erratum" links).
   d. Appends a dated section to `manuscript/changes/chNN_changes.md` (do not overwrite earlier sections).
3. Verify: in every chapter, citations run 1..n in order of first appearance and match the reference list; all
   `![](figures/...)` lines are intact.
4. Rebuild outputs: concatenate front matter + chapters (strip draft date stamps, page break before each Chapter/Part),
   `pandoc ... --toc --toc-depth=1 --resource-path=manuscript` → `output/Bonding_in_Dentistry_updated_<YYYY-MM>.docx`,
   and a change-log docx of this quarter's sections only → `output/Bonding_in_Dentistry_change_log_<YYYY-MM>.docx`.
5. Update `output/AUTHOR_ACTION_ITEMS.md` (remove resolved items, add new ones) and set "Last completed update" above to END.
6. Commit and push to a new branch `quarterly-update-<YYYY-MM>`. No pull request unless the author asks.
7. Report to the author in English: counts per chapter (completed epubs, new refs, text changes, retractions),
   the most important clinical changes, and open decisions.
