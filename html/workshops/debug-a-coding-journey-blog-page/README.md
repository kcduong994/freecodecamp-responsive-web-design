# Workshop 14 — Debug a Coding Journey Blog Page

**Status** — 9/9 steps (100%) on freeCodeCamp, based on the learner's passing Step 9 screenshot. [Workshop](https://www.freecodecamp.org/learn/responsive-web-design-v9/workshop-debug-coding-journey-blog-page/step-1)

## What changed

- Use one `h1` for the page title, `h2` for Navigation, the three articles, and Contact Me, and `h3` for subsections within the articles.
- Group the navigation links in `nav`, the three articles in `main`, and the contact information in the page-level `footer`.
- Match fragment links `#post1`, `#post2`, and `#post3` to the unique IDs on the corresponding article headings.
- Wrap the contact address in an anchor with `href="mailto:camperbot@blog.io"`.

The local archive removes the duplicate plain-text address after the footer link and trims trailing whitespace. The freeCodeCamp result refers to the learner's submission. The archived HTML was checked locally with an HTML parser.

## Page outline

| Level or region | Content |
| --- | --- |
| Page `h1` | Welcome to Camperbot's Blog |
| `nav` | Navigation heading and three fragment links |
| First article | My Journey Learning to Code → Early Challenges, Breakthroughs |
| Second article | Accessibility Matters → Screen Readers |
| Third article | What's Next? → Coming soon: My first JavaScript project! |
| `footer` | Contact Me and the email link |

## Local checks

Open [index.html](./index.html) in a browser. The page uses native HTML and requires no build step.

1. Use Tab to reach the three navigation links and the contact link.
2. Activate each navigation link and check that the URL fragment points to the matching article heading.
3. Inspect the headings and landmarks in browser developer tools or a screen reader.
4. Inspect the email link target. Opening a draft depends on the configured mail handler.

Read the [workshop review](./REVIEW.md) and [cumulative Part 24](../../../RWD_REVIEW.md#part-24--debug-a-coding-journey-blog-page).
