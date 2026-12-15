# Lab 10 Review — Build a Checkout Page

## Document structure and readable cart

The `h1` names the page. The two following sections group cart and payment content with their own `h2` headings. Their `aria-labelledby` references let the headings provide accessible names for the regions. The item heading is an `h3` within the cart. The product image uses descriptive `alt` text. Width and height attributes give its intrinsic aspect ratio before it loads. The price summary uses `dl` with `dt` terms and `dd` amounts.

The CSS grid keeps these sections consecutive in the document and places them side by side at wider widths. On narrow screens, the cart comes before the form in a single column. The document order also determines the natural keyboard order.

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
| `role="status"` | Exposes the review result as a nonurgent status update without moving focus. |

In this exercise the accessible name is **Card number** and the description is the instruction after the input. The required marker alone would not expose the required state. Screen reader announcements depend on the browser, assistive technology and settings. [W3C WAI — Accessible Names and Descriptions](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/)

The previous audio workshop used `aria-labelledby` to compose a slider's name from two references. Here visible labels supply names and `aria-describedby` contributes separate help. Keep the description immediately after the relevant field so the relationship is clear visually as well as programmatically.

## Input format and local review

Card numbers are identifiers, so the field uses `type="text"`. That preserves leading zeroes in text and allows a spaced display format. The lab's example accepts exactly four digit groups with optional single spaces between groups. The pattern is `[0-9]{4}( ?[0-9]{4}){3}`. This checks formatting for the demo only. The script removes ASCII spaces before checking that the value is the demo number. The name may contain spaces but must have some non-whitespace content.

Native validation handles an empty required field and an invalid pattern before the submit event. The handler rejects an all-space name or a different 16-digit number using `setCustomValidity()` and `reportValidity()`. Editing the corresponding field clears the custom error. Submitting accepted demo values cancels browser submission, resets the form and updates the status message. The result contains neither the fictional name nor the card number. With JavaScript unavailable, the action remains disabled. [WHATWG HTML — Form control infrastructure](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html)

## Common mistakes

| Symptom | Troubleshooting |
| --- | --- |
| Heading tests fail | Confirm exact spelling and direct sibling order after the single `h1`. |
| Product picture fails to load | Verify the relative WebP path and keep the assets folder with the HTML. |
| The input has an unhelpful accessible name | Check the label text and the exact ID/for pair. |
| The optional text is announced as part of the label | Inspect which property references the helper and keep it separate from the label element. |
| Format helper tests fail | Keep `p#card-number-help` immediately after the input and reference the exact ID. |
| Numeric keyboard appears but letters can still be pasted | Keyboard hints and validation serve different purposes. Inspect `pattern` and native validity. |
| A previously rejected value stays invalid | Clear the custom validity message when the user changes the field. |
| The page appears too wide on mobile | Inspect the responsive breakpoint, parent width and sizing rules. |

## Từ vựng và phát âm Anh–Anh

| Từ hoặc cụm từ | IPA | Nghĩa |
| --- | --- | --- |
| Checkout | /ˈtʃek.aʊt/ | Trang hoặc bước thanh toán |
| Cart | /kɑːt/ | Giỏ hàng |
| Payment information | /ˈpeɪ.mənt ˌɪn.fəˈmeɪ.ʃən/ | Thông tin thanh toán |
| Name on card | /neɪm ɒn kɑːd/ | Tên in trên thẻ |
| Card number | /kɑːd ˈnʌm.bə/ | Số thẻ |
| Required | /rɪˈkwaɪəd/ | Bắt buộc |
| Asterisk | /ˈæs.tər.ɪsk/ | Dấu sao |
| Alternate text | /ɔːlˈtɜː.nət tekst/ | Văn bản thay thế |
| Accessible name | /əkˈses.ə.bəl neɪm/ | Tên dùng cho công nghệ hỗ trợ |
| Accessible description | /əkˈses.ə.bəl dɪˈskrɪp.ʃən/ | Mô tả bổ sung dùng cho công nghệ hỗ trợ |
| Constraint validation | /kənˈstreɪnt ˌvæl.ɪˈdeɪ.ʃən/ | Kiểm tra tính hợp lệ theo ràng buộc |
| Pattern | /ˈpæt.ən/ | Mẫu định dạng |
| Subtotal | /ˈsʌbˌtəʊ.təl/ | Tổng tiền hàng trước phí |
| Shipping | /ˈʃɪp.ɪŋ/ | Vận chuyển |
| Focus indicator | /ˈfəʊ.kəs ˈɪn.dɪ.keɪ.tə/ | Chỉ báo phần tử đang được chọn bằng bàn phím |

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
9. Which CSS rule stacks the layout?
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
22. How does the script handle the two allowed spacing formats?
23. What happens when a field is empty?
24. What happens when the number matches the pattern but differs from the example?
25. When is a stale custom error cleared?
26. How is the success result made available to assistive technology?
27. What is the expected behavior with JavaScript disabled?
28. How would you adapt labels and helper text to a coastal survey form with station codes?
