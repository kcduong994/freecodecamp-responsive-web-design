# Lab 08 — Build a Book Catalog Table

> **Curriculum:** [freeCodeCamp Responsive Web Design V9](https://www.freecodecamp.org/learn/responsive-web-design-v9/)
> **Area:** HTML → Forms and Tables
> **Activity:** [Build a Book Catalog Table](https://www.freecodecamp.org/learn/responsive-web-design-v9/lab-book-catalog-table/build-a-book-catalog-table)
> **Evidence:** The learner supplied the full HTML and a final screenshot of 13/13 passing checks (100%).
> **Status:** Completed by the learner. The revised archive has been structurally checked separately and has not been resubmitted to freeCodeCamp.

## Objective / Mục tiêu

Build a static catalogue with one header row, five complete book records and a footer covering all four columns. Practise organising a consistent data schema independently after Workshop 12.

## Files

- [index.html](./index.html) — standalone HTML.
- [README.md](./README.md) — activity, structure and verification.
- [REVIEW.md](./REVIEW.md) — acceptance matrix, vocabulary, pitfalls and unanswered questions.

## Structure

| Group | Rows | Actual cells | Logical columns |
| --- | ---: | ---: | ---: |
| `thead` | 1 | 4 header cells | 4 |
| `tbody` | 5 | 20 data cells | 4 per row |
| `tfoot` | 1 | 1 data cell | 4 via `colspan` |
| Total | 7 | 25 | 4 |

Column order is Title, Author, Genre, Publication Year. The total reads `Total Books: 5`; the footer has a single `td colspan="4"`.

## Revision and sources

All twenty placeholder cells in the learner's passing submission have been replaced with real bibliographic metadata. The selection reflects coastal engineering, numerical analysis, software engineering and English learning. The publication year identifies the selected edition or version; it does not necessarily indicate the first edition. Genre labels are editorial subject categories.

- [Coastal Dynamics](https://doi.org/10.5074/T.2021.001) — version 1.2 (2023), title and colophon.
- [Complex Coastal Systems](https://doi.org/10.34641/mg.32) — TU Delft OPEN (2022); the named contributors are editors.
- [Numerical Methods for Ordinary Differential Equations](https://doi.org/10.5074/T.2023.001) — TU Delft Open (2023), title and copyright page.
- [Clean Code](https://www.pearson.com/en-us/subject-catalog/p/redirected-product/P200000009044/9780132350884) — Pearson publication date 2008.
- [English Collocations in Use Advanced](https://www.cambridge.org/9781316629956) — second edition (2017), title and copyright page.

Only bibliographic text is included; no book files or content are redistributed. The required markup and labels are preserved. Whitespace is normalised. No CSS, JavaScript, catalogue storage, search or automatic counting is implemented.

## Verification and local inspection

Open `index.html` directly in a browser or with Live Server. Check the four headings, five records and single footer. Inspect the DOM in Developer Tools; count the actual cells and examine the footer's column span. Viewport metadata does not guarantee that a wide table fits every screen.

The original freeCodeCamp result is confirmed by the learner's screenshot. The revised markup is checked against the 13 supplied conditions using an HTML parser; the official checker, screen-reader checks and cross-browser layout have not been independently run for the revision.

Continue with [REVIEW.md](./REVIEW.md) and the [cumulative review](../../RWD_REVIEW.md).
