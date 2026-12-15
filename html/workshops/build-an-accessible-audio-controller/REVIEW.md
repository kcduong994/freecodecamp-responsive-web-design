# Workshop 15 — Conceptual Review / Ôn tập chuyên sâu

**Activity** — Build an Accessible Audio Controller. The learner showed 7/7 steps completed on freeCodeCamp. This review follows the original HTML. Browser and screen-reader checks below are manual exercises.

## Page outline and control responsibilities

Read the document in source order. The document title identifies the tab. The `h1` gives the page a visible heading. Play and Mute are real button elements, so the browser supplies button roles, focus and keyboard activation. The wrapper groups the slider with its visible text. It has no landmark role. Focus moves from the first button to the slider and then to Mute. The non-interactive spans do not add Tab stops.

A full audio player would need a media source and event handling. In this exercise you can activate a button and move a slider. Those behaviors are provided by the elements, and the exercise stops at the interface.

## Native controls and accessible names

The browser exposes a native `button` as a button and uses its text as the name. Play and Mute each have meaningful visible names. The explicit `type="button"` selects ordinary button behavior. If the button is later placed in a form, this type avoids acting as its submit button.

The browser exposes `input type="range"` as a slider. In the exercise, 0 and 100 are the endpoints and 50 is the initial value. The default step is 1. Changing the control changes its current value. Connecting this value to sound would be a separate implementation step. [WHATWG HTML — Range state](https://html.spec.whatwg.org/multipage/input.html#range-state-(type=range))

## Range model and state

| Quantity | Source or DOM property | Expected output |
| --- | --- | --- |
| Lower bound | `min` | 0 |
| Upper bound | `max` | 100 |
| Initial value | `getAttribute('value')` | "50" |
| Current numeric value | `valueAsNumber` | 50 at load, then changes with input |
| Explicit step | `getAttribute('step')` | null |
| Effective default step | HTML range state | 1 |

Try moving from 50 to 51 using an arrow key. The source attribute stays at "50" and the current value becomes 51. The range exposes a role and a value as distinct properties. **Volume Adjust the sound level** is the accessible name at any position. A percentage or a unit label might be useful in a different control, depending on how the application interprets its range. [WHATWG HTML — Range state](https://html.spec.whatwg.org/multipage/input.html#range-state-(type=range))

## How the slider gets its name

```html
<span id="volume-label">Volume</span>
<span id="volume-description">Adjust the sound level</span>
<input type="range" min="0" max="100" value="50"
  aria-labelledby="volume-label volume-description">
```

The attribute contains two space-separated ID references. The accessible-name calculation takes the referenced text in attribute order, so the expected name is **Volume Adjust the sound level**. The ID `volume-description` is an identifier. Its semantic use follows from the attribute that references it. Here the instruction contributes to the name. [W3C WAI — Providing Accessible Names and Descriptions](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/)

| Mechanism | Role |
| --- | --- |
| `<label for="volume">` | Use visible text as a native label when the input has `id="volume"`. |
| `aria-label="Volume"` | Supply a literal accessible name. |
| `aria-labelledby="volume-label"` | Refer to text in an existing element to supply the name. |
| `aria-describedby="volume-description"` | Refer to help text for a separate accessible description. |

For a future widget that calls for a shorter name, one can reference the first span with `aria-labelledby` and the second with `aria-describedby`. The archived exercise uses the two references in `aria-labelledby` exactly as submitted.

## Walk the references

| Position in the ID list | ID | Text contribution |
| --- | --- | --- |
| 1 | `volume-label` | Volume |
| 2 | `volume-description` | Adjust the sound level |

Read the attribute tokens from left to right and look up the corresponding elements by their IDs. An ID is a lookup key. Renaming the second span requires changing the token that references it. Reversing the tokens changes the expected name to **Adjust the sound level Volume**. Keeping only the first token yields **Volume**. These are diagnostic thought experiments for a temporary copy of the DOM. The official source keeps both tokens in its original order.

In this workshop both strings contribute to the slider's name. To separate the name from supplemental help in a later exercise, use the first ID with `aria-labelledby` and the second with `aria-describedby`. Compare this to Checkout Page, which gets its form control name from a visible label and its formatting instruction from the latter property. [W3C WAI — Accessible Names and Descriptions](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/)

## Acceptance matrix

| Check area | Expected markup | Manual browser check |
| --- | --- | --- |
| Page heading | One `h1` with Audio Controls | Heading visible |
| Play | Native button, name Play | Reachable using Tab and activation keys |
| Slider | Native range input with 0, 100 and initial 50 | Can change and report current value |
| Visible text | Two spans with distinct IDs | Both strings visible |
| Name | Two references in the expected order | Computed name includes both strings |
| Mute | Native button, name Mute | Final Tab stop in page order |

## Read-only Console inspection

Open the HTML directly and run the following in Developer Tools. These expressions can be run before and after moving the slider. They inspect existing markup and can stay entirely in the Console.

```js
const range = document.querySelector('input[type="range"]');
const tokens = range.getAttribute('aria-labelledby').trim().split(/\s+/);
const names = tokens.map(id => document.getElementById(id)?.textContent.trim());
console.table(tokens.map((id, index) => ({ id, text: names[index] })));
console.log(names.join(' '));
console.log({
  minimum: range.min,
  maximum: range.max,
  initialValue: range.getAttribute('value'),
  currentValue: range.valueAsNumber,
  stepAttribute: range.getAttribute('step')
});
console.log([...document.querySelectorAll('button')].map(b => b.textContent.trim()));
```

Expect two resolved strings, `Volume Adjust the sound level`, bounds of 0 and 100, and the button texts Play and Mute. Immediately after load the initial and current values are both 50, with the initial attribute returned as a string. Inspect the input in the browser's Accessibility panel for the actual computed name, role and value. The Console's string join demonstrates this simple case. The browser performs the complete accessible name computation.

## Kiểm tra và gỡ lỗi

| Hiện tượng | Kiểm tra |
| --- | --- |
| Slider hiện trên trang nhưng thiếu tên trong cây accessibility | Kiểm tra `aria-labelledby`, dấu cách giữa các ID và cách viết từng ID. |
| Tên thiếu từ Volume hoặc hướng dẫn xuất hiện trước tên | Đối chiếu nội dung các span và thứ tự ID trong thuộc tính. |
| Thanh trượt không bắt đầu ở giữa | Kiểm tra `min`, `max`, `value` và xem giá trị hiện tại sau tương tác. |
| Không thấy vị trí khi di chuyển bằng Tab | Kiểm tra thứ tự focus và chỉ báo focus trong trình duyệt. |
| Nút Play hoặc Mute không tác động đến âm thanh | Kiểm tra phần kết nối media và xử lý sự kiện khi triển khai ứng dụng thực tế. |

Có thể áp dụng cùng nguyên tắc cho thanh điều chỉnh hệ số phóng đại vector dòng chảy. Đặt tên đúng chức năng, công bố đơn vị hoặc miền giá trị khi cần, rồi kiểm tra bằng bàn phím và cây accessibility.

## Từ vựng và phát âm Anh–Anh

Cách đọc gợi ý chỉ gần đúng. Chữ in hoa đánh dấu trọng âm.

| Từ hoặc cụm từ | IPA (UK) | Cách đọc gợi ý | Nghĩa |
| --- | --- | --- | --- |
| ARIA | /ˈɑː.ri.ə/ | AA-ri-ờ | Accessible Rich Internet Applications |
| Accessible | /əkˈses.ə.bəl/ | ờk-SES-ờ-bồ | Có khả năng tiếp cận |
| Audio controls | /ˈɔː.di.əʊ kənˈtrəʊlz/ | O-đi-âu cờn-TRÂULZ | Các điều khiển âm thanh |
| Play | /pleɪ/ | plây | Phát |
| Mute | /mjuːt/ | miuut | Tắt tiếng |
| Volume | /ˈvɒl.juːm/ | VOL-yuum | Âm lượng |
| Slider | /ˈslaɪ.də/ | SLAI-đờ | Thanh trượt |
| Range | /reɪndʒ/ | râyndj | Khoảng giá trị |
| Step | /step/ | step | Bước điều chỉnh |
| Accessible name | /əkˈses.ə.bəl neɪm/ | ờk-SES-ờ-bồ nâym | Tên dành cho công nghệ hỗ trợ |
| Label | /ˈleɪ.bəl/ | LÂY-bồ | Nhãn |
| Description | /dɪˈskrɪp.ʃən/ | đi-SKRIP-shần | Mô tả hoặc hướng dẫn bổ sung |
| Screen reader | /ˈskriːn ˌriː.də/ | skriin RII-đờ | Trình đọc màn hình |
| Adjust the sound level | /əˈdʒʌst ðə saʊnd ˈlev.əl/ | ờ-JẤST đờ saund LE-vồ | Điều chỉnh mức âm thanh |

Nhấn âm đầu trong *volume* và *slider*. Trong *description*, nhấn âm /skrɪp/. Đọc `aria-labelledby` thành *ARIA labelled by*.

## Self-assessment

1. What is the browser-tab title?
2. What is the main heading?
3. What are the two button labels?
4. Why does each button explicitly use type button?
5. Which element provides the slider?
6. What are the minimum, maximum and starting value?
7. What is the default step?
8. Which element contains Volume?
9. Which element contains the visible help text?
10. How are the two identifiers separated?
11. Why must each referenced ID be unique?
12. What is the slider's expected accessible role?
13. What is its expected accessible name?
14. What happens if the ID order is reversed?
15. Which text would contribute if only volume-label were referenced?
16. How does aria-label obtain its text?
17. How does aria-labelledby obtain its text?
18. When would aria-describedby be useful?
19. What does a native label's for attribute reference?
20. Why can the visible label and the accessible description be tested separately?
21. In what order should Tab reach the interactive controls?
22. How would you change the range value using a keyboard?
23. Where would you inspect the computed name in developer tools?
24. How would you check whether the current value updates in the accessibility tree?
25. What behavior would still be needed to play actual audio?
26. What state would a functioning Mute control need to communicate?
27. How would you verify the edge values of the slider?
28. Adapt the pattern to a coastal-model display slider and propose its label, units and bounds.
## Connections and engineering transfer

For a current-vector scale control in KN Origin Lab, first distinguish the displayed scale factor from a simulated flow speed. Use a native slider with a label such as **Vector scale** and describe what the factor means. A dimensionless visual factor and a data value measured in metres per second answer different questions. If a displayed factor of 1.0 represents the original drawing scale, document that convention and test both extremes with the keyboard. When the control is connected to the map, verify the map update separately from the accessible name and value.

Continue to the [workshop README](./README.md) and [cumulative Part 25](../../../RWD_REVIEW.md#part-25--build-an-accessible-audio-controller).
