# Lab 08 — Build a Book Catalog Table

> **Curriculum:** [freeCodeCamp — Responsive Web Design V9](https://www.freecodecamp.org/learn/responsive-web-design-v9/)
> **Area:** HTML → Forms and Tables
> **Activity:** [Build a Book Catalog Table](https://www.freecodecamp.org/learn/responsive-web-design-v9/lab-book-catalog-table/build-a-book-catalog-table)
> **Evidence:** Final screenshot shows “Congratulations. Your code passes.” and **100% complete (13/13 checks)**.
> **Status:** Completed on freeCodeCamp. The local edition preserves the learner's table structure and replaces placeholder cell contents with meaningful book records. No independent official checker retest is claimed.

## Objective / Mục tiêu

Build a native HTML data table independently after Workshop 12. Use four column headers, at least five book records and one summary row. Understand the relationship between row groups, header cells, data cells and a cell spanning all four columns.

## Files

- [index.html](./index.html) — revised, browser-openable HTML.
- [README.md](./README.md) — objective, structure, book data and verification notes.
- [REVIEW.md](./REVIEW.md) — technical explanation, vocabulary, debugging and unanswered self-assessment.

## Document structure

```text
html[lang=en]
├── head: meta charset, meta viewport, title
└── body
    └── table
        ├── thead
        │   └── tr: th + th + th + th
        ├── tbody
        │   └── 5 × tr: td + td + td + td
        └── tfoot
            └── tr: td[colspan=4]
```

There is one table, three row groups, seven rows, four header cells and twenty-one data cells. The header gives the four field names in the required order. The footer contains one actual cell occupying four logical column positions.

## Data and count check

| Title | Author | Genre | Publication Year |
| --- | --- | --- | ---: |
| Coastal Dynamics (Version 1.2) | Judith Bosboom and Marcel J. F. Stive | Coastal Engineering | 2023 |
| Complex Coastal Systems | Jill H. Slinger, Susan Taljaard and Floortje M. d’Hont (eds.) | Coastal Management | 2022 |
| Numerical Methods for Ordinary Differential Equations | C. Vuik, F. J. Vermolen, M. B. van Gijzen and M. J. Vuik | Numerical Analysis | 2023 |
| Clean Code | Robert C. Martin | Software Engineering | 2008 |
| English Collocations in Use Advanced (2nd edition) | Felicity O’Dell and Michael McCarthy | Language Learning | 2017 |

**Total Books: 5**

The twenty placeholder values (`information1` to `information20`) are replaced by five book records. Publication Year refers to the selected edition or version. The real book metadata is based on the corresponding [Coastal Dynamics](https://doi.org/10.5074/T.2021.001), [Complex Coastal Systems](https://doi.org/10.34641/mg.32), [Numerical Methods for Ordinary Differential Equations](https://doi.org/10.5074/T.2023.001), [Clean Code](https://www.pearson.com/en-us/subject-catalog/p/redirected-product/P200000009044/9780132350884) and [English Collocations in Use Advanced](https://www.cambridge.org/9781316629956) references. The catalogue uses subject categories for Genre and identifies the editors of the edited volume.

The footer's text is static. When a sixth book is added, the total must be updated to 6 while the column span remains 4.

## How to inspect locally

Open `index.html` directly in a browser. No development server, external assets, CSS or JavaScript are required. Confirm the four headings, five records, and footer with the expected count. Use Developer Tools → Elements to inspect `thead`, `tbody`, `tfoot`, and `colspan="4"`. The default browser presentation may omit visible table borders. See [REVIEW.md](./REVIEW.md) for read-only Console inspection and the acceptance matrix.

## Evidence and production limitations

The learner's original submission passed all thirteen freeCodeCamp checks. The revised HTML retains the structure and has been checked against the thirteen supplied structural conditions. The official checker and browser accessibility audit have not been rerun for this edition. Automatic counting, sorting, filtering, responsive table styling, visible `caption` and explicit header `scope` remain extensions.

Continue to the [conceptual review](./REVIEW.md) and [cumulative review](../../../RWD_REVIEW.md).
