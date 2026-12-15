# Lab 10 — Conceptual Review / Ôn tập chuyên sâu

**Activity** — Build a Checkout Page. The learner reported a passing freeCodeCamp submission. The local Coastal Field Supply edition was reconstructed from the supplied criteria and checked separately against all 18 source conditions.

## Document structure and readable cart

The `h1` names the page. The two following sections group cart and payment content with their own `h2` headings. Their `aria-labelledby` references let the headings provide accessible names for the regions. The item heading is an `h3` within the cart. The product image uses descriptive `alt` text. Width and height attributes give its intrinsic aspect ratio before it loads. The price summary uses `dl` with `dt` terms and `dd` amounts.

The cart comes before the form in document order. The document order also determines the natural keyboard order.

## Cart representation and stable resource paths

The `figure` groups one product illustration with supporting text. Its `figcaption` identifies the notebook, cover characteristics and quantity. The alternative text describes visible distinguishing details such as colour and contour lines. The `dl` gives each amount a term. The sample order has one item at $24.00 and $0.00 shipping, yielding $24.00 USD. To change the demo quantity, update all dependent amounts in HTML. All three displayed amounts are fixed.

The image path is resolved relative to the page. Opening the HTML from a ZIP preview may leave the image outside the extracted directory. Extract the lab directory as a unit.

## Labels, required fields and help text

| Feature | Contribution |
| --- | --- |
| `label[for="card-number"]` | Associates visible text with the element whose ID is `card-number`. |
| `name="card-number"` | Gives the field its form identifier. The label connection uses `id`. |
| `required` | Adds native required-state semantics and constraint validation. |
| `<span aria-hidden="true">*</span>` | Shows a visual marker while omitting the redundant symbol from the accessible name. |
| `aria-describedby="card-number-help"` | Associates format instructions as a description. The label still provides the name. |
| `inputmode="numeric"` | Requests a numeric keyboard where supported. |
| `pattern` | Adds a browser constraint for the input format as a full match. |

In this exercise the accessible name is **Card number** and the description is the instruction after the input. The required marker alone would not expose the required state. Screen reader announcements depend on the browser, assistive technology and settings. [W3C WAI — Accessible Names and Descriptions](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/)

The previous audio workshop used `aria-labelledby` to compose a slider's name from two references. Here visible labels supply names and `aria-describedby` contributes separate help. Keep the description immediately after the relevant field so the relationship is clear visually as well as programmatically.

### Walk the label and description references

```text
label[for=card-number] ────> input#card-number
                                    │
                           aria-describedby
                                    │
                                    v
                            p#card-number-help
```

The text label is read as **Card number**. The asterisk is visually present and excluded from that name. The `required` attribute carries the required state and asks the browser for a value. The description supplies the sixteen-digit format and sample value. It follows the input both in the source and in visual reading order.

The older Donation Form pairs an HTML label with each field and relies on browser validation. Checkout builds on that foundation with a separate accessible description. Compare this with Workshop 15, where two referenced strings are composed into a single accessible name. [W3C WAI — Providing Accessible Names and Descriptions](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/)

## Text input and native constraints

The card number is an identifier. The text field preserves leading zeroes and permits the example to include spaces. The HTML pattern `[0-9]{4}( ?[0-9]{4}){3}` requires four groups of four digits. Its optional space belongs inside the repeated group, so each group boundary permits zero or one space. The browser checks the entire input. The numeric keyboard hint and the format check are independent. [WHATWG HTML — The pattern attribute](https://html.spec.whatwg.org/multipage/input.html#the-pattern-attribute)

The sample is a fictional value for practice. Any value matching the pattern can satisfy that particular syntax check. The form has no submit button. Native validity remains available for inspection through `checkValidity()` and each control's `validity` properties. An empty required name is invalid, while a string of spaces can still satisfy the HTML presence check.

## Acceptance and behavior matrix

| Checks | Structural requirement | Local markup |
| --- | --- | --- |
| 1–3 | One exact page heading followed by at least two sections | `h1` plus the cart and payment as adjacent section siblings |
| 4–7 | Exact section headings, product image with alt text and a form | Named sections, bundled image and one checkout form |
| 8–12 | Required field IDs, names, text types and associated labels | `card-name` and `card-number` each with a visible label |
| 13–15 | Two required inputs and decorative markers | Two required attributes and two spans with `aria-hidden="true"` |
| 16–18 | Nonempty adjacent help paragraph with the exact ID referenced by the input | `#card-number-help` is the immediate next element after the input |

| Case | Expected validity | Mechanism |
| --- | --- | --- |
| Name or number left blank | Invalid | `required` raises `valueMissing` |
| Number contains letters, hyphens or missing digits | Invalid | `patternMismatch` |
| Another 16-digit number matches the format | Valid for that field | Format check only |
| Either spacing style shown in the sample | Valid for that field | Optional separators in the pattern |

## Read-only browser inspection

After extracting the archive, open the page and run these expressions in Developer Tools → Console. They inspect structure and test validity flags without submitting the form or displaying entered values.

```js
const heading = document.querySelector('h1');
const cart = heading.nextElementSibling;
const payment = cart.nextElementSibling;
[heading.textContent.trim(), cart.querySelector('h2').textContent,
  payment.querySelector('h2').textContent];

const form = document.querySelector('#checkout-form');
const number = form.elements.namedItem('card-number');
const image = cart.querySelector('img');
[image.complete, image.naturalWidth, image.alt];
[number.labels[0].htmlFor, number.required, number.type];
[number.nextElementSibling.id, number.getAttribute('aria-describedby')];
[number.validity.valueMissing, number.validity.patternMismatch];
```

Expect the three exact heading texts, a loaded image with nonzero intrinsic width, the `card-number` label target, required state `true` and input type `text`. The two helper identifiers should match. The flags vary with your test input. Use Accessibility → Computed Properties to inspect the field name, description and required state. The announcement heard from a screen reader can vary with its settings.

## Verification boundaries

The course result, local source checks and runtime evidence cover different layers. The original submission passed the course. The revised edition's HTML and local image were checked against the 18 supplied structural conditions. Browser rendering, screen reader output and real keyboard navigation are manual checks, with instructions in [README.md](./README.md).

## Common mistakes

| Symptom | Troubleshooting |
| --- | --- |
| Heading tests fail | Confirm exact spelling and direct sibling order after the single `h1`. |
| Product picture fails to load | Verify the relative WebP path and keep the assets folder with the HTML. |
| The input has an unhelpful accessible name | Check the label text and the exact ID/for pair. |
| The optional text is announced as part of the label | Inspect which property references the helper and keep it separate from the label element. |
| Format helper tests fail | Keep `p#card-number-help` immediately after the input and reference the exact ID. |
| Numeric keyboard appears but letters can still be pasted | Keyboard hints and validation serve different purposes. Inspect `pattern` and native validity. |
| The image is wider than expected | Compare its displayed width attribute with its natural width. |

## Từ vựng và phát âm Anh–Anh

Cách đọc tiếng Việt chỉ là gợi ý gần đúng. Chữ in hoa đánh dấu trọng âm.

| Term | IPA (UK) | Cách đọc gợi ý | Nghĩa |
| --- | --- | --- | --- |
| Checkout | /ˈtʃek.aʊt/ | CHEK-aut | Trang hoặc bước thanh toán |
| Cart | /kɑːt/ | kaat | Giỏ hàng |
| Payment information | /ˈpeɪ.mənt ˌɪn.fəˈmeɪ.ʃən/ | PÂY-mờnt in-fờ-MÂY-shần | Thông tin thanh toán |
| Name on card | /neɪm ɒn kɑːd/ | nâym on kaat | Tên in trên thẻ |
| Card number | /kɑːd ˈnʌm.bə/ | kaat NĂM-bờ | Số thẻ |
| Required | /rɪˈkwaɪəd/ | ri-KWAI-ờd | Bắt buộc |
| Asterisk | /ˈæs.tər.ɪsk/ | AS-tờ-risk | Dấu sao |
| Alternate text | /ɔːlˈtɜː.nət tekst/ | o-TƠ-nờt tekst | Văn bản thay thế |
| Accessible name | /əkˈses.ə.bəl neɪm/ | ờk-SES-ờ-bồ nâym | Tên dùng cho công nghệ hỗ trợ |
| Accessible description | /əkˈses.ə.bəl dɪˈskrɪp.ʃən/ | ờk-SES-ờ-bồ đi-SKRIP-shần | Mô tả bổ sung dùng cho công nghệ hỗ trợ |
| Constraint validation | /kənˈstreɪnt ˌvæl.ɪˈdeɪ.ʃən/ | cờn-STRÂYNT va-li-ĐÂY-shần | Kiểm tra tính hợp lệ theo ràng buộc |
| Pattern | /ˈpæt.ən/ | PAT-ờn | Mẫu định dạng |
| Subtotal | /ˈsʌbˌtəʊ.təl/ | SĂB-tâu-tồ | Tổng tiền hàng trước phí |
| Shipping | /ˈʃɪp.ɪŋ/ | SHIP-ing | Vận chuyển |
| Focus indicator | /ˈfəʊ.kəs ˈɪn.dɪ.keɪ.tə/ | FÂU-cờs IN-đi-kây-tờ | Chỉ báo phần tử đang được chọn bằng bàn phím |

Nhấn âm đầu trong *checkout* và *asterisk*. Trong *required*, nhấn âm /kwaɪəd/. Đọc `aria-describedby` thành *ARIA described by*.

## Self-assessment

1. Why is there one h1?
2. Which elements immediately follow the h1?
3. What are the titles of the two sections?
4. Why does the product use a local image path?
5. What information does the alt text communicate?
6. What is the role of the figure caption?
7. Why is the product name an h3?
8. How does each section get a region name?
9. How does document order place the cart before the form?
10. How does a label find its input?
11. How do the id and name attributes differ?
12. What does required communicate?
13. Where is the visible asterisk placed?
14. Why is aria-hidden applied to the marker?
15. What is the accessible name of the number field?
16. Where is the number format explained?
17. Which attribute points to that explanation?
18. How does aria-describedby differ from aria-labelledby?
19. Why is a card identifier a text input?
20. What does inputmode request?
21. How many digits does the practice pattern accept?
22. How does the pattern support the two example spacing formats?
23. What happens when a field is empty?
24. Why can a number different from the sample still match the pattern?
25. Which flag indicates an empty required field?
26. How can you inspect validity without submitting?
27. Which markup provides the required state in the accessibility tree?
28. How would you adapt labels and helper text to a coastal survey form with station codes?

## Connections and engineering transfer

Lab 08 groups book records and uses a static total. Checkout groups an item and a cost summary with a static total. Lab 09 adds native constraints, and Checkout adds a separate instruction and an explicit input pattern. For KN Origin Lab, apply the same pattern to a station-code field. Use a short visible label, add a helper with the expected format such as **ST-042**, and test both native format acceptance and a separate lookup in the station catalogue. An identifier can have a valid shape while referencing a station absent from that catalogue.

Continue to [README.md](./README.md) and [cumulative Part 26](../../../RWD_REVIEW.md#part-26--build-a-checkout-page).
