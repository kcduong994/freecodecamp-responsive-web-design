# Workshop 13 — Build a Tech Conference Schedule Table

> **Curriculum:** [freeCodeCamp — Responsive Web Design V9](https://www.freecodecamp.org/learn/responsive-web-design-v9/)
> **Area:** HTML → Accessibility (accessible data tables)
> **Activity:** [Build a Tech Conference Schedule Table](https://www.freecodecamp.org/learn/responsive-web-design-v9/workshop-tech-conference-schedule/step-1)
> **Evidence:** The learner supplied the complete final HTML and the Step 14 screenshot showing **100% complete**, a passing result and the Submit and continue button.
> **Status:** **14/14 steps (100%)**. The archive preserves the submitted HTML. No independent official checker retest or assistive-technology audit is claimed.

## Objective / Mục tiêu

Build a native conference timetable with three parallel tracks and six time slots. Use a meaningful table caption, distinct column and row headers with explicit `scope` attributes, and shared break cells that span three tracks. Understand why semantic header associations matter to users who do not perceive the entire visual grid at once.

## Files

- [index.html](./index.html) — original, browser-openable HTML.
- [README.md](./README.md) — objectives, structure, expected schedule and verification.
- [REVIEW.md](./REVIEW.md) — conceptual review, British English IPA, common errors and unanswered self-assessment.

## Document structure

```text
html[lang=en]
├── head
│   ├── meta[charset=UTF-8]
│   └── title
└── body
    ├── h1
    └── table
        ├── caption
        ├── thead
        │   └── tr → 4 th[scope=col]
        └── tbody
            ├── tr → th[scope=row] + 3 td (9:00 AM)
            ├── tr → th[scope=row] + 3 td (10:00 AM)
            ├── tr → th[scope=row] + td[colspan=3] (11:00 AM)
            ├── tr → th[scope=row] + 3 td (11:30 AM)
            ├── tr → th[scope=row] + td[colspan=3] (12:30 PM)
            └── tr → th[scope=row] + 3 td (2:00 PM)
```

## Schedule and structure

| Time | Track A | Track B | Track C |
| --- | --- | --- | --- |
| 9:00 AM | Keynote: Tech Future | Intro to Web Dev | UX for All |
| 10:00 AM | Accessibility Deep Dive | CSS for Beginners | Inclusive Design Principles |
| 11:00 AM | Break (shared) | ← same cell | ← same cell |
| 11:30 AM | AR/VR in Education | JavaScript Fundamentals | Design Systems at Scale |
| 12:30 PM | Lunch Break (shared) | ← same cell | ← same cell |
| 2:00 PM | Voice UI Workshop | Git & GitHub Essentials | Color & Contrast in UI |

The arrows in this Markdown illustration indicate one merged HTML data cell, not separate values.

| Structural property | Expected count |
| --- | ---: |
| Tables / captions | 1 / 1 |
| Header rows / body rows | 1 / 6 |
| Logical columns in every row | 4 |
| Column header cells | 4 |
| Row header cells | 6 |
| Data cells | 14 |
| Merged data cells (span 3) | 2 |
| Actual cells (all rows) | 24 |
| Logical grid positions (all rows) | 28 |

## How to inspect locally

Open `index.html` in a browser, or use VS Code with a browser preview. No local server, Node.js, CSS, JavaScript, external assets or API is required.

1. Confirm the page heading and the caption are visible and distinct.
2. Inspect the table in Developer Tools → Elements; confirm the two row groups and all header scopes.
3. Compare the two shared breaks with ordinary three-cell session rows.
4. Use the browser accessibility inspector to examine the table and the header roles. If available, navigate with a screen reader in table-reading mode and check that the session context is conveyed.
5. At a narrow viewport or high zoom inspect possible overflow; this HTML-only lesson does not implement a responsive scrolling wrapper.

## Evidence and limitations

The final screenshot shows the learner's original code passed Step 14, with 100% completion. The archived source was inspected locally for tag nesting, header scopes, six times, all session text and column spans. The official freeCodeCamp checker was not independently rerun; no independent browser, screen-reader, WCAG conformance or responsive-layout audit was performed. The schedule is static, and the year 2025 is retained as supplied by the exercise. It has no filters, scheduling logic or interactive controls.

Previous connections: [Workshop 12 — Final Exams Table](../build-a-final-exams-table/), [Lab 08 — Book Catalog Table](../../labs/build-a-book-catalog-table/). Continue to the [conceptual review](./REVIEW.md) and [cumulative review](../../../RWD_REVIEW.md).
