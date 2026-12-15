# Lab 11 — Design a Movie Review Page

> **Curriculum** — Responsive Web Design V9, HTML Accessibility  
> **Evidence** — The learner’s screenshot shows all 15 checks complete and the course reporting a passing result. The archived edition replaces placeholder content while preserving the required HTML structure.  
> [Open the freeCodeCamp lab](https://www.freecodecamp.org/learn/responsive-web-design-v9/lab-movie-review-page/design-a-movie-review-page)

## Objective / Mục tiêu

Build a movie review inside a single main landmark. Organise the title, informative poster, synopsis, rating and cast as a readable sequence. Make the rating available both as a quick visual cue and as text. Practise applying `aria-hidden` to a decorative duplicate while leaving the meaningful value available to assistive technology.

## Files

| File | Purpose |
| --- | --- |
| [index.html](./index.html) | Complete HTML exercise with a synopsis, sample score and cast credits. |
| [README.md](./README.md) | Project structure, changes from the course submission and steps to inspect it locally. |
| [REVIEW.md](./REVIEW.md) | Markup walkthrough, 15-check matrix, DOM inspection, debugging, vocabulary and 28 practice questions. |

## Document structure

```text
html[lang=en]
├── head: UTF-8, viewport, tab title
└── body
    └── main
        ├── h1: Rise Beyond
        ├── img: poster with descriptive alt
        ├── p: synopsis
        ├── p: rating
        │   ├── b: Movie Rating:
        │   ├── span[aria-hidden=true]: nine filled stars, one empty star
        │   └── text: (9.2/10)
        ├── h2: Cast Members
        └── ul
            └── 3 × li: b[actor] + text " as Character"
```

The rating and cast follow the synopsis in source order. The `h2` and the `ul` are adjacent siblings. There are two paragraphs, ten rating symbols and three cast entries.

## Content and decisions

| Original element or detail | Archived edition |
| --- | --- |
| Placeholder heading | The poster title, **Rise Beyond**, also appears in the browser tab. |
| Generic alt text | A guitarist on stage against a golden city skyline, matching the supplied poster as shown in the course preview. |
| Placeholder synopsis | A fictional guitarist from a harbour town prepares for a defining performance. The story fits the visible setting instead of implying a different film genre. |
| Rating lead-in text | Removed the dummy phrase so the rating starts with the exact label **Movie Rating:**. |
| Score and stars | Preserved **9.2/10** and nine filled stars plus one empty star. The whole-star display approximates the score. |
| Repeated placeholder cast | Three distinct character pairs. Ethan Carter follows the lab example. All credits and the synopsis are illustrative content. |

The poster is the freeCodeCamp-provided image. The page references it by URL rather than bundling a duplicate image. Its display width is 280 HTML pixels; the height follows the image’s aspect ratio. [Poster source](https://cdn.freecodecamp.org/curriculum/labs/rise-beyond-2.png)

## Inspect locally

1. Open `index.html` in a browser. The document needs no server or build step. The poster needs access to the external image URL.
2. Check the heading, poster, synopsis, rating and cast in that order. Confirm the three cast entries and the numeric value of 9.2/10.
3. In Developer Tools → Elements, inspect the rating paragraph. Verify that only the stars sit inside the hidden span and the score remains in the normal paragraph text.
4. Open the Accessibility panel and inspect the main landmark, the heading levels and the image name. The rating text should remain available independently of the decorative stars.
5. Compare the source against the 15 conditions in the review. Use the official freeCodeCamp checker if submitting this revised edition separately.

## Verification and evidence

The original submission passed **15/15** in the learner’s screenshot. Local structure checks against the revised HTML also passed **15/15**. The original course pass and the revised local checks are separate evidence. Browser rendering and assistive technology announcements are manual checks for this edition.

Continue to the [conceptual review](./REVIEW.md) or [cumulative Part 27](../../../RWD_REVIEW.md#part-27--design-a-movie-review-page).
