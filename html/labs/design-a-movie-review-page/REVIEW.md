# Lab 11 — Conceptual Review / Ôn tập chuyên sâu

**Activity** — Design a Movie Review Page. The learner completed the original lab with 15/15 checks. The revised page replaces placeholders with a coherent fictional movie review and retains the required semantic structure.

## 1. Page landmarks and heading order

The browser tab uses the document `title`. The visible `h1` identifies the film and sits inside the `main` landmark. A reader encounters the poster and synopsis next, then the score, followed by the cast heading and list. This source order is the reading order of the exercise.

| Markup | Role in the page | How to inspect |
| --- | --- | --- |
| `main` | Dominant page content | Locate the main landmark in the accessibility tree. |
| `h1` | Film title | Count heading level 1 inside main. |
| `h2` | Introduces Cast Members | Confirm it follows the second paragraph. |
| `ul` and `li` | Group three cast entries | Confirm the list is the next element after its heading. |

A jump from the title to Cast Members happens by heading level rather than by the visual size of letters. The lab keeps the markup simple enough to inspect directly without stylesheet rules or scripts.

## 2. Poster and meaningful alternative text

The poster carries visual information about the setting: a musician on stage and a city silhouette. The alt text describes that image, so the same visual context is available when someone cannot see it. The synopsis comes after the image and explains the plot in a separate paragraph. Avoid stuffing the full synopsis or rating into the poster’s alt text, since those already have their own places in the reading order.

```html
<img
  src="https://cdn.freecodecamp.org/curriculum/labs/rise-beyond-2.png"
  alt="Rise Beyond poster showing a guitarist on stage against a golden city skyline"
  width="280"
>
```

Inspect the rendered image if you change `src`. A descriptive alt for one image can become inaccurate when reused for a replacement. This particular course preview shows a guitarist and a golden skyline, so the archived synopsis also centres on music. Loading the image requires a working external URL. Its alternative text remains a distinct part of the HTML. [W3C WAI — Informative Images](https://www.w3.org/WAI/tutorials/images/informative/)

## 3. Rating as visual and textual information

```html
<p>
  <b>Movie Rating:</b>
  <span aria-hidden="true">⭐⭐⭐⭐⭐⭐⭐⭐⭐☆</span>
  (9.2/10)
</p>
```

| Piece | Purpose |
| --- | --- |
| `<b>Movie Rating:</b>` | Draw attention to the exercise’s required label. |
| `<span aria-hidden="true">` | Display the decorative star sequence while omitting it from the accessibility tree. |
| `(9.2/10)` | Keep the exact rating available as ordinary text after the span. |

The paragraph has three pieces in that order. The score must remain outside the span. Applying the attribute to the whole paragraph would also hide the label and score from the accessibility tree. Omitting the attribute can add a verbose sequence of symbol announcements in some browser and screen reader combinations. It does not remove the visual characters. This pattern applies when another available representation carries the information. [WAI-ARIA — aria-hidden](https://www.w3.org/TR/wai-aria-1.2/#aria-hidden)

Count nine `⭐` symbols and one `☆`. The visual is a whole-star approximation of 9.2/10. A future update to the sample score should review both representations together. For example, 8/10 would normally use eight filled and two empty positions.

## 4. Cast list and inline text

```html
<ul>
  <li><b>James Holloway</b> as Ethan Carter</li>
  <li><b>Maya Chen</b> as Nora Carter</li>
  <li><b>Daniel Park</b> as Mr. Han</li>
</ul>
```

The list marks each actor–character pair as one item. The `b` element encloses only the actor name. The text ` as ` and the character remain in the same list item. The exercise requires `b`; this element draws attention to a fragment without supplying the strong-importance semantics of `strong`. The actor names and roles in this educational version are samples.

## 5. Acceptance matrix

| Checks | Condition | Expected in the archive |
| --- | --- | --- |
| 1–2 | Main contains the movie heading | One main and its h1 reads Rise Beyond |
| 3–4 | Descriptive poster follows h1, then synopsis | One img with meaningful alt and a following text paragraph |
| 5–7 | Second paragraph contains the rating label and span | Exact label in b, then the star span |
| 8 | Ten accepted symbols; numerical score follows the span | Nine filled, one empty; (9.2/10) |
| 9 | Decorative stars are hidden from the accessibility tree | Span carries `aria-hidden="true"` |
| 10–12 | Cast heading follows the rating paragraph | h2 with exact text Cast Members |
| 13–15 | List follows h2, with multiple actor–character pairs | Three li elements, each with b followed by ` as …` |

The archive was checked for structure and consistency. The screenshot records the official result for the learner’s earlier version.

## 6. Read-only browser inspection

Open the file and run the following expressions in Developer Tools → Console. These expressions read the existing DOM and do not change the page.

```js
const main = document.querySelector('main');
const [, poster, , rating, castHeading, cast] = main.children;
const stars = rating.querySelector('span');

console.log([...main.children].map(element => element.localName));
console.log(poster.alt, poster.complete, poster.naturalWidth);
console.log(rating.querySelector('b').textContent);
console.log([...stars.textContent.trim()].length, stars.getAttribute('aria-hidden'));
console.log(stars.nextSibling.textContent.trim());
console.log(castHeading.textContent, [...cast.children].map(li => li.textContent.trim()));
```

Expect the sequence `h1, img, p, p, h2, ul`, the label **Movie Rating:**, a symbol count of **10**, hidden value **true**, score text **(9.2/10)** and **three** cast records. If the poster loads, its natural width is greater than zero. A complete image with natural width zero can indicate a load failure. The Console reads the DOM even for hidden-to-AT content. Use the Accessibility panel to check what the browser exposes to assistive technology.

## 7. Debugging guide

| Symptom | Verify |
| --- | --- |
| Required image order fails | Whether the img immediately follows h1 as a sibling inside main. |
| Poster loads with poor fallback text | Whether the alt describes this image rather than repeating a generic label. |
| Star count fails | Count symbols inside the span alone. Keep unrelated spaces and text outside the star sequence. |
| Score missing from accessible output | Inspect whether the score or an ancestor was placed inside the hidden subtree. |
| Score comes out before the stars | Move the textual score after the span in the source. |
| Cast label fails | Check exact capitalisation and the location of h2 after the rating. |
| Actor/role test fails | Keep each name in b and the plain-text ` as Character` after it. |
| Rendered title and tab name diverge | Compare `main h1` with the document title. They serve different surfaces and can include appropriate context. |

## 8. Connections and engineering transfer

Workshop 15 assembles an accessible name from visible strings. Lab 10 adds supplementary form instructions without replacing the field name. Lab 11 applies the related principle of reducing redundant symbol output while preserving the actual information. The hidden stars work because the exact score remains available as text.

For a KN Origin Lab map legend, you might show a colour swatch beside **Water level 0.8 m** and treat the swatch as decorative when the text communicates the same category and value. If a symbol alone carries a warning, supply an explicit textual equivalent before deciding how to expose it. A reader should be able to retrieve the actual measurement, unit and status without relying on colour or icons.

## 9. English vocabulary / Từ vựng chuyên ngành

IPA Anh–Anh. Cách đọc tiếng Việt chỉ là gợi ý gần đúng; chữ in hoa đánh dấu trọng âm.

| Term | IPA (UK) | Cách đọc gợi ý | Nghĩa |
| --- | --- | --- | --- |
| Movie review | /ˈmuː.vi rɪˈvjuː/ | MU-vi ri-VIU | Bài đánh giá phim |
| Poster | /ˈpəʊ.stə/ | PÂU-stờ | Áp phích |
| Synopsis | /sɪˈnɒp.sɪs/ | si-NOP-sis | Nội dung tóm tắt |
| Movie rating | /ˈmuː.vi ˈreɪ.tɪŋ/ | MU-vi RÂY-ting | Điểm đánh giá phim |
| Cast members | /kɑːst ˈmem.bəz/ | kaast MEM-bờz | Các diễn viên trong phim |
| Character | /ˈkær.ək.tə/ | KA-rờk-tờ | Nhân vật |
| Actor | /ˈæk.tə/ | AK-tờ | Diễn viên |
| Alternate text | /ɔːlˈtɜː.nət tekst/ | ol-TƠ-nờt tekst | Văn bản thay thế |
| Main landmark | /meɪn ˈlænd.mɑːk/ | mâyn LAND-maak | Vùng nội dung chính |
| Heading | /ˈhed.ɪŋ/ | HE-đing | Tiêu đề |
| Decorative | /ˈdek.ər.ə.tɪv/ | ĐE-cờ-rờ-tiv | Mang tính trang trí |
| Filled star | /fɪld stɑː/ | fild staa | Sao tô kín |
| Empty star | /ˈemp.ti stɑː/ | EM-ti staa | Sao rỗng |
| Parentheses | /pəˈren.θə.siːz/ | pờ-REN-thờ-siiz | Cặp dấu ngoặc đơn |
| Unordered list | /ʌnˈɔː.dəd lɪst/ | ân-O-đờd list | Danh sách không thứ tự |
| Screen reader | /ˈskriːn ˌriː.də/ | SKRIIN rii-đờ | Trình đọc màn hình |

## 10. Self-assessment / Câu hỏi tự ôn tập

1. Which landmark contains the whole review?
2. Which element supplies the tab title?
3. What text appears in the h1?
4. Which element immediately follows the h1?
5. What does the alternative text communicate?
6. What should you check after changing the image URL?
7. Why is the synopsis separate from alt text?
8. How many paragraphs are in main?
9. What exact text appears in the rating label?
10. What is the order of the label, stars and score?
11. How many visual symbols belong in the rating span?
12. Why can nine filled stars accompany 9.2/10?
13. What information does aria-hidden remove from the accessibility tree here?
14. What would happen if you hid the entire rating paragraph?
15. Which text remains available alongside the rating label?
16. Which title introduces the cast?
17. What element follows the cast heading?
18. Why is each actor–character pair one list item?
19. Which part of each pair goes inside b?
20. Where does the text as appear?
21. How can you count the stars in the DOM?
22. How can you inspect whether an image loaded?
23. How does the DOM differ from the accessibility tree?
24. Which result came from freeCodeCamp and which came from the local checks?
25. How would you update this page to show 8/10 consistently?
26. How does Lab 11 reuse principles from Workshop 15 and Lab 10?
27. Apply the visible-plus-text pattern to a coastal observation status.
28. When would hiding a decorative-looking symbol remove important information?

Continue to the [lab README](./README.md) and [cumulative Part 27](../../../RWD_REVIEW.md#part-27--design-a-movie-review-page).
