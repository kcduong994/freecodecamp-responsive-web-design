# Lab 09 — Debug a Donation Form

> **Curriculum:** [freeCodeCamp — Responsive Web Design V9](https://www.freecodecamp.org/learn/responsive-web-design-v9/)
> **Area:** HTML → Accessibility (accessible form controls)
> **Activity:** [Debug a Donation Form](https://www.freecodecamp.org/learn/responsive-web-design-v9/lab-debug-donation-form/debug-donation-form)
> **Evidence:** The learner supplied the final complete HTML and a passing screenshot showing the final checks and Submit and continue.
> **Status:** **19/19 checks (100%)** in the learner's submission. The local edition preserves the submitted markup, IDs, names, text, input order and behavior; only trailing whitespace is removed. Local structural inspection is not an independent official checker retest.

## Objective / Mục tiêu

Repair the supplied donation form instead of building an unrelated form. Recognise void-element syntax errors, associate visible labels explicitly with controls, select the correct native email input type, and use Boolean required constraints only for the three mandatory fields. Keep newsletter subscription voluntary.

The lab follows one control from markup to behavior. The label points to an input ID, the browser uses the input type and constraints to validate the value, and the input name identifies the value in form data. The current form contains three mandatory fields, one optional checkbox and one submit control.

## Files

- [index.html](./index.html) — corrected HTML from the learner's passing submission.
- [README.md](./README.md) — learning objectives, control inventory, checks and verification.
- [REVIEW.md](./REVIEW.md) — technical concepts, British English IPA, debugging, engineering connection and unanswered self-assessment.

## Document structure

```text
html[lang=en]
├── head: meta charset, title
└── body
    ├── h1: Donation Form
    └── form
        ├── label[for=fullname] + input#fullname[type=text][required]
        ├── label[for=email]    + input#email[type=email][required]
        ├── label[for=donation] + input#donation[type=number][required]
        ├── label[for=subscribe]+ input#subscribe[type=checkbox]
        └── input[type=submit][value=Send]
```

## Control inventory

| Visible label | ID | Name | Type | Required |
| --- | --- | --- | --- | --- |
| Full Name: | fullname | name | text | Yes |
| Email Address: | email | email | email | Yes |
| Donation Amount ($): | donation | amount | number | Yes |
| Subscribe | subscribe | newsletter | checkbox | No |
| Send (button value) | — | — | submit | No |

The four field labels reference the corresponding unique IDs. The fifth input is a submit button with its own accessible name supplied by its value. It does not need an additional label. The `name` attribute identifies a submitted data key, not the target of `label[for]`.

## Repair sequence / Trình tự sửa

| Step | Inspect in this source | Expected result |
| --- | --- | --- |
| 1. Repair syntax | Read the five opening input tags in source | Each input is a void element with no closing tag |
| 2. Associate the labels | Compare each label's `for` with its control's `id` | Four distinct field associations |
| 3. Select native types | Inspect the two fields after Full Name | Email uses `email` and Donation Amount uses `number` |
| 4. Check mandatory fields | Inspect which inputs carry `required` | Name, email and amount are mandatory |
| 5. Check optional behavior | Tab to Subscribe and press Space | The checkbox toggles independently of required-field validity |

## Acceptance checks

| Tests | Local structural result |
| --- | --- |
| 1–7: no input end tags; five inputs, prescribed names and submit type | Pass |
| 8–15: four labels, exact label text and three required fields | Pass |
| 16–19: matching label/ID associations, email type, optional checkbox and submit | Pass |

All 19 supplied conditions have been checked locally against the source. The learner's screenshot confirms the original passing exercise; the official checker was not independently rerun.

## How to inspect locally

Open `index.html` in a browser. No build, CSS, JavaScript, external resources or backend is included. Use fictional values only. Click each label and check that it focuses or activates its field. Use Tab and Space to inspect native keyboard interaction. Inspect the Elements and Accessibility panels for label association and control names.

Try the following cases with the browser's validation methods (see REVIEW.md). Assume all other mandatory fields are valid.

| Input case | Expected native result |
| --- | --- |
| Empty text, email or amount | Invalid: required value missing |
| Email `learner` | Invalid: email syntax |
| Email `learner@example.com` | Valid syntax, not verified mailbox |
| Amount `25` | Valid |
| Amount `0` or `-25` | Valid by the supplied constraints; business rules absent |
| Amount `25.50` | Step mismatch under the default number step of 1 |
| Unchecked checkbox | Valid; subscription optional |

These are expected native behaviors, not independently executed browser tests. The source has no explicit action or method; an ordinary valid submission defaults to GET targeting the current document. Values may appear in the URL query. This is a learning demo, not a working payment or donation service. Do not submit real personal or financial information.

## Self-check before moving on

1. Click **Donation Amount ($)** and verify that the amount field receives focus.
2. Fill the three mandatory fields with fictional data. Compare `form.checkValidity()` when the amount is empty, `25` and `25.50`.
3. Compare `new FormData(form).has('newsletter')` with Subscribe unchecked and checked. Creating FormData for inspection does not submit it.
4. In the Accessibility panel, inspect the four field names and the Send button. Compare the accessible names with the visible labels.

## Evidence and scope

The original 19/19 result comes from the learner's freeCodeCamp submission. The archived source was checked for the supplied structural conditions. The walkthrough describes additional manual browser checks. Donation amount limits, decimal currency increments and a backend are separate design decisions.

Connection: [Workshop 11 — Hotel Feedback Form](../../workshops/build-a-hotel-feedback-form/), [Certification project 01 — Survey Form](../../certification-projects/build-a-survey-form/), [Workshop 13 — Accessible Schedule Table](../../workshops/build-a-tech-conference-schedule-table/). Continue to [REVIEW.md](./REVIEW.md) and the [cumulative review](../../../RWD_REVIEW.md).
