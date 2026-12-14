# Workshop 15 Review — Build an Accessible Audio Controller

## Native controls and accessible names

The browser exposes a native `button` as a button and uses its text as the name. Play and Mute each have meaningful visible names. The explicit `type="button"` selects ordinary button behavior. If the button is later placed in a form, this type avoids acting as its submit button.

The browser exposes `input type="range"` as a slider. In the exercise, 0 and 100 are the endpoints and 50 is the initial value. The default step is 1. Changing the control changes its current value. Connecting this value to sound would be a separate implementation step. [WHATWG HTML — Range state](https://html.spec.whatwg.org/multipage/input.html#range-state-(type=range))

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

| Từ hoặc cụm từ | IPA | Nghĩa |
| --- | --- | --- |
| ARIA | /ˈɑː.ri.ə/ | Accessible Rich Internet Applications |
| Accessible | /əkˈses.ə.bəl/ | Có khả năng tiếp cận |
| Audio controls | /ˈɔː.di.əʊ kənˈtrəʊlz/ | Các điều khiển âm thanh |
| Play | /pleɪ/ | Phát |
| Mute | /mjuːt/ | Tắt tiếng |
| Volume | /ˈvɒl.juːm/ | Âm lượng |
| Slider | /ˈslaɪ.də/ | Thanh trượt |
| Range | /reɪndʒ/ | Khoảng giá trị |
| Step | /step/ | Bước điều chỉnh |
| Accessible name | /əkˈses.ə.bəl neɪm/ | Tên dành cho công nghệ hỗ trợ |
| Label | /ˈleɪ.bəl/ | Nhãn |
| Description | /dɪˈskrɪp.ʃən/ | Mô tả hoặc hướng dẫn bổ sung |
| Screen reader | /ˈskriːn ˌriː.də/ | Trình đọc màn hình |
| Adjust the sound level | /əˈdʒʌst ðə saʊnd ˈlev.əl/ | Điều chỉnh mức âm thanh |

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
