# Lab 07 — Event Hub: Technical Review

## 1. Learning objective

Translate the 28 user-story checks into an explicit semantic HTML tree, then distinguish a passing source checker from a useful page. The original learner submission passed but included repeated titles, meaningless descriptions and broken image paths. The revised edition improves these without changing the required structure.

## 2. Vocabulary and British English pronunciation

| Term | IPA (British English) | Vietnamese meaning |
| --- | --- | --- |
| Semantic HTML | /sɪˈmæntɪk ˌeɪtʃ tiː em ˈel/ | HTML ngữ nghĩa |
| Event hub | /ɪˈvent hʌb/ | Trang tổng hợp sự kiện |
| Upcoming | /ˈʌpkʌmɪŋ/ | Sắp diễn ra |
| Past events | /pɑːst ɪˈvents/ | Sự kiện đã qua |
| Header | /ˈhedə/ | Phần đầu trang |
| Navigation | /ˌnævɪˈɡeɪʃən/ | Điều hướng |
| Unordered list | /ʌnˈɔːdəd lɪst/ | Danh sách không thứ tự |
| List item | /lɪst ˈaɪtəm/ | Mục danh sách |
| Anchor | /ˈæŋkə/ | Liên kết neo |
| Fragment | /ˈfræɡmənt/ | Định danh phần trong tài liệu |
| Section | /ˈsekʃən/ | Phần nội dung theo chủ đề |
| Article | /ˈɑːtɪkəl/ | Bài viết hoặc mục độc lập |
| Attribute | /ˈætrɪbjuːt/ | Thuộc tính |
| Alternative text | /ɔːlˈtɜːnətɪv tekst/ | Văn bản thay thế |
| Accessibility | /əkˌsesəˈbɪləti/ | Khả năng tiếp cận |
| Viewport | /ˈvjuːpɔːt/ | Vùng hiển thị |

## 3. Page structure and heading levels

`head` contains metadata; `header` contains introductory visible content. Here `header` is the first element inside `body` and `main` follows it. The main element holds two thematic sections. Each event is an `article` because its title and description form a meaningful unit that could be reused independently.

The hierarchy is `h1` (page), `h2` (event group), `h3` (individual event). Heading levels convey relationships, not preferred font sizes. The `article` tag does not create a database record or assign a date automatically.

## 4. Navigation: the actual mistake and correction

Incorrect learner pattern:

```html
<li <a href="#upcoming-events">Upcoming Events</a></li>
<li href="#past-events">Past Events</li>
```

The first `li` lacks its closing opening-tag delimiter (`>`). In the second, `href` is applied to `li` rather than `a`. A list item is not a hyperlink merely because it contains an `href` attribute. Browser error recovery can show text while the parsed tree does not satisfy the required relationships.

Correct structure:

```html
<ul>
  <li><a href="#upcoming-events">Upcoming Events</a></li>
  <li><a href="#past-events">Past Events</a></li>
</ul>
```

The fragment `#upcoming-events` identifies `id="upcoming-events"` on the corresponding section. The `#` belongs in the link value, not in the ID. IDs must be unique. This navigation needs neither CSS nor JavaScript. If a destination already fits in the viewport, scrolling may not be visually noticeable.

## 5. Image loading and accessible content

The original paths `aab.png` and `aaa.png` are relative URLs. They require actual image resources at the resolved location. A checker can accept a filename pattern and still leave the browser showing a broken image. A valid-looking string is not proof of a successful HTTP response or decoded image.

The revision uses the two HTTPS JPEG resources specified by the lab. `alt` describes visible image content (a vintage IBM computer and a blue digital network illustration), rather than a generic `pic1` or `pic2`. The illustrations are not evidence that the sample events occurred. An `img` is a void element and does not have an end tag.

Check the Network panel for the request and response, then verify rendering. Viewport metadata is an enhancement, not a substitute for responsive CSS; large images can still overflow narrow screens. Width and layout will be addressed in later CSS work.

## 6. Acceptance and manual verification matrix

| Checks | Requirement | Revised structure |
| --- | --- | --- |
| 1–4 | First body child is header; h1 followed by nav | Present |
| 5–11 | Two list items, each with exact link text and fragment | Present |
| 12–15 | Main follows header; two sections with exact IDs | Present |
| 16–19 | Upcoming Events heading and two titled, described articles | Present |
| 20–23 | Past Events heading and two titled, described articles | Present |
| 24–26 | Image with source and descriptive alt in each past article | Present |
| 27–28 | Meaningful non-empty event titles and descriptions | Present |

The revised edition was structurally checked locally against the user stories, not run through the official freeCodeCamp checker. Actual image rendering on Windows, keyboard navigation, mobile layout and screen-reader operation remain manual checks.

## 7. Engineering transfer

The same pattern could organise coastal engineering workshops, project meetings or field survey reports. Use separate sections for planned and completed surveys, with each article carrying a meaningful title and verified information. For a real scientific portal, event dates, measurement sources and image provenance must be independently established; this demo does not claim those capabilities.

## 8. Self-assessment questions (unanswered)

1. What is semantic HTML, and why does it matter?
2. How does `head` differ from `header`?
3. Why must the header be the first element in this lab's body?
4. What is the purpose of `nav`?
5. When is `ul` preferable to `ol`?
6. Explain the three nested elements in `ul > li > a`.
7. Why is `<li <a ...>` malformed?
8. Why is `href` on a list item insufficient to create a link?
9. What is a URL fragment?
10. How does a fragment match a section ID?
11. What happens if an ID is missing or duplicated?
12. What distinguishes a `section` from an `article`?
13. Why is an event a reasonable use of `article`?
14. Why do we use `h3` for the event title instead of another `h1`?
15. Which tags are direct children of `main` in this lab?
16. How do relative and absolute image URLs differ?
17. Why can a syntactically valid `src` lead to a broken image?
18. What would make the alternative text meaningful for each illustration?
19. Why is `img` called a void element?
20. What does viewport metadata do, and what does it not do?
21. How would you diagnose a missing image using Developer Tools?
22. How would you verify navigation using only a keyboard?
23. What does passing the official checker establish and what remains unknown?
24. Design a coastal monitoring event hub using the same semantic structure.

Use the source and browser tools to justify your answers. No answer key is supplied.
