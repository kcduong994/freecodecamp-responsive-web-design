# Certification Project 01 — Build a Survey Form

> **Curriculum:** [freeCodeCamp — Responsive Web Design V9](https://www.freecodecamp.org/learn/responsive-web-design-v9/)
> **Area:** HTML → Forms and Tables
> **Activity:** [Build a Survey Form](https://www.freecodecamp.org/learn/responsive-web-design-v9/lab-survey-form/build-a-survey-form)
> **Evidence:** The learner supplied the full HTML and a final passing screenshot (44 checks; Submit and continue available).
> **Status:** Completed on freeCodeCamp. The local edition preserves the required IDs and input types while replacing placeholder content with a coastal-engineering survey. No independent official checker retest is claimed.

## Objective / Mục tiêu

Design a native HTML survey independently after Workshop 11. Collect structured background information and research interests using required inputs, numeric constraints, a dropdown, radio buttons, checkboxes, comments and a submit button. Understand the difference between browser-side validation, accessible labeling and the representation of submitted data.

## Files
- [index.html](./index.html) — revised, browser-openable HTML.
- [README.md](./README.md) — objective, structure, field definitions and verification notes.
- [REVIEW.md](./REVIEW.md) — technical explanation, vocabulary, debugging and unanswered self-assessment.

## Document structure

```text
html[lang=en]
├── head: meta charset, meta viewport, title
└── body
    ├── header: h1#title, p#description
    └── main
        └── form#survey-form
            ├── fieldset: legend, name, email, number
            ├── fieldset: legend, label, select#dropdown
            ├── fieldset: legend, 3 labeled radio buttons
            ├── fieldset: legend, 4 labeled checkboxes
            ├── label, textarea#comments
            └── button#submit
```

There is one form with four fieldsets, ten inputs, one select with four usable options (plus a disabled prompt), one textarea and one submit button. Each control that accepts a response has an associated label. The submit button is named by its own visible text.

## Survey data and constraint check

| Field | Submitted name | Type / choices | Constraint |
| --- | --- | --- | --- |
| Full name | `full-name` | text | Required |
| Email address | `email` | email | Required, native email syntax |
| Experience (years) | `experience` | number | Required, 0–50 inclusive, step 1 |
| Professional role | `role` | select | Optional, four roles |
| Primary modeling interest | `modeling-interest` | radio | Optional, one of three |
| Research topics | `topics` | checkbox | Optional, any of four |
| Additional comments | `comments` | textarea | Optional, multiline |

The original placeholders are replaced with meaningful questions and machine-readable values. The number range is changed from 0–9 to 0–50 to describe years of experience; the original required constraint is retained. These are illustrative learning choices, not a validated professional survey instrument.

## How to inspect locally

Open `index.html` directly in a browser. No development server, external assets, CSS or JavaScript are required. Use fictional contact details only. Inspect the associations using Developer Tools → Elements. Verify that blank required fields, malformed email, negative experience, values above 50 and fractional experience are rejected. Check that 0 and 50 are valid and that selecting another radio clears the previous choice while multiple checkboxes can remain selected. See [REVIEW.md](./REVIEW.md) for read-only Console inspection.

## Evidence and production limitations

The original submission passed the curriculum checks according to the learner's completion screenshot. The archive was independently checked against the 44 supplied structural conditions using an HTML parser. The native validation and form-data examples describe expected browser behavior; browser execution was unavailable during preparation. The official freeCodeCamp checker and a screen-reader or cross-browser audit have not been rerun for this edition. The form uses POST without a configured action or collection backend; a valid submission would target the current document and is not a working data collection service. Do not submit real personal information. Responsive CSS, server validation, privacy-aware storage and accessible error presentation remain extensions. The project is one of five required projects, not the issued certification.

Continue to the [conceptual review](./REVIEW.md) and [cumulative review](../../../RWD_REVIEW.md).
