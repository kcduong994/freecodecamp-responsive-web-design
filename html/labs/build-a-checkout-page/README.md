# Lab 10 — Build a Checkout Page

The freeCodeCamp submission passed the lab according to the learner's completion report and screenshot. The local edition reconstructs the markup from the supplied requirements and screenshot, with a Coastal Field Supply sample cart and an offline illustration. The lab's official checker applies to the browser submission. See *Verification* below for the local edition. [freeCodeCamp lab](https://www.freecodecamp.org/learn/responsive-web-design-v9/lab-checkout-page/build-a-checkout-page)

## Objective / Mục tiêu

Build a two-section checkout that makes the cart and the form easy to inspect. Follow the relationship between an input's label, its required state, the number format and the instruction that explains that format. The local edition uses a one-item Coastal Field Supply cart and a form to inspect.

## Run locally

Open [index.html](./index.html) in a browser with the assets directory beside it. The page uses native HTML and one bundled image.

1. Inspect the notebook, quantity and USD total under **Your Cart**.
2. Tab from **Name on card** to **Card number** and check that each label identifies its control. Use a fictional name and **4242 4242 4242 4242**.
3. Inspect the number field in Developer Tools. Check the associated label, the required state and the help paragraph referenced by its ID.

This lab demonstrates field structure and native validity. Use `form.checkValidity()` to exercise constraints without submitting a form. The page contains no submit control or payment flow.

## Project files

| File | Purpose |
| --- | --- |
| [index.html](./index.html) | Heading order, checkout sections, labels and instructions. |
| [assets/coastal-field-notebook.webp](./assets/coastal-field-notebook.webp) | Original notebook illustration packaged for offline use. |
| [REVIEW.md](./REVIEW.md) | HTML and ARIA concepts, pitfalls, an IPA glossary and 28 practice questions. |

## Document structure

```text
html[lang=en]
├── head: title, viewport and character encoding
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
            └── field: label + input#card-number + p#card-number-help
```

The two sections are adjacent element siblings after the single `h1`. Inside the second field group, the help paragraph is the immediate next element after the input. The browser displays the sections in document order using native styles.

## Cart and form inventory

| Item | Quantity | Subtotal | Shipping | Demo total |
| --- | ---: | ---: | ---: | ---: |
| Coastal Field Notebook | 1 | $24.00 | $0.00 | $24.00 USD |

The cart is a fixed example. The visible amount is part of the HTML. The total is a fixed illustration.

| Field | Type and constraints | What to try |
| --- | --- | --- |
| Name on card | Text, required, at most 100 characters | `Demo Customer`. An empty value fails the native required check. |
| Card number | Text, required, numeric keyboard hint, grouped-digit pattern | `4242 4242 4242 4242` or `4242424242424242`. The native pattern checks the digit layout. |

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

## Verification and evidence

The local source passed all 18 mapped structural checks, including the heading order, field names, label associations and format helper. The bundled WebP was decoded. The course result is for the learner's original submission.

| Try with the other field valid | Expected when inspecting native validity |
| --- | --- |
| Leave a required field empty | `validity.valueMissing` is true |
| Enter `4242-4242-4242-4242` | `validity.patternMismatch` is true |
| Enter either 16-digit sample format | The number field satisfies the pattern |
| Enter a different correctly formatted 16-digit number | The number field can also satisfy the same pattern |

The REVIEW includes read-only Console checks. Browser focus and screen-reader output are manual verification.

See cumulative [Part 26](../../../RWD_REVIEW.md#part-26--build-a-checkout-page).
