---
description: Rebuild the Bonding in Dentistry manuscript (md + docx) and check it.
---

1. Build exactly as in step 4 of `QUARTERLY_UPDATE.md`: concatenate `manuscript/00_front_matter.md` and `manuscript/ch01.md`…`ch27.md` (strip draft date stamps, page break before each Chapter/Part), then run pandoc with `--toc --toc-depth=1 --resource-path=manuscript` to write `output/Bonding_in_Dentistry_updated_<YYYY-MM>.docx` and the matching `.md`.
2. Check: all 27 chapters present in order, every figure resolved (no missing-image warnings from pandoc), table of contents generated.
3. Commit the new outputs and report the file names to the author in English.
