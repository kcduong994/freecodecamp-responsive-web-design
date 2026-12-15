# Workshop 11 — Conceptual Review / Ôn tập chuyên sâu

**Activity:** Build a Hotel Feedback Form.
**Evidence:** Final Step 33 screenshot shows 100% completion; full HTML supplied by the learner. The archive preserves the form's behavior and defaults. The official checker and real network submission have not been independently rerun.

## 1. Form structure and data flow

`header` introduces the page; `main` contains the main interactive content. `form` associates controls with a submission. `fieldset` groups related controls, and its `legend` gives the group a meaningful label, especially for radio and checkbox questions. These semantics do not require CSS or JavaScript.

```html
<form method="POST" action="https://hotel-feedback.freecodecamp.org">
  <!-- Form controls -->
</form>
```

`action` defines the destination; `method` selects the HTTP method. A normal valid submission here uses POST and the default `application/x-www-form-urlencoded` encoding. GET normally puts form data in the URL query string; POST normally carries it in the request body. POST is not encryption; HTTPS protects transport when correctly established. Neither method guarantees storage or server acceptance.

## 2. Label, ID, name and value

```html
<label for="full-name">Name (required):</label>
<input type="text" id="full-name" name="name" required>
```

The label's `for` matches the control's unique `id`. This helps give the control an accessible name and lets users click the label. `name` is the submitted key; it need not equal `id`. `value` is the submitted value (for a text field, normally the current text). A placeholder is a hint, not a label or default value. `size="20"` suggests a visible width, not a maximum character count (`maxlength` would be a separate constraint).

## 3. Input types and native constraint validation

| Control | Browser behavior | Limit |
| --- | --- | --- |
| `text` + `required` | Empty field is invalid | Whitespace alone is not necessarily rejected |
| `email` + `required` | Empty or malformed email is invalid | Does not establish mailbox ownership or existence |
| `number` + `min=3` + `max=100` | Nonempty value must be within range and satisfy step | Empty is allowed; default step is 1 |

The browser normally blocks interactive submission of invalid controls. This is client-side validation, not security: a server must independently validate incoming values. `required`, `checked` and `selected` are Boolean attributes; their presence means true in HTML, even if written `checked="false"`.

## 4. Radio buttons and checkboxes

The two radios share `name="hotel-stay"`, so selecting one deselects the other in this form. Their values are distinct (`yes`, `no`) and neither is initially selected. If no choice is made, the key is omitted.

The five checkboxes share `name="choice"` but are independent. The `reputation` checkbox has `checked`, so it is initially on. Multiple checked controls produce repeated name/value entries rather than one comma-separated string. Unchecked boxes are omitted, not sent as `false`. A backend should deliberately handle repeated keys.

## 5. Select lists, options and defaults

The service and food controls have distinct `name` and `id` values and each offers five options. The visible text and `value` are different representations (e.g. `Very Good` vs `very-good`). `selected` sets the initial selection to `excellent` for both lists; current selection can subsequently change. For an unbiased production survey, an explicit neutral initial state may be preferable. That would change the original exercise.

## 6. Textarea and submission

`textarea` accepts multiline text. Unlike a void `input`, it has an opening and closing tag. `cols` and `rows` suggest visible size, not text limits. `name="comments"` supplies the form-data key. The submit button triggers validation and, if valid, the form's default submission behavior. It has no name here, so it adds no name/value pair.

## 7. Inspecting serialization without a request

Use fictional inputs only. In browser Developer Tools Console:

```js
const form = document.querySelector('form');
form.checkValidity();
[...new FormData(form).entries()];
new URLSearchParams(new FormData(form)).toString();
```

These expressions inspect validity and current form data without sending them. For example, if a fictional guest enters an email and name, checks location and reputation, and leaves age and comments blank, the form data contains two `choice` entries, an empty age value and empty comments; an unchosen radio is omitted. The two selects submit `excellent` unless changed. Do not POST personal information to the training endpoint. Network behavior, status codes and backend persistence are outside the evidence available here.

## 8. Typical errors and debugging

| Symptom | Likely cause | Inspection |
| --- | --- | --- |
| Clicking label does not focus control | `for`/`id` mismatch | Compare both attributes |
| Radio buttons both selected | Different names or form ownership | Inspect radio grouping |
| Several checkbox choices disappear in backend | Repeated keys handled as a single scalar | Inspect FormData entries; check parser |
| Required field accepts nothing visually but fails submit | Native validation | Check validity/value |
| Age accepts blank | No `required` | Distinguish optional from range |
| Name longer than 20 accepted | `size` is not `maxlength` | Inspect attributes |
| Dropdown starts at Excellent | `selected` present | Inspect initial and current selection |
| Form passes checker but POST fails | Endpoint or network/server problem | No independent POST was attempted |
| Narrow screen overflows | No viewport metadata or responsive CSS | Resize viewport; future extension |

## 9. English vocabulary / Từ vựng chuyên ngành

British English IPA; Vietnamese-style readings are approximate. Capital letters indicate stress.

| Term | IPA (UK) | Cách đọc gợi ý | Nghĩa |
| --- | --- | --- | --- |
| Feedback | /ˈfiːd.bæk/ | FIID-bæk | Phản hồi |
| Form | /fɔːm/ | foorm | Biểu mẫu |
| Input | /ˈɪn.pʊt/ | IN-put | Đầu vào |
| Label | /ˈleɪ.bəl/ | LÂY-bồ | Nhãn |
| Fieldset | /ˈfiːld.set/ | FIILD-set | Nhóm trường nhập |
| Legend | /ˈledʒ.ənd/ | LE-jầnđ | Tiêu đề nhóm |
| Attribute | /ˈæt.rɪ.bjuːt/ | ÁT-ri-biuut | Thuộc tính |
| Required | /rɪˈkwaɪəd/ | ri-KWAI-ờđ | Bắt buộc |
| Optional | /ˈɒp.ʃən.əl/ | ÓP-shờ-nồ | Không bắt buộc |
| Placeholder | /ˈpleɪsˌhəʊl.də/ | PLÂYS-hâu-đờ | Nội dung gợi ý |
| Radio button | /ˈreɪ.di.əʊ ˌbʌt.ən/ | RÂY-đi-âu bát-tần | Nút chọn đơn |
| Checkbox | /ˈtʃek.bɒks/ | CHEK-boks | Ô đánh dấu |
| Select | /sɪˈlekt/ | si-LEKT | Lựa chọn |
| Option | /ˈɒp.ʃən/ | ÓP-shần | Tùy chọn |
| Text area | /tekst ˈeə.ri.ə/ | tekst E-ri-ờ | Vùng nhập văn bản |
| Submit | /səbˈmɪt/ | sờb-MÍT | Gửi dữ liệu |
| Validation | /ˌvæl.ɪˈdeɪ.ʃən/ | va-li-ĐÂY-shần | Kiểm tra hợp lệ |
| Constraint | /kənˈstreɪnt/ | cờn-STRÂYNT | Ràng buộc |
| Method | /ˈmeθ.əd/ | ME-thờđ | Phương thức |
| Action | /ˈæk.ʃən/ | ÁK-shần | Hành động/đích gửi |
| Request | /rɪˈkwest/ | ri-KWEST | Yêu cầu HTTP |
| Serialization | /ˌsɪə.ri.ə.laɪˈzeɪ.ʃən/ | sia-ri-ờ-lai-ZÂY-shần | Tuần tự hóa dữ liệu |
| Accessibility | /əkˌses.əˈbɪl.ə.ti/ | ặc-se-sờ-BI-lờ-ti | Khả năng tiếp cận |

## 10. Self-assessment / Câu hỏi tự ôn tập (chưa có đáp án)

1. What distinguishes a form from a generic container?
2. Why is the form inside `main` rather than `head`?
3. What do `action` and `method` control?
4. Compare GET and POST, including the location of form data.
5. Does POST guarantee confidentiality? Explain.
6. What roles do `fieldset` and `legend` play?
7. Explain the relationship between `label[for]` and `input[id]`.
8. Distinguish `id`, `name` and `value`.
9. Why is a placeholder not a substitute for a label?
10. Does `size=20` restrict a name to 20 characters?
11. What does `required` check on a text field?
12. Does a valid email format guarantee a working mailbox?
13. Can the optional age be empty? Can it be 2, 101 or 4.5?
14. Why do the two radio buttons share one name?
15. What happens if their names differ?
16. Why can several checkboxes share one name?
17. What data is sent for unchecked controls?
18. What is the effect of `checked="false"`?
19. How do an option's visible text and its value differ?
20. What is initially selected in the two rating lists, and why?
21. Do `rows` and `cols` limit comment length?
22. What happens when Submit is clicked while the required email is invalid?
23. How can FormData be inspected without an HTTP request?
24. Why must a server validate data independently?
25. How might default positive ratings bias a survey?
26. Design a coastal field-survey form with station ID, salinity, depth, instrument type and notes. What constraints and labels would you need?
27. Explain what a 33/33 course result establishes and what it does not establish.
28. Propose keyboard and narrow-screen checks without changing the archived source.

## 11. Connections and future extensions

The Bookstore Page used native buttons but had no submission workflow. Semantic HTML workshops established landmarks and meaningful groups. This workshop combines these with labeled controls, native validation and form data. Tables, CSS layout, JavaScript event handling, accessible error summaries, server-side validation, secure storage and privacy design remain extensions or future work, not completed coursework.
