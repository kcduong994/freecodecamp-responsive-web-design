# Lab 07 — Build an Event Hub

> **Curriculum:** [freeCodeCamp — Responsive Web Design V9](https://www.freecodecamp.org/learn/responsive-web-design-v9/)
> **Area:** HTML → Semantic HTML
> **Activity:** [Build an Event Hub](https://www.freecodecamp.org/learn/responsive-web-design-v9/lab-event-hub/lab-event-hub)
> **Evidence:** Learner supplied the full HTML and passing final screenshots with Submit and continue enabled; original submission completed 28 checks.
> **Status:** Completed by the learner; revised local edition is not independently resubmitted to freeCodeCamp.

## Objective / Mục tiêu

Build a static event hub using semantic landmarks, internal navigation and self-contained articles. Distinguish structural acceptance from meaningful content and actual asset loading.

## Files

- [`index.html`](./index.html) — revised, browser-openable HTML.
- [`README.md`](./README.md) — structure, changes and evidence.
- [`REVIEW.md`](./REVIEW.md) — technical explanations, British English IPA and unanswered review questions.

## Document structure

```text
html[lang=en]
├── head: meta charset, meta viewport, title
└── body
    ├── header
    │   ├── h1: Event Hub
    │   └── nav > ul > li > a (two fragment links)
    └── main
        ├── section#upcoming-events
        │   ├── h2: Upcoming Events
        │   ├── article: h3 + p
        │   └── article: h3 + p
        └── section#past-events
            ├── h2: Past Events
            ├── article: h3 + p + img
            └── article: h3 + p + img
```

## Concepts practised

| Construct | Function |
| --- | --- |
| `header`, `nav`, `main` | Page landmarks and navigation |
| `ul > li > a` | List of navigable items |
| `href="#upcoming-events"`, `href="#past-events"` | Internal fragment links |
| `section[id]` | Thematic grouping and fragment targets |
| `article` | Self-contained event entry |
| `h1`, `h2`, `h3` | Page, section and article headings |
| `img[src][alt]` | External image and descriptive text alternative |
| `meta[name=viewport]` | Local edition enhancement for mobile viewport handling |

## Changes from the learner's original

The original source used repeated event titles, placeholder descriptions and relative image paths (`aab.png`, `aaa.png`) which appeared broken in Preview. The local edition retains the required heading strings, link targets and semantic hierarchy while replacing placeholder text with four meaningful technology-themed sample events. The events are illustrative, not verified announcements or records of actual events. No registration or scheduling logic is implemented.

The two remote images are the resources supplied in the lab instructions:

- [past-event1.jpg](https://cdn.freecodecamp.org/curriculum/labs/past-event1.jpg) — vintage IBM computer.
- [past-event2.jpg](https://cdn.freecodecamp.org/curriculum/labs/past-event2.jpg) — digital network illustration.

Both image URLs were opened and visually inspected during preparation. The local edition uses descriptive alternative text, consistent indentation and viewport metadata. No CSS or JavaScript has been added. Network access is required to load the images; their availability in the learner's browser is not guaranteed. Images illustrate sample topics rather than document actual events.

## Verification and local inspection

The learner's original submission passed the exercise, but that does not demonstrate successful resource loading. Open `index.html` in a browser, click the two navigation links, inspect the DOM and verify both images in Network. Check the mobile viewport and keyboard navigation separately. The revised HTML has been structurally checked against the supplied user stories; the official checker, Windows browser and accessibility audit have not been run for this revision.

Continue to [REVIEW.md](./REVIEW.md) and the [cumulative review](../../../RWD_REVIEW.md).
