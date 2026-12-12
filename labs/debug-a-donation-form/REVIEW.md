# Lab 09 — Conceptual Review / Ôn tập chuyên sâu

**Activity:** Debug a Donation Form.  
**Evidence:** Learner supplied the final HTML and passing freeCodeCamp screenshot (19/19 checks). The archive retains the source markup, including IDs and control order, with trailing whitespace removed. Local parsing checks the supplied structural conditions; the official checker and practical browser/assistive-technology tests were not independently rerun.

## 1. Debugging syntax versus behavior

The original form contained closing tags for void elements and raw text beside inputs. A browser may render an apparently usable input even when its source has an invalid closing tag, because the HTML parser performs error recovery. Appearance alone does not prove valid markup or correct semantics.

```html
<!-- Incorrect: input has no end tag -->
<input type="text" name="name"></input>

<!-- Correct -->
<input type="text" name="name">
```

An `input` is a void element: it cannot contain child nodes in HTML markup and must not have an end tag. This differs from `label`, `form` and `textarea`, which are not void elements. The optional slash in `<input />` in HTML does not create a separate closing tag. The exercise uses the plain opening-only syntax.

## 2. Explicit labels and accessible names

```html
<label for="fullname" >Full Name:</label>
<input id="fullname" type="text" name="name" required>
```

The exact association is `label[for=fullname]` → `input#fullname`. A label visibly identifies a field and supplies an accessible name to native assistive technologies. Clicking a label generally focuses the corresponding text field or activates a checkbox. A bare text string next to an input supplies no explicit label relationship.

| Attribute | Purpose | Example |
| --- | --- | --- |
| `for` | Target ID of a labelable control | fullname |
| `id` | Unique identifier in the document | fullname |
| `name` | Form submission data key | name |
| `type` | Native input behavior and constraints | text |
| `required` | Boolean constraint | present |

The ID does not have to be the same as the name. The donation input uses ID donation and submitted name amount; the checkbox uses ID subscribe and submitted name newsletter. Every one of the four field labels correctly targets its control. The Send input is a native submit button whose displayed and accessible name comes from its value. It does not require a fifth label.

Explicit labels are useful even when an input already has a placeholder. A placeholder supplies a hint, not a substitute for a persistent label.

## 3. Native input types and constraints

```html
<label for="email" >Email Address:</label>
<input id="email" type="email" name="email" required>

<label for="donation" >Donation Amount ($):</label>
<input id="donation" type="number" name="amount" required>
```

The email input provides native syntactic validation and may offer an email-oriented keyboard on mobile devices. It does not establish that a mailbox exists, that the user owns it, or that it is safe to contact.

A number input participates in numeric and step validation. Without min or max, zero and negative numbers may satisfy the native constraints. Without an explicit step, the default number step is 1, with a default step base of 0 in this source. Positive fractional currency amounts such as 25.50 therefore do not satisfy the default step. This is a limitation of the exercise, not an additional requested change.

A production amount field would need an agreed currency policy, allowed range, appropriate step (for example 0.01 for cents if that is the currency policy) and server-side validation. Financial totals should use a suitable exact representation rather than relying on binary floating-point rounding. These are future extensions, not changes made to the passing exercise.

## 4. Required is a Boolean attribute

The three mandatory fields contain the attribute `required`. Both `required` and `required=""` express presence; writing `required="false"` still expresses presence and does not disable the constraint. Remove the attribute to make a field optional.

| Example (other fields valid) | Expected validity | Reason |
| --- | --- | --- |
| Empty full name | Invalid | valueMissing |
| Empty email | Invalid | valueMissing |
| Email learner | Invalid | typeMismatch |
| Email learner@example.com | Valid | Native syntax accepted |
| Empty amount | Invalid | valueMissing |
| Amount 25 | Valid | Numeric and step constraints |
| Amount 0 or -25 | Valid | No positive minimum |
| Amount 25.50 | Invalid | stepMismatch |
| Unchecked Subscribe | Valid | Optional checkbox |

A whitespace-only text field may satisfy required; it does not necessarily represent a real name. The submit input is not a field requiring a value from the user. The checkbox must remain optional; requiring it would compel subscription rather than collect a voluntary choice.

## 5. Checkbox, submission and privacy

```html
<label for="subscribe" >Subscribe</label>
<input id="subscribe" type="checkbox" name="newsletter">

<input type="submit" value="Send">
```

The initial checkbox is unchecked. When checked, it contributes the pair newsletter=on because no explicit value is supplied. When unchecked, it is omitted from the submitted entry list rather than automatically producing false. The submit input has a value but no name and contributes no named field in this exercise.

There is no method or action attribute. A valid ordinary submission would use the default GET method and target the document's current URL, potentially exposing name, email and amount in a query string. No donation transaction, payment processing, server validation, data persistence or newsletter service is implemented. A real service needs a deliberately configured backend, privacy safeguards, an appropriate submission method and server-side validation. Use fictitious data and inspect form data without submitting it.

## 6. Read-only inspection in Developer Tools

After opening the local HTML in a browser, inspect the following examples in Console. They are intended for manual practice; they were not independently executed during archive preparation.

```js
const form = document.querySelector("form");
const inputs = [...form.querySelectorAll("input")];
const labels = [...form.querySelectorAll("label")];

inputs.map(i => ({
  id: i.id,
  name: i.name,
  type: i.type,
  required: i.required
}));

labels.map(l => ({
  text: l.textContent,
  target: l.htmlFor,
  matches: l.control?.id === l.htmlFor
}));

form.checkValidity();
inputs.slice(0, 3).map(i => ({
  id: i.id,
  valueMissing: i.validity.valueMissing,
  typeMismatch: i.validity.typeMismatch,
  stepMismatch: i.validity.stepMismatch
}));

[...new FormData(form).entries()];
```

Expected source inventory: one form, five input elements, four labels, three required inputs, four unique IDs and four matching associations. With empty fields, form validity is false. Use fictional inputs and avoid submitting the form. Check label activation with a mouse and keyboard navigation with Tab and Space; verify accessible names in the browser accessibility inspector and, if available, a screen reader.

## 7. Typical mistakes

| Mistake | Consequence | Correction |
| --- | --- | --- |
| Add an end tag to input | Invalid HTML source despite parser repair | Use a void input without end tag |
| Add label text but no for/ID link | No explicit control association | Match for to a unique ID |
| Set for to name instead of the actual ID | Incorrect target if the two values differ | Match fullname, email, donation or subscribe |
| Duplicate IDs | Ambiguous relationships | Keep document IDs unique |
| Use type text for email | Native email-specific checking is lost | Use type email |
| Add required to checkbox | Makes optional consent compulsory | Omit required |
| Write required="false" | Attribute is still present | Remove it |
| Assume required rejects negative donations | No range constraint | Define a business rule separately |
| Assume passing tests proves a working payment service | Backend and payment processing not tested | Separate source checks from real behavior |

## 8. Transfer to KN Origin Lab and engineering web interfaces

A coastal monitoring form can use explicit labels for station name, contact email and measurement input, such as water level (m) or salinity (ppt). Give each input a unique ID, meaningful name and visible unit. Use optional checkboxes only for voluntary choices. Native validation can reject missing or malformed values, but scientifically meaningful limits, datum, units, uncertainty and quality flags still need explicit domain rules. Negative water level relative to a reference datum may be legitimate, while negative donation amounts are not a sensible default business rule. Validity depends on the meaning of the data.

## 9. Technical vocabulary — British English IPA

| Term | IPA | Vietnamese |
| --- | --- | --- |
| Debug | /diːˈbʌɡ/ | Gỡ lỗi |
| Donation | /dəʊˈneɪ.ʃən/ | Khoản quyên góp |
| Charity | /ˈtʃær.ə.ti/ | Tổ chức từ thiện |
| Form | /fɔːm/ | Biểu mẫu |
| Void element | /vɔɪd ˈel.ɪ.mənt/ | Phần tử rỗng |
| Closing tag | /ˈkləʊ.zɪŋ tæɡ/ | Thẻ đóng |
| Label | /ˈleɪ.bəl/ | Nhãn |
| Associate | /əˈsəʊ.si.eɪt/ | Liên kết |
| Corresponding | /ˌkɒr.ɪˈspɒn.dɪŋ/ | Tương ứng |
| Identifier | /aɪˈden.tɪ.faɪ.ə/ | Định danh |
| Input field | /ˈɪn.pʊt fiːld/ | Trường nhập liệu |
| Required | /rɪˈkwaɪəd/ | Bắt buộc |
| Optional | /ˈɒp.ʃən.əl/ | Tùy chọn |
| Checkbox | /ˈtʃek.bɒks/ | Hộp kiểm |
| Subscribe | /səbˈskraɪb/ | Đăng ký nhận tin |
| Newsletter | /ˈnjuːzˌlet.ə/ | Bản tin |
| Submit | /səbˈmɪt/ | Gửi biểu mẫu |
| Constraint | /kənˈstreɪnt/ | Ràng buộc |
| Validation | /ˌvæl.ɪˈdeɪ.ʃən/ | Kiểm tra tính hợp lệ |
| Accessible name | /əkˈses.ə.bəl neɪm/ | Tên có khả năng tiếp cận |
| Consent | /kənˈsent/ | Sự đồng ý |
| Donation amount | /dəʊˈneɪ.ʃən əˈmaʊnt/ | Số tiền quyên góp |
| Query string | /ˈkwɪə.ri strɪŋ/ | Chuỗi truy vấn |
| Boolean attribute | /ˈbuː.li.ən ˈæt.rɪ.bjuːt/ | Thuộc tính Boolean |

Pronunciation note: stress the second syllable in donate, donation, submit and subscribe; stress the first syllable in label and checkbox. In British English, newsletter commonly begins with /njuːz/, while American English often uses /nuːz/.

## 10. Self-assessment — answer independently

### Remember
1. What is a void element?
2. Why must input not have a closing tag?
3. What is the purpose of label?
4. What do the for and id attributes connect?
5. What does the name attribute represent?
6. What is a Boolean attribute?
7. What are the five input types used in this form? Include the submit and checkbox controls.

### Understand
8. Why can malformed HTML still look correct in a browser?
9. Why is raw text beside a control not equivalent to a label?
10. Why are fullname and name allowed to differ?
11. How does email differ from text as an input type?
12. Why does required="false" not make a field optional?
13. Why does Send not need a separate label?
14. Why should the newsletter checkbox remain optional?

### Apply
15. Write a label/input pair with different ID and name values.
16. Correct an input that has an invalid end tag.
17. Predict the validity of an empty required amount.
18. Predict the validity of 0, -25 and 25.50 under the supplied number constraints.
19. Inspect checkbox data when selected and unselected.
20. Use label.control to verify all four associations.
21. Inspect tab order and label activation in a local browser.

### Analyze and design
22. Explain why a valid email string does not prove mailbox ownership.
23. What is the risk of a valid GET submission containing personal details?
24. Explain what the 19 freeCodeCamp checks establish and what they do not establish.
25. Design an appropriate positive currency constraint as a future extension.
26. Explain why client-side validation cannot replace server-side validation.
27. Design an accessible coastal measurement form with explicit units and domain constraints.
28. Compare a source parser, browser validation and an assistive-technology audit as three distinct verification methods.

Continue to the [cumulative conceptual review](../../RWD_REVIEW.md).
