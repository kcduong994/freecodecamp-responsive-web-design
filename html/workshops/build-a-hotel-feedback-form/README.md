# Workshop 11 — Build a Hotel Feedback Form

> **Curriculum:** [freeCodeCamp — Responsive Web Design V9](https://www.freecodecamp.org/learn/responsive-web-design-v9/)
> **Area:** HTML → Forms and Tables
> **Activity:** [Build a Hotel Feedback Form](https://www.freecodecamp.org/learn/responsive-web-design-v9/workshop-hotel-feedback-form/step-1)
> **Evidence:** Learner-supplied full HTML and final Step 33 screenshot showing “Congratulations. Your code passes.” and **100% complete (33/33 steps)**.
> **Status:** Completed on freeCodeCamp; archived HTML preserves the submitted markup and content, with trailing whitespace removed. No independent official retest or real form submission is claimed.

## Objective / Mục tiêu

Construct a native HTML feedback form with accessible labels, related control groups, different input types, browser constraint validation, default selections and submission configuration. No custom CSS, JavaScript or backend is implemented in this exercise.

## Files

- [index.html](./index.html) — learner-supplied HTML.
- [README.md](./README.md) — structure, evidence and inspection instructions.
- [REVIEW.md](./REVIEW.md) — technical explanation, vocabulary and unanswered review questions.

## Document structure

```text
body
├── header: h1 + p
└── main
    └── form[method=POST][action=...]
        ├── fieldset: Personal Information (legend, labels, text/email/number)
        ├── fieldset: First stay (legend, two radio buttons)
        ├── fieldset: Reasons (legend, five checkboxes)
        ├── fieldset: Ratings (legend, two select lists)
        ├── label + textarea (comments)
        └── button[type=submit]
```

## Data contract

| Submitted name | Control | Values / constraints |
| --- | --- | --- |
| `name` | text | Required; `size=20` is a visual hint, not a length limit |
| `email` | email | Required; native email syntax validation |
| `age` | number | Optional; 3–100 inclusive; default step 1 |
| `hotel-stay` | radio | `yes` or `no`; omitted if neither chosen |
| `choice` | checkbox | Zero or more of `ads`, `recommendation`, `location`, `reputation`, `price`; reputation checked initially |
| `service` | select | poor, satisfactory, good, very-good, excellent (default) |
| `food` | select | Same five values; excellent (default) |
| `comments` | textarea | Optional free text; 30 columns and 10 rows are sizing hints |

The form has 4 fieldsets, 4 legends, 10 input elements (3 personal fields, 2 radios, 5 checkboxes), 2 selects with 5 options each, one textarea and one submit button. Each of the 13 input/select/textarea controls has a matching explicit label.

## How to inspect locally

Open `index.html` in a browser. Use dummy data only; this HTML targets an external freeCodeCamp endpoint. Do not submit real names, emails or other personal information. To inspect without sending, use the Elements panel and the Console to call `document.querySelector('form').checkValidity()` and `[...new FormData(document.querySelector('form')).entries()]`. Tab through fields; click labels; change radio and checkbox values; inspect defaults; test empty name, malformed email and out-of-range age without making a request.

## Evidence and production limitations

The learner's checker success establishes exercise completion, not server availability, successful POST processing, data storage, mobile layout or an accessibility audit. The original form has no viewport meta tag, neutral rating placeholder, privacy notice or server-side validation. Default positive ratings and the preselected reputation checkbox are intentional workshop markup, not recommendations for unbiased production surveys. Changes for production would be a separate revision.

Continue to [REVIEW.md](./REVIEW.md) and the [cumulative review](../../../RWD_REVIEW.md).
