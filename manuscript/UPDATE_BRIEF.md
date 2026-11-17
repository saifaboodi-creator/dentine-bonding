# Update brief (shared by all chapter agents)

Book: *Bonding in Dentistry* (Saad Saif), 27 chapters, Markdown converted from the PDF draft (Nov 2026). Today is 2026-11-17.
Each chapter lives in `manuscript/chNN.md`; figures in `manuscript/figures/` (keep every `![](figures/...)` line exactly where it is).

## Task per chapter
1. **Clean conversion artefacts** (do not change wording): join headings split over two lines
   (e.g. `# Chapter 2 — Enamel and Dentin as Bonding` + `# Substrates` → one heading); turn
   pipe-separated rows into proper Markdown tables (header row + `|---|` separator; repair cells broken across
   lines); make learning objectives / takeaways bullet lists; separate any paragraph that got glued to
   the end of the reference list (e.g. "Acknowledgement."); keep `## References` as a numbered list;
   keep any trailing `# Part ...` title at the end of the file.
2. **Audit every existing reference** with PubMed tools (`mcp__PubMed__lookup_article_by_citation`,
   `search_articles`, `get_article_metadata` — load via ToolSearch `select:...`). Check authors, title,
   journal abbreviation, year, volume(issue), pages, DOI. Fix errors. Any "Epub ahead of print" item that now
   has volume/issue/pages → complete it. If a reference cannot be found at all, do NOT delete it silently:
   flag it in the change log as "UNVERIFIED" (and if it looks fabricated, say so and replace/remove its claim
   only if a verified source supports an alternative).
3. **Add new evidence (2025–2026)**: search PubMed (and `mcp__Consensus__search` if useful) for systematic
   reviews, meta-analyses, RCTs/long-term clinical studies, and major consensus statements relevant to the
   chapter's topics that are NOT already cited. Add the most important ones (typically 2–5 per chapter,
   more only if truly significant) by writing new or revised sentences — mainly in "Evidence & controversies",
   and in core sections/clinical box/takeaways only if the new evidence changes the message. Correct any
   statement the new evidence contradicts.
   - Only cite papers you verified in PubMed (real PMID/DOI). Never invent references, numbers, or results;
     state results only as given in the abstract. Name the study type (SR/MA, RCT, in-vitro) per book convention.
4. **Renumber** citations in order of first appearance in the text; update every in-text bracket `[n]`,
   `[n,m]`, `[n–m]` and the list. Vancouver style: up to six authors then "et al.", abbreviated journal,
   `Year;Vol(Issue):pages. doi:...`; online-only → "Epub ahead of print."
5. **Style**: US spelling, mechanism-based adhesive names (no "generations"), chemistry not brands, the
   book's plain clinician-researcher voice, no AI-sounding filler. Keep length roughly the same (+ new evidence).
6. **Change log** `manuscript/changes/chNN_changes.md`: (a) formatting fixes (one line), (b) reference
   corrections table: old → new, with PMID, (c) new references added with PMID/DOI and the sentence they
   support, (d) text changes (old → new), (e) UNVERIFIED items needing the author's attention.

Edit only your own chapter files. Do not run git.
