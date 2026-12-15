# Certification Project 01 — Conceptual Review / Ôn tập chuyên sâu

**Activity:** Build a Survey Form.
**Evidence:** The learner supplied the complete HTML and a final passing screenshot with Submit and continue available (44 checks). The archive revises the placeholder questions into a coastal-engineering survey, preserving the required HTML identifiers. Local HTML inspection checks the 44 supplied structural conditions; native behavior examples describe expected results for manual browser inspection. Independent official checker retesting, browser execution and accessibility audits are not claimed.

## 1. Survey structure and semantic grouping

A survey form is a structured way to collect responses to questions. The page header introduces the survey and its purpose; the main region contains the form. The `form` associates controls with a submission. Four `fieldset` elements group questions, and each `legend` supplies a group title.

```html
<fieldset>
  <legend>Professional background</legend>
  <label for="dropdown">Which role best describes you?</label>
  <select id="dropdown" name="role">
    <option value="" disabled selected>Choose your role</option>
    <option value="student">Student</option>
    <option value="researcher">Researcher</option>
    <option value="engineer">Engineer</option>
    <option value="other">Other</option>
  </select>
</fieldset>
```

A fieldset is semantic grouping, not a requirement to draw a particular visual border. A legend identifies the group while individual labels name its controls. The exercise requires specific elements and IDs, not CSS or a particular visual style.

## 2. Label, identifier, name and value

```html
<label id="name-label" for="name">Full name (required):</label>
<input id="name" type="text" name="full-name"
  placeholder="Enter your full name" required />
```

| Construct | Role |
| --- | --- |
| `id="name-label"` | Identifies the label for the specified tests |
| `for="name"` | Associates the label with the control whose ID is name |
| `id="name"` | Identifies the input in the document |
| `name="full-name"` | Defines the submitted data key |
| `type="text"` | Selects native text-input behavior |
| `placeholder` | Supplies a short hint, not a default value or label |
| `required` | Makes an empty value invalid |

The ID must be unique; multiple controls can intentionally share a name. In the original submission the labels had IDs but no `for` attributes. The revised form adds explicit associations and useful label text, so clicking a label can activate or focus the corresponding control. A text input's current value, not its placeholder, is represented in FormData.

## 3. Native constraint validation

```html
<input id="email" type="email" name="email"
  placeholder="e.g., learner@example.com" required />
<input id="number" type="number" name="experience"
  min="0" max="50" step="1" placeholder="e.g., 3" required />
```

| Input case (other fields valid) | Expected validity | Reason |
| --- | --- | --- |
| Empty name | Invalid | valueMissing |
| Empty email | Invalid | valueMissing |
| Email `learner` | Invalid | typeMismatch |
| Email `learner@example.com` | Valid | Native email syntax accepted |
| Blank experience | Invalid | valueMissing |
| Experience −1 | Invalid | rangeUnderflow |
| Experience 0 or 50 | Valid | Inclusive constraints |
| Experience 51 | Invalid | rangeOverflow |
| Experience 3.5 | Invalid | stepMismatch |

A number control may reject nonnumeric characters while typing or flag bad input, depending on browser and input method. It is not equivalent to a text input with only a numeric placeholder. Some browsers allow temporary signs, decimal points or exponent notation while editing. Evaluate the final numeric value and constraints rather than assuming every nondigit is blocked. The `required` attribute is Boolean: writing `required="false"` still makes the field required. Email validation does not verify mailbox existence or ownership. Name validation does not necessarily reject whitespace-only text. Client-side validation is not a security boundary.

## 4. Dropdown and option values

The dropdown has four selectable roles and a disabled selected prompt with an empty value. The prompt provides a neutral initial state instead of suggesting a role. This select is optional; there is no required attribute. A disabled option is not a submittable choice, so the initial selection alone does not produce a role entry. After choosing Researcher, the submitted key is role and its value is researcher. Display text and machine-readable value are separate.

## 5. Radio groups and checkboxes

```html
<input id="hydrodynamics" name="modeling-interest" type="radio"
  value="hydrodynamics" />
<label for="hydrodynamics">Hydrodynamics</label>
<input id="sediment-transport" name="modeling-interest" type="radio"
  value="sediment-transport" />
<label for="sediment-transport">Sediment transport</label>
```

Radio controls with the same name in the same form constitute a single-choice group. This survey has three radios, initially unchecked. Checkboxes with the shared name topics are independent; four choices can be selected in any combination. Checked controls supply their own name/value pair. Unchecked controls are omitted rather than serialized as false. A group of checkboxes may yield repeated keys, for example topics=waves and topics=salinity. Do not give radios unique names merely to make them individually identifiable; use distinct IDs for the labels.

## 6. Textarea and submission

```html
<label for="comments">Additional comments or research interests:</label>
<textarea id="comments" name="comments" rows="5" cols="35"
  placeholder="Share your ideas here"></textarea>
```

A textarea accepts multiline content. Rows and columns indicate an approximate visible size rather than limits on content. The empty initial content is intentional; indentation between the tags can otherwise become part of the initial text.

The submit button is `button#submit[type="submit"]`. Interactive submission normally triggers native validation. If valid, the form's default submission follows its method and action. The archive uses POST, with no action attribute, so the default target is the current document. Unlike the Hotel Feedback Form workshop, there is no configured collection endpoint. A local file or static hosting service may not accept POST. Successful validation is not proof a response is saved. POST does not encrypt data; production deployment requires appropriate HTTPS, consent, server validation and controlled storage.

## 7. Read-only browser inspection and acceptance criteria

Open the archived page and use fictional inputs. The following Developer Tools Console expressions inspect the DOM and current state without sending a request:

```js
const form = document.querySelector('#survey-form');
const number = document.querySelector('#number');
console.log(form.checkValidity(), number.validity);
console.log([...form.querySelectorAll('label')].map(label =>
  [label.textContent.trim(), label.control?.id]));
console.log([...new FormData(form).entries()]);
console.log(new FormData(form).getAll('topics'));
```

After entering a fictional name, valid example email, experience 0, choosing Researcher, Hydrodynamics, Wave dynamics and Salinity intrusion, the expected form data includes full-name, email, experience ("0"), role ("researcher"), modeling-interest ("hydrodynamics"), two topics entries ("waves" and "salinity") and comments (empty if untouched). HTML form data values here are strings. The submit button has no name and contributes no entry. Inspect FormData rather than clicking Submit with personal data.

| Supplied checks | Required structure / behavior | Archived implementation |
| --- | --- | --- |
| 1–5 | Nonempty title, description and survey form | Required elements and IDs |
| 6–13 | Required name and email inputs | text and email, both inside form |
| 14–18 | Numeric input, min and max | number, 0–50, inside form |
| 19–27 | Three descriptive labels | Required IDs, associated controls, inside form |
| 28–30 | Three placeholders | Nonempty meaningful hints |
| 31–33 | Dropdown with usable choices | Four enabled options inside form |
| 34–38 | Named radio group with values | Three mutually exclusive radio choices |
| 39–40 | Checkbox choices with values | Four independent choices |
| 41 | Textarea | Named comments inside form |
| 42–44 | Submit control | Native button with required ID and type |

The 44 structural conditions are checked locally using an HTML parser; the official curriculum test suite is not independently rerun. The example browser constraint checks and FormData comparisons are manual inspection instructions, not executed browser results. No real survey submissions are sent.

## 8. Typical errors and debugging

| Symptom | Likely cause | Inspection / correction |
| --- | --- | --- |
| FreeCodeCamp cannot find the field | Misspelled or changed required ID | Compare the specified IDs exactly |
| Clicking a label does not focus a field | Incorrect or missing for/id association | Inspect label.control |
| Field absent from FormData | Missing name, disabled or unchecked control | Inspect names, state and current entries |
| Two radio options remain selected | Different names or form ownership | Inspect group names |
| Earlier checkbox choice disappears | Backend reads only one repeated value | Inspect getAll('topics') |
| Empty or malformed email accepted | Incorrect type or missing required | Inspect type and validity flags |
| Out-of-range value accepted during typing | Native validation runs at submission, not necessarily every keystroke | Check validity and min/max |
| Number 3.5 is invalid | Step is 1 | Define whether fractional years are allowed |
| Placeholder disappears while typing | Expected hint behavior | Keep a visible associated label |
| Valid form does not save data | No collection endpoint | Separate frontend validation from server storage |
| Form difficult to use on a narrow screen | Default browser layout, no responsive CSS | Resize and inspect keyboard navigation |

## 9. Engineering connection / Ứng dụng kỹ thuật

Survey design transfers to coastal field observations and numerical modeling interfaces. For example, a field-observation form might collect a station ID, time, water depth (m), salinity (with an explicitly stated convention), instrument type and notes. A modeling form might collect a solver choice, scenario identifier and a time step with its units. Define physical constraints from the intended dataset rather than copying the illustrative 0–50 experience range. Distinguish a genuine zero from missing data. Browser checks do not establish scientific consistency, calibration or model stability; those require domain-specific and server-side checks.

## 10. English vocabulary / Từ vựng chuyên ngành

British English IPA; Vietnamese-style readings are approximate. Capital letters indicate stress.

| Term | IPA (UK) | Cách đọc gợi ý | Nghĩa |
| --- | --- | --- | --- |
| Survey | /ˈsɜː.veɪ/ | SƠ-vây | Khảo sát |
| Form | /fɔːm/ | foorm | Biểu mẫu |
| Certification | /ˌsɜː.tɪ.fɪˈkeɪ.ʃən/ | sơ-ti-fi-KÂY-shần | Chứng nhận |
| Description | /dɪˈskrɪp.ʃən/ | đi-SKRIP-shần | Mô tả |
| Input | /ˈɪn.pʊt/ | IN-put | Trường nhập |
| Label | /ˈleɪ.bəl/ | LÂY-bồ | Nhãn |
| Identifier | /aɪˈden.tɪ.faɪ.ə/ | ai-ĐEN-ti-fai-ờ | Định danh |
| Placeholder | /ˈpleɪsˌhəʊl.də/ | PLÂYS-hâu-đờ | Nội dung gợi ý |
| Required | /rɪˈkwaɪəd/ | ri-KWAI-ờđ | Bắt buộc |
| Optional | /ˈɒp.ʃən.əl/ | OP-shờ-nồ | Không bắt buộc |
| Dropdown | /ˈdrɒp.daʊn/ | DROP-đao-n | Danh sách thả xuống |
| Radio button | /ˈreɪ.di.əʊ ˌbʌt.ən/ | RÂY-đi-âu bát-tần | Nút chọn đơn |
| Checkbox | /ˈtʃek.bɒks/ | CHEK-boks | Ô đánh dấu |
| Fieldset | /ˈfiːld.set/ | FIILD-set | Nhóm trường nhập |
| Legend | /ˈledʒ.ənd/ | LE-jầnđ | Tiêu đề nhóm |
| Constraint | /kənˈstreɪnt/ | cờn-STRÂYNT | Ràng buộc |
| Validation | /ˌvæl.ɪˈdeɪ.ʃən/ | va-li-ĐÂY-shần | Kiểm tra hợp lệ |
| Range | /reɪndʒ/ | rây-nj | Khoảng giá trị |
| Step | /step/ | step | Bước tăng |
| Submit | /səbˈmɪt/ | sờb-MÍT | Gửi dữ liệu |
| Experience | /ɪkˈspɪə.ri.əns/ | ik-SPIA-ri-ờns | Kinh nghiệm |
| Hydrodynamics | /ˌhaɪ.drəʊ.daɪˈnæm.ɪks/ | hai-drâu-đai-NAM-iks | Thủy động lực học |
| Sediment transport | /ˈsed.ɪ.mənt ˈtræn.spɔːt/ | SE-đi-mờnt TRAN-spoot | Vận chuyển bùn cát |
| Accessibility | /əkˌses.əˈbɪl.ə.ti/ | ặc-se-sờ-BI-lờ-ti | Khả năng tiếp cận |

## 11. Self-assessment / Câu hỏi tự ôn tập (chưa có đáp án)

1. What distinguishes a survey form from an ordinary static document?
2. Why are the exact IDs necessary for the curriculum tests?
3. What roles do header and main play?
4. Why are related input controls grouped using fieldset and legend?
5. How do the ID of a label and its for attribute differ?
6. How do the id, name and value of an input differ?
7. Why is a placeholder not a replacement for a label?
8. What happens when a required text field is empty?
9. Does required="false" disable the constraint? Explain.
10. What does type="email" verify? What does it not verify?
11. Why does the experience field permit zero?
12. Will −1, 50, 51 and 3.5 pass the number constraints?
13. How do min, max and step interact?
14. Why might a number input temporarily accept an exponent character?
15. What is the purpose of the disabled selected option?
16. How does the dropdown's visible label differ from its option value?
17. Why must radios in a single-choice group share a name?
18. Why do radios and checkboxes need unique IDs?
19. Can several checkboxes share one name and remain selected?
20. What happens to unchecked controls in FormData?
21. How can repeated topics keys be inspected without submission?
22. Does textarea rows=5 limit comments to five lines?
23. What happens when a submit button is activated with invalid required fields?
24. Why does a valid form not necessarily save a response?
25. Does POST protect data by itself? Explain.
26. What can the original checker establish compared with the local browser inspection?
27. Design a field observation survey with named fields, units, ranges and accessible labels.
28. Propose keyboard, narrow-screen, privacy and server-validation checks for a future production survey.

## 12. Connections and future extensions

Workshop 11 introduced structured controls, native validation and an external POST destination. This project independently combines them with exact acceptance IDs, meaningful labels and single- and multiple-choice questions. Workshop 12 and Lab 08 organized data records for display; a survey collects records that could eventually be presented in such tables. Future work includes responsive CSS, custom validation messages, JavaScript handling, backend validation, privacy-aware data handling and keyboard and assistive-technology audits.
