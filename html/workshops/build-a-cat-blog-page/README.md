# Workshop 10 — Build a Cat Blog Page

> **Curriculum:** [freeCodeCamp — Responsive Web Design V9](https://www.freecodecamp.org/learn/responsive-web-design-v9/)
> **Area:** HTML → Semantic HTML
> **Activity:** [Build a Cat Blog Page](https://www.freecodecamp.org/learn/responsive-web-design-v9/workshop-blog-page/step-1)
> **Evidence:** The learner supplied the full HTML and final Step 19 screenshots showing “Congratulations. Your code passes.” and **100% complete (19/19 steps)**.
> **Status:** Completed on freeCodeCamp; archived source preserves the learner's submitted markup and content. No independent official retest or browser/accessibility audit is claimed.

## Objective / Mục tiêu

Practice semantic page structure, thematic sections, self-contained articles, internal navigation and contact links. The page is a static blog about Mr. Whiskers, with a figure, introduction, three example posts and contact information. No CSS or JavaScript is required.

## Files

- [`index.html`](./index.html) — complete learner-supplied HTML.
- [`README.md`](./README.md) — structure, evidence and scope.
- [`REVIEW.md`](./REVIEW.md) — technical explanation, British English IPA, debugging and unanswered self-assessment questions.

## Document structure

```text
html[lang=en]
├── head: title, meta[charset=UTF-8]
└── body
    ├── header
    │   ├── h1
    │   ├── figure: img + figcaption
    │   └── nav > ul > li > a (three links)
    ├── main
    │   ├── section#about: h2 + p + p
    │   └── section#posts
    │       ├── h2
    │       ├── article: h3 + p + p (First Day Home)
    │       ├── article: h3 + p + p (First Bath)
    │       └── article: h3 + p + p (First Birthday Party)
    └── footer
        └── section#contact
            ├── h2
            └── address: two p elements with tel: and mailto: links
```

## Concepts practiced

| Construct | Purpose |
| --- | --- |
| `header` | Introductory page content |
| `nav` | Major navigation links |
| `main` | Principal page content |
| `section` | Thematic grouping with a heading |
| `article` | Self-contained composition, here an individual blog entry |
| `footer` | Footer information for the page |
| `address` | Contact information for the page or nearest article |
| `figure`, `figcaption`, `img[alt]` | Image, visible caption and text alternative |
| `href="#about"`, `#posts`, `#contact` | Fragment navigation to matching unique IDs |
| `tel:`, `mailto:` | Request a telephone or email handler; not a guaranteed call or sent message |

## Source provenance and limitations

The source retains the original Lorem ipsum placeholder paragraphs, fictional author/contact details, remote image URL, and absence of viewport metadata. The telephone and email address are lesson examples, not real contact details to use. The remote freeCodeCamp image requires network access; the learner's screenshots show it rendered, but future availability is not guaranteed.

The original preview shows horizontal scrolling at a narrow width. Adding viewport metadata and responsive image styling would be a separate revision, not part of the archived solution. No independent keyboard, screen-reader, mobile or contact-handler test has been performed.

## Local inspection

Open `index.html` in a browser. Use Developer Tools → Elements to inspect heading hierarchy, three articles and matching fragment IDs. Click About, Posts and Contact to check navigation. Inspect (rather than call or email) the example `tel:` and `mailto:` links. Use Network to diagnose an image request if needed.

Continue to [REVIEW.md](./REVIEW.md) and the [cumulative review](../../../RWD_REVIEW.md). The repository retains only HTML and documentation; the installer is a transfer tool outside Git.
