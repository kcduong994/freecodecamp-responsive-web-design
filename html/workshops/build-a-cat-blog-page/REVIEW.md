# Workshop 10 — Conceptual Review / Ôn tập chuyên sâu

**Activity:** Build a Cat Blog Page — freeCodeCamp Responsive Web Design V9.
**Evidence:** Final Step 19 screenshots show 100% completion; the learner supplied the full source. [`index.html`](./index.html) preserves that source. The official checker has not been independently rerun.

## 1. Semantic HTML — HTML có ngữ nghĩa

Semantic elements express the role of content, not its visual appearance. `header`, `nav`, `main` and `footer` can expose meaningful page landmarks in this structure. `section` groups a theme; `article` represents a composition that can stand on its own. A `div` is generic grouping without these specific semantics. Using semantic tags does not by itself prove the page is accessible.

In this source, `header`, `main` and `footer` are sibling children of `body`. The header contains the visible title, figure and navigation. The main content contains the About and Posts sections. Contact information lives in the footer, outside `main`.

## 2. Head versus header and the heading hierarchy

`head` holds metadata such as `title` and UTF-8 encoding; `header` is visible introductory content in `body`. The title of the browser tab and the visible `h1` are distinct.

The page has one `h1`, three `h2` elements (About, Posts, Contact), and three `h3` elements for the individual posts. Choose heading levels by document hierarchy rather than default font size. A heading inside a section still needs an appropriate explicit level.

## 3. Section versus article

```html
<section id="posts">
  <h2>Posts</h2>
  <article>
    <h3>Mr. Whiskers' First Day Home</h3>
    <p>Example post content.</p>
  </article>
</section>
```

This shortened example demonstrates the nesting, not a replacement for the learner's source. The actual Posts section contains three articles, each with a heading and two paragraphs. The section groups related entries, while each article has its own subject. A paragraph alone does not create an independent article.

## 4. Fragment navigation — điều hướng nội trang

```html
<nav>
  <ul>
    <li><a href="#about">About</a></li>
    <li><a href="#posts">Posts</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
</nav>
```

A fragment identifier is the URL part after `#`. The browser can scroll to an element with the corresponding ID. `href="#about"` targets `id="about"` in the same document. The hash belongs in the link, not the ID. IDs must be unique. A mismatched target may leave the user at an unexpected position even though the link looks clickable. These anchors need no custom JavaScript.

## 5. Contact semantics and URI schemes

```html
<address>
  <p>Phone: <a href="tel:5555555555">555-555-5555</a></p>
  <p>Email: <a href="mailto:fake@email.com">fake@email.com</a></p>
</address>
```

`address` represents contact information associated with the nearest article or body, not any arbitrary street address. Browsers commonly render it in italics by default. `tel:` requests a telephone handler; `mailto:` requests an email handler. Neither guarantees that a device has a configured app, that a call connects, or that an email is sent. The values here are fictional lesson examples. Do not call or email them.

## 6. Images, captions and text alternatives

`img[src]` points to an externally hosted image. `alt="a cat in the garden"` provides a text alternative, while `figcaption` supplies the visible caption. A caption does not automatically substitute for appropriate alt text. The figure groups the image and caption. A failed image request is distinct from invalid HTML syntax.

## 7. Browser inspection and common mistakes

| Symptom | Likely issue | Check |
| --- | --- | --- |
| Browser tab title confused with page title | `head`/`header` or `title`/`h1` confused | Inspect source and tab |
| About link does not scroll | Missing or mismatched ID | Compare `href` with `id` |
| Two elements share one target | Duplicate IDs | Inspect DOM for repeated ID values |
| Posts appear as an undifferentiated block | Missing article grouping or headings | Inspect `#posts > article > h3` |
| Image absent | Network failure or invalid `src` | Network panel and text alternative |
| Telephone link opens no app | No supported/registered handler | Inspect URI; do not call sample number |
| Email link does not compose | No configured handler | Inspect `mailto:` syntax |
| Page scrolls horizontally | Intrinsic image width, no responsive CSS | Test narrow viewport; inspect image size |

**Extension, not completed coursework:** adding viewport metadata, fluid image sizing (`max-width: 100%; height: auto`), skip navigation and keyboard/accessibility checks could improve a production version. The original exercise HTML remains unchanged.

## 8. English vocabulary, pronunciation and Vietnamese meaning

British English IPA; Vietnamese-style readings are approximate, with stressed syllables in capitals.

| Term | IPA (UK) | Cách đọc gợi ý | Nghĩa |
| --- | --- | --- | --- |
| Semantic HTML | /sɪˈmæn.tɪk ˌeɪtʃ tiː em ˈel/ | si-MAN-tik âych-ti-em-EL | HTML có ngữ nghĩa |
| Header | /ˈhed.ə/ | HÉ-đờ | Phần đầu trang |
| Heading | /ˈhed.ɪŋ/ | HÉ-đing | Tiêu đề |
| Navigation | /ˌnæv.ɪˈɡeɪ.ʃən/ | na-vi-GÂY-shần | Điều hướng |
| Section | /ˈsek.ʃən/ | SÉK-shần | Mục nội dung |
| Article | /ˈɑː.tɪ.kəl/ | A-ti-kồ | Bài viết |
| Footer | /ˈfʊt.ə/ | FÚT-tờ | Phần cuối trang |
| Address (noun) | /əˈdres/ | ờ-ĐRES | Địa chỉ, thông tin liên hệ |
| Anchor | /ˈæŋ.kə/ | ANG-cờ | Phần tử liên kết |
| Fragment | /ˈfræɡ.mənt/ | FRAG-mờnt | Phân đoạn |
| Identifier | /aɪˈden.tɪ.faɪ.ə/ | ai-ĐEN-ti-fai-ờ | Định danh |
| Caption | /ˈkæp.ʃən/ | KÁP-shần | Chú thích |
| Alternative text | /ɔːlˈtɜː.nə.tɪv tekst/ | ol-TƠ-nờ-tiv tekst | Văn bản thay thế |
| Contact | /ˈkɒn.tækt/ | KON-takt | Liên hệ |
| Handler | /ˈhænd.lə/ | HAN-đờ-lờ | Trình xử lý |
| Placeholder | /ˈpleɪsˌhəʊl.də/ | PLÂYS-hâu-đờ | Nội dung giữ chỗ |
| Accessibility | /əkˌses.əˈbɪl.ə.ti/ | ặc-se-sờ-BI-lờ-ti | Khả năng tiếp cận |
| Responsive | /rɪˈspɒn.sɪv/ | ri-SPON-siv | Thích ứng kích thước màn hình |

## 9. Self-assessment / Câu hỏi tự ôn tập (chưa có đáp án)

1. **Remember:** What is semantic HTML?
2. **Compare:** How do `head` and `header` differ?
3. **Understand:** Why does the header contain a figure and a navigation list?
4. **Remember:** What is the purpose of `main`?
5. **Compare:** When is `article` more appropriate than `section`?
6. **Analyze:** Why do the three post titles use `h3` rather than `h2`?
7. **Apply:** Write a navigation link targeting a section with `id="about"`.
8. **Debug:** What happens if `href="#post"` targets an element whose ID is `posts`?
9. **Analyze:** Why must IDs be unique in the document?
10. **Apply:** Create a navigation list linking three sections in a fictional blog.
11. **Compare:** What does `address` mean inside the page footer versus inside an article?
12. **Understand:** Does `mailto:` send an email automatically?
13. **Understand:** Why might a valid `tel:` link do nothing on a desktop computer?
14. **Apply:** Write a fictional phone link with human-readable text different from its URI.
15. **Compare:** Explain the distinct roles of `alt` and `figcaption`.
16. **Debug:** How would you determine whether a missing image is due to network failure?
17. **Analyze:** Which parts of the blog are outside the `main` landmark?
18. **Evaluate:** Does a passing checker demonstrate accessible navigation with a screen reader?
19. **Evaluate:** Why should sample contact values not be published as actual business contacts?
20. **Create — extension:** Propose a responsive image treatment without modifying the archived source.
21. **Create:** Design a coastal monitoring blog using three articles for separate field campaigns.
22. **Evaluate:** Explain the difference between evidence of completed coursework and a production-ready site.

## 10. Connections to earlier activities

The Cat Photo App introduced figures, lists, links, `main`, sections and a footer. The Bookstore Page introduced generic containers and IDs. The Quincy Job Tips workshop applied semantic quotation markup. The Cat Blog Page combines page landmarks, articles, ID-based navigation and contact URI schemes into a more complete document architecture. A future engineering blog could use the same structure to organise field observations and research updates.
