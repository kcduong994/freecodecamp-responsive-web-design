# Lab 10 — Build a Checkout Page

The freeCodeCamp submission passed the lab according to the learner's completion report and screenshot. The local edition reconstructs the markup from the supplied requirements and screenshot, with an original Coastal Field Supply design and an offline illustration. The lab's official checker applies to the browser submission. See *Verification* below for the local edition. [freeCodeCamp lab](https://www.freecodecamp.org/learn/responsive-web-design-v9/lab-checkout-page/build-a-checkout-page)

## Objective / Mục tiêu

Build a two-section checkout that makes the cart and the form easy to inspect. Follow the relationship between an input's label, its required state, the number format and the instruction that explains that format. The local edition uses a one-item Coastal Field Supply cart and a practice review action.

## Run locally

Open [index.html](./index.html) in a browser. Keep the stylesheet, script and assets directory alongside it. The checkout is a standalone practice page and needs no installation or server.

1. Review the item, quantity, and USD total in **Your Cart**.
2. Enter a fictional name such as **Demo Customer**.
3. Enter **4242 4242 4242 4242** or **4242424242424242**.
4. Select **Review demo order**. A status message confirms the local review and the form clears.

The page accepts the provided demo number only. The checkout script cancels submission, shows feedback locally and clears both fields on success. The form has a disabled submit control until initialization, uses a dialog submission method outside a dialog, and has no backend or storage code. Use fictional values.

## Project files

| File | Purpose |
| --- | --- |
| [index.html](./index.html) | Heading order, checkout sections, labels, instructions and status region. |
| [styles.css](./styles.css) | Coastal styling, responsive panels and visible focus outlines. |
| [checkout.js](./checkout.js) | Demo-number check, whitespace check for the name, and local status. |
| [assets/coastal-field-notebook.webp](./assets/coastal-field-notebook.webp) | Original notebook illustration packaged for offline use. |
| [REVIEW.md](./REVIEW.md) | HTML and ARIA concepts, pitfalls, an IPA glossary and 28 practice questions. |

## Document structure

```text
html[lang=en]
├── head: title, viewport, stylesheet, deferred checkout script
└── body > main
    ├── p: Coastal Field Supply
    ├── h1: Checkout
    ├── section[aria-labelledby=cart-title]
    │   ├── h2: Your Cart
    │   ├── figure: img + figcaption with product title and quantity
    │   └── dl: Subtotal, Shipping, Demo total
    └── section[aria-labelledby=payment-title]
        ├── h2: Payment Information
        ├── p: practice notice
        └── form#checkout-form
            ├── field: label + input#card-name
            ├── field: label + input#card-number + p#card-number-help
            ├── button: Review demo order
            ├── noscript: JavaScript instructions
            └── p#checkout-status[role=status]
```

The two sections are adjacent element siblings after the single `h1`. Inside the second field group, the help paragraph is the immediate next element after the input. CSS places the sections side by side when space permits and stacks them when the layout reaches its narrow-width breakpoint.

## Cart and form inventory

| Item | Quantity | Subtotal | Shipping | Demo total |
| --- | ---: | ---: | ---: | ---: |
| Coastal Field Notebook | 1 | $24.00 | $0.00 | $24.00 USD |

The cart is a fixed example. The visible amount is part of the HTML. The controls exercise only the local review flow.

| Field | Type and constraints | What to try |
| --- | --- | --- |
| Name on card | Text, required, at most 100 characters | `Demo Customer`. A blank or whitespace-only value fails review. |
| Card number | Text, required, numeric keyboard hint, grouped-digit pattern | `4242 4242 4242 4242` or `4242424242424242`. Another 16-digit value can match the format and still fail the sample check. |

## Traceability to the lab checks

| Check | Evidence in the local version |
| --- | --- |
| 1 | The page heading reads `Checkout`. |
| 2 | The document has one `h1`. |
| 3 | Exactly two sibling sections follow the `h1` directly. |
| 4 | The first section's `h2` reads `Your Cart`. |
| 5 | The first section contains the local notebook image and descriptive `alt` text. |
| 6 | The second section's `h2` reads `Payment Information`. |
| 7 | The second section contains the form. |
| 8 | The name field uses both `id="card-name"` and `name="card-name"`. |
| 9 | The name field uses `type="text"`. |
| 10 | The card number field uses both `id="card-number"` and `name="card-number"`. |
| 11 | The card number uses `type="text"`. |
| 12 | Each input has an explicit matching `label[for]`. |
| 13 | The two text inputs both have `required`. |
| 14 | Each required field's label contains a span with `*`. |
| 15 | Each marker uses `aria-hidden="true"`. |
| 16 | The next element after the number input is `p#card-number-help`. |
| 17 | The help gives the expected length, example and permitted spacing. |
| 18 | The number input uses `aria-describedby="card-number-help"`. |

## Verification

The local source passed all 18 mapped structural checks, including ID references and the packaged image. The WebP was decoded locally. The checkout script passed a simulated-DOM test for canceling submission, handling invalid demo values, clearing stale errors and accepting both spellings of the demo number. Browser layout and screen-reader behavior remain manual checks.

- Verify that a missing field and an invalid number format prevent review. Check that a different well-formed 16-digit number also receives feedback.
- Test the two accepted representations of the demo number. Confirm the success message, cleared fields and stable page URL.
- Use Tab to reach name, number and the review button. Check focus visibility and try Enter. In the accessibility tree, look for the name **Card number**, the required state, and the separate description containing the formatting guide.
- Resize to around 360 px and a desktop width. The two panels stack on narrow screens. Disable JavaScript and check that the review button remains disabled.
- Use the browser network panel to confirm that the page loads only its bundled assets and review does not send a request.

## Evidence and scope

The 18 local checks cover source structure: heading order, region contents, the offline image, field attributes and the label/helper relationships. The JavaScript check used a simulated DOM for success, rejection and error clearing. Focus behavior, layout and how a particular screen reader announces the fields are manual checks described above. The linked freeCodeCamp lab records the learner's separate submission. This local demo has no payment processor or order storage.

See cumulative [Part 26](../../RWD_REVIEW.md#part-26--build-a-checkout-page).
