# Handoff — Bonding in Dentistry (2027-01-01)

Read `CLAUDE.md` first. This note records where the work stands so the next session can pick it up. Replace it at the next handoff; don't append to it.

## Repository state
- `main` and `claude/fervent-cori-cjbmsv` are identical (last commit `a696ab7`, "CLAUDE.md: pull main before editing"). Nothing is uncommitted.
- Latest build: `output/Bonding_in_Dentistry_updated_2026-12.docx` / `.md`, built 2026-12-15. It is current with `manuscript/`. A 262-page PDF of it, plus the docx, is in Google Drive in the folder "Bonding in Dentistry — book (2026-12)".
- Another session works on `main` too (it added `sources/adhesion_chapter_master.md` and 12 papers from 2026 to Ch 6, 8–12 and 22). **Fetch and fast-forward from `origin/main` before editing** (CLAUDE.md rule, 2026-12-15).

## Review status by chapter (`reviews/chNN_review.md`)
Approved rows are marked `Y — Done <date>` in the Approve column.
- **Ch 1–9, 16–27:** review loop done; the major findings the author approved are applied. Ch 25 had only consistency items applied.
- **Ch 10–14:** review loop done, but **no findings have been applied yet**. Open major rows: Ch 11 (12), Ch 12 (20), Ch 13 (9), Ch 14 (5). Ch 10 shows none. Next step: `/apply-review NN`. The author has no Y marks, so ask which to apply; every time so far they chose "Critical + major".
- **Ch 15:** review loop done 2027-01-01; no findings applied yet beyond 3 safe fixes. Open major rows: 6. Next step: `/apply-review 15`. These 3 small text fixes are not in the 2026-12 build.
- A few rows still count as open majors in Ch 1, 17, 23, 25 and 27. They were deliberately left for the author, or were fixed as SAFE edits without a Done mark. Check each before acting.

## Quintessence AI (QAI) work
- **Part I (Ch 1–8):** the author's 49 QAI edits and 77 new references are in the master (2026-11-26). There are **33 inline conflict tables** headed `> **UNVERIFIED — Major/Minor conflict (Cn).**` (9 major, 24 minor), and they show in the built book. When the author decides a conflict, change the text as decided and delete its table. Details are in each chapter's change log, section "QAI update 2026-11-26".
- Three Minor grades could go either way: Ch 6 C3, Ch 7 C1 and Ch 8 C1.
- Also added: Ch 15 (Pfister 2023), Ch 17 (da Silva 2024) and Ch 18 (Gardell 2021, Aziz 2023), from the author's 3-question comparison.
- Not done: QAI question 3 (bulk-fill vs incremental, Ch 13), because the quota ran out. `output/QUINTESSENCE_QUESTIONS.md` has 17 open questions. This session can't use QAI: the site needs the author's login, and Remote Control from the Mac never offered a folder to cloud sessions.

## Open items worth knowing
- `output/AUTHOR_ACTION_ITEMS.md` holds every open decision. Its reference numbers for Ch 1–8 are **out of date**: the QAI renumbering happened after they were written.
- Ch 8 box/takeaway still calls chlorhexidine "a reasonable low-cost adjunct". Ch 26 was aligned to ref 8 (no routine use for bond longevity). The author was offered a matching change for Ch 8 and hasn't answered.
- Ch 9, 17, 21 and 24 each have a figure that needs redrawing. The captions were corrected; the images were not.
- The "aged bond strength correlated better with 5-year retention" wording (Ch 1, 7, 8, 27; PMID 20006379) rests on a full-text copy from a third-party site. Check it against the publisher's PDF.
- Ch 6 (selective etching): the author's Google Doc version is older than the master. The master is current.
- Proof-stage items (article numbers, epub-only refs) are listed per chapter in AUTHOR_ACTION_ITEMS.

## Zotero
- Library of user 22771579: parent collection "Bonding in Dentistry — book references", with 27 chapter subcollections and 403 unique items (510 chapter assignments). 397 items have full author lists from PubMed, with PMIDs in Extra.
- **Not yet in Zotero:** the 12 papers from 2026 that the other session added to Ch 6, 8–12 and 22 on 2026-12-15 (the upload was on 2026-11-29). Compare each chapter's reference list with its collection before adding.
- The upload scripts lived in the old container's scratchpad and are gone. Rewrite them if needed; the approach was to parse the Vancouver entries, then run PubMed esearch/efetch for authors, then batch POST to the Zotero API.

## Environment (personal environment "اساسيات")
- Network secret: a Zotero API key with **write** access for `api.zotero.org` (header `Zotero-API-Key`). It is injected by the proxy; scripts should send `proxy-injected` as the value.
- Allowed hosts: `quintessence-ai.com` and `eutils.ncbi.nlm.nih.gov` (PubMed E-utilities, for bulk reference checks).
- Build: pandoc is installed. The build script was in the old scratchpad and must be rewritten. It concatenates front matter and Ch 1–27, strips the `*Mon D, YYYY · @…*` date stamps, and inserts an OpenXML page break before Contents, each Part heading, each chapter and the Glossary. Then it runs `pandoc … --toc --toc-depth=1 --resource-path=manuscript`. Check that the structure matches the previous build (`^# ` lines and page breaks).
- Citation check: for each chapter, expand ranges and check that first appearances run 1..n and match the count of the reference list. The old `citecheck.py` is gone; rewrite it (about 20 lines).
