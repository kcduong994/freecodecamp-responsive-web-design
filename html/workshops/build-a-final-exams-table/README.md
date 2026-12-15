# Workshop 12 — Build a Final Exams Table

> **Curriculum:** [freeCodeCamp — Responsive Web Design V9](https://www.freecodecamp.org/learn/responsive-web-design-v9/)
> **Area:** HTML → Forms and Tables
> **Activity:** [Build a Final Exams Table](https://www.freecodecamp.org/learn/responsive-web-design-v9/workshop-final-exams-table/step-1)
> **Evidence:** Final Step 10 screenshot shows “Congratulations. Your code passes.” and **100% complete (10/10 steps)**.
> **Status:** Completed on freeCodeCamp. The supplied HTML ends after `</tbody>`; the footer and closing document tags are restored from the visible final code and document structure. Trailing whitespace is removed. No independent official checker retest is claimed.

## Objective / Mục tiêu

Represent tabular data with native HTML: a caption, column headings, five student records and a summary row. Understand how row groups, header cells, data cells and a spanning cell define a consistent three-column grid. This is a static table, not a spreadsheet calculation engine.

## Files

- [index.html](./index.html) — completed HTML with the screenshot-supported ending restored.
- [README.md](./README.md) — objective, data, structure and verification notes.
- [REVIEW.md](./REVIEW.md) — technical explanation, vocabulary, debugging and unanswered self-assessment.

## Document structure

```text
body
└── table
    ├── caption: Calculus Final Exam Grades
    ├── thead
    │   └── tr: th + th + th
    ├── tbody
    │   └── 5 × tr: td + td + td
    └── tfoot
        └── tr: td[colspan=2] + td
```

There is one table, one caption, three row groups, seven rows, three header cells and seventeen data cells. The footer has two actual cells occupying three logical column positions.

## Data and arithmetic check

| Last Name | First Name | Grade |
| --- | --- | ---: |
| Davis | Alex | 54 |
| Doe | Samantha | 92 |
| Rodriguez | Marcus | 88 |
| Thompson | Jane | 77 |
| Williams | Natalie | 83 |
| **Average Grade** | | **78.8** |

Sum = 394; count = 5; arithmetic mean = 394 / 5 = 78.8. The Markdown table above is a data summary; the actual HTML uses `colspan="2"` for the average label. The value is hard-coded in HTML and will not recalculate when a grade changes.

## How to inspect locally

Open `index.html` directly in a browser; no server, external assets, CSS or JavaScript are required. Confirm the caption, three headings, five records and average row. Use Developer Tools → Elements to inspect the explicit `thead`, `tbody`, `tfoot` and `colspan` attribute. The browser's default table styling may have no visible borders; this is not a missing-data error. See [REVIEW.md](./REVIEW.md) for read-only Console inspection and arithmetic checks.

## Evidence and production limitations

The original Step 10 screenshot establishes exercise completion. The local reconstruction was checked for structure and arithmetic, not independently submitted to the official checker or audited in a browser or screen reader. No custom styling, automatic calculations, sorting, filtering, pagination or responsive table treatment is implemented. Explicit `scope`, `rowspan`, CSS and JavaScript are optional extensions, not part of the archived exercise.

Continue to the [conceptual review](./REVIEW.md) and [cumulative review](../../../RWD_REVIEW.md).
