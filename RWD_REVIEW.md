# Responsive Web Design — Cumulative Conceptual Review

> **Status:** Pre-CSS study edition — HTML, Computers and a cross-topic assessment. Activity records cover Workshops 01–15, Labs 01–12 and Certification Project 01.
> **Curriculum:** freeCodeCamp Responsive Web Design V9.
> **Next curriculum section:** CSS, after the official Computer Basics Review and Quiz.

## Purpose and learning framework

This document is a **cross-lesson technical synthesis**, not a transcription of freeCodeCamp. Each finished practical exercise contains its own `REVIEW.md` with deeper explanations, British English IPA and self-assessment questions.

For every concept, ask:

1. **What is it?** What does the construct mean?
2. **What does the browser receive?** Which tags, attributes and resources are present?
3. **What does the browser do?** How does the parser build the DOM and load external resources?
4. **What does the user experience?** What content and structure are exposed?
5. **What can fail?** Which errors cause wrong syntax, semantics or actual behavior?
6. **How can we inspect it?** What do the source, Preview, Elements and Network panels establish?

**Scope labels:** *Practiced* = used in completed coursework; *Explained* = interpretation; *Extension* = material beyond the exercise; *Planned* = future topic.

<a id="sach-on-html"></a>

## Sách ôn HTML trước CSS

### Cách dùng sách

Đọc theo chủ đề để nắm nguyên tắc, rồi mở một bài đã làm để kiểm chứng trên mã thật. Với mỗi ví dụ, tự dự đoán bốn điều: cây DOM, tài nguyên được tải, hành vi khi tương tác và thông tin công nghệ hỗ trợ có thể nhận được. Cuối cùng đối chiếu dự đoán với trình duyệt và lời giải. Các ví dụ mới dưới đây dùng để tự luyện. Các Part đã đánh số lưu lịch sử hoạt động và bằng chứng của từng bài.

| Lộ trình đọc | Kết quả cần đạt | Bài thực hành tham chiếu |
| --- | --- | --- |
| [Chương 1](#chuong-1) · Cấu trúc HTML, DOM và tài nguyên | Viết được trang hoàn chỉnh và giải thích vì sao Preview có thể vẫn hiện mã sai | [Curriculum Outline](./html/workshops/build-a-curriculum-outline/) · [Camperbot](./html/labs/debug-camperbots-profile-page/) |
| [Chương 2](#chuong-2) · Ngữ nghĩa, văn bản và liên kết | Chọn thẻ theo ý nghĩa, xây heading và điều hướng | [Cat Blog](./html/workshops/build-a-cat-blog-page/) · [Coding Journey](./html/workshops/debug-a-coding-journey-blog-page/) |
| [Chương 3](#chuong-3) · Hình ảnh, SVG, media và iframe | Biết tài nguyên nào tải, mục đích của từng văn bản tương đương | [Movie Review](./html/labs/design-a-movie-review-page/) · [Multimedia Player](./html/labs/build-a-multimedia-player/) |
| [Chương 4](#chuong-4) · Biểu mẫu và bảng dữ liệu | Suy ra dữ liệu gửi, kiểm tra ràng buộc và đọc đúng hàng/cột | [Survey Form](./html/certification-projects/build-a-survey-form/) · [Tech Conference](./html/workshops/build-a-tech-conference-schedule-table/) |
| [Chương 5](#chuong-5) · Khả năng tiếp cận và quy trình kiểm chứng | Giải thích tên, vai trò, giá trị và cách thử bằng bàn phím | [Accessible Audio Controller](./html/workshops/build-an-accessible-audio-controller/) · [Checkout](./html/labs/build-a-checkout-page/) |
| [Part 29](#computers-review) · Computers | Làm chủ tệp, đường dẫn, trình duyệt, tìm kiếm và công cụ | [Tài liệu đầy đủ 16 bước](./computers/computer-basics/REVIEW.md) |
| [Bài tự kiểm trước CSS](#bai-tu-kiem) | Sửa được một trang HTML có lỗi và kiểm chứng stylesheet đầu tiên | Tình huống tổng hợp và đáp án ở cuối sách |

<a id="chuong-1"></a>

### Chương 1 — Cấu trúc HTML, DOM và tài nguyên

**Mô hình cần nhớ.** HTML mô tả cấu trúc và ngữ nghĩa. Trình phân tích cú pháp đọc văn bản nguồn và tạo DOM (*Document Object Model*, mô hình tài liệu dạng cây). Trình duyệt kết hợp DOM với quy tắc kiểu dáng để trình bày. Giao diện mặc định của heading hay nút là một biểu hiện của kiểu mặc định. Khi CSS đổi, ý nghĩa của phần tử vẫn đến từ cấu trúc và thuộc tính của nó.

```html
<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Nhật ký khảo sát cửa sông</title>
  <meta name="description" content="Ghi chú khảo sát, vị trí đo và bảng số liệu.">
</head>
<body>
  <main>
    <h1>Nhật ký khảo sát cửa sông</h1>
    <p>Theo dõi độ mặn tại các trạm theo thời gian.</p>
  </main>
</body>
</html>
```

| Chi tiết | Điều nó chi phối | Lỗi thường gặp và cách nhận ra |
| --- | --- | --- |
| `<!doctype html>` | Giúp trình duyệt dùng chế độ tiêu chuẩn với tài liệu HTML hiện đại | Trang thiếu doctype có thể vào chế độ tương thích cũ. Xem mã nguồn và kiểm tra bằng validator. |
| `lang` | Ngôn ngữ gốc của tài liệu, có thể ghi đè trên đoạn đổi ngôn ngữ | Đọc tiếng Việt với giọng ngôn ngữ khác. Chọn `vi` cho trang tiếng Việt. |
| `charset` | Cách giải mã ký tự của tài liệu | Chữ có dấu thành ký tự lạ. Lưu tệp bằng UTF-8 và khai báo sớm trong head. |
| Viewport | Gợi ý trình duyệt di động dùng chiều rộng thiết bị làm cơ sở bố cục | Có viewport vẫn phải kiểm tra nội dung có tràn ngang và điều khiển có dùng được khi phóng to. |
| `title`, meta description | Tiêu đề tài liệu và phần mô tả cho tác nhân đọc metadata | Tiêu đề trên tab khác vai trò với `h1`. Công cụ tìm kiếm có thể chọn đoạn mô tả khác khi hiển thị kết quả. |
| `id` và `class` | `id` định danh duy nhất trong tài liệu. `class` nhóm các phần tử dùng chung đặc điểm. | Trùng ID làm fragment, nhãn hoặc ARIA tham chiếu mơ hồ. Nhiều giá trị class cách nhau bằng khoảng trắng. |

**Cú pháp có ảnh hưởng thực tế.** Trong `<p>Độ mặn <strong>đang tăng</strong>.</p>`, thẻ mở và đóng bao lấy nội dung, còn toàn bộ cấu trúc là phần tử. Hãy đóng thẻ theo thứ tự ngược của lúc mở. `img`, `input`, `meta`, `link`, `source` và `track` là phần tử rỗng, không có thẻ đóng. Với thuộc tính Boolean như `required`, `controls` và `disabled`, sự hiện diện kích hoạt thuộc tính, kể cả dạng `required="false"`. Dùng `&amp;` cho dấu `&` trong chuỗi cần escape và `&lt;` để hiển thị dấu `<` dưới dạng chữ. Dùng UTF-8 cho ký tự tiếng Việt thông thường.

**Nguồn và DOM là hai điểm quan sát.** Thử đưa một `<div>` vào trong `<p>`, rồi so sánh View Source với Elements. Trình duyệt tự đóng đoạn trước khối `div`, vì vậy DOM có thể khác với thứ tự lồng thẻ bạn dự định. Với bảng, trình duyệt cũng có thể chèn `tbody` khi phân tích markup. Dựa vào nguồn để sửa cú pháp, dựa vào DOM để thấy cây thật mà selector và công nghệ hỗ trợ sử dụng.

**Vai trò của script.** `<script src="app.js" defer></script>` là ví dụ tải script cổ điển bên ngoài để chạy sau khi phân tích HTML. `defer` có ý nghĩa khác với `async`, vốn cho phép script chạy khi tải xong mà không đảm bảo thứ tự giữa các script độc lập. Trong các bài HTML, nút gốc vẫn có focus và nhận thao tác. Nút `type="button"` cần hành vi được gắn thêm nếu muốn điều khiển phát nhạc hay thay đổi giỏ hàng.

[WHATWG HTML](https://html.spec.whatwg.org/) · [MDN Structuring content with HTML](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content)

<a id="chuong-2"></a>

### Chương 2 — Ngữ nghĩa, văn bản và liên kết

| Muốn diễn đạt | Lựa chọn | Cách kiểm tra quyết định |
| --- | --- | --- |
| Nội dung chính của tài liệu | `main` | Nội dung người đọc đến để xem có nằm trong vùng chính không? |
| Điều hướng chính | `nav` | Đây có phải một nhóm liên kết giúp điều hướng trang hoặc site không? |
| Chủ đề có tiêu đề | `section` với heading | Nếu liệt kê các heading, người đọc có biết từng nhóm nói về gì không? |
| Nội dung có thể đọc độc lập | `article` | Một bài blog hoặc một mục sự kiện có thể được tham chiếu, đọc hay phân phối riêng. |
| Nhóm phục vụ bố cục hoặc kiểu dáng | `div` hoặc `span` | Dùng phần tử tổng quát khi nội dung chưa cần ngữ nghĩa riêng. |
| Thông tin phụ có liên hệ | `aside` | Ví dụ một chú thích về thiết bị bên cạnh bài mô tả phương pháp. |
| Vùng đầu, cuối hoặc liên hệ | `header`, `footer`, `address` | `address` dành cho thông tin liên hệ của tài liệu hoặc bài viết liên quan. Header bên trong article có ngữ cảnh khác header cấp trang. |

Coi heading là dàn bài. Một `h1` rõ ràng giúp định danh trang. Dùng `h2` cho các phần ngang cấp, `h3` cho tiểu mục thuộc một `h2`. Nếu muốn chữ nhỏ hoặc lớn, hãy đổi kiểu dáng về sau. Từ title, heading, văn bản và link rõ nghĩa, trình duyệt lẫn các hệ thống khác có thêm dữ liệu để mô tả và điều hướng trang.

**Văn bản có ngữ nghĩa.** `strong` nhấn tầm quan trọng, `em` diễn đạt trọng âm có thể đổi sắc thái câu. `b` thu hút chú ý tới từ khóa hoặc tên diễn viên, `i` đánh dấu giọng văn hoặc thuật ngữ có ngữ cảnh khác. `q` đánh dấu trích dẫn ngắn, `blockquote` đánh dấu trích dẫn khối, thuộc tính `cite` có thể chứa URL nguồn và phần tử `cite` đánh dấu tên tác phẩm. Với chữ viết tắt, giới thiệu tên đầy đủ ở lần đầu ngay trong nội dung, có thể dùng `abbr` bổ sung. Dùng `time datetime="2026-12-15"` cho ngày hiển thị theo cách người đọc hiểu.

**Văn bản chuyên biệt.** `code` đánh dấu mã, `pre` giữ khoảng trắng cho đoạn mã nhiều dòng, `kbd` biểu diễn đầu vào và `samp` biểu diễn đầu ra mẫu. `sub` và `sup` phù hợp với H<sub>2</sub>O hoặc m<sup>2</sup>. Công thức có cấu trúc phức tạp cần giải pháp biểu diễn toán học như MathML. `ruby` cùng `rt` gắn chú âm cho văn bản. `s` biểu thị nội dung không còn đúng hoặc thích hợp, `del` dùng cho nội dung bị xóa trong bản chỉnh sửa. `u` có thể đánh dấu chú giải phi văn bản, ví dụ từ viết sai.

**Danh sách và liên kết.** Dùng `ol` khi đổi thứ tự sẽ đổi ý nghĩa, `ul` khi các mục không phụ thuộc thứ tự và `dl` khi cần nhóm thuật ngữ–mô tả hay cặp tên–giá trị. Dùng `a[href]` để điều hướng, `button` cho thao tác. Viết tên như **Xem số liệu Trạm A** để hiểu được đích ngay cả khi đọc danh sách link riêng. Fragment `#station-a` khớp với ID duy nhất. `mailto:` và `tel:` bàn giao cho ứng dụng đã cấu hình trên thiết bị. Khi chủ động mở tab mới, báo trước nếu hữu ích và dùng `rel="noopener"` nếu cần biểu thị và bảo đảm cách ly opener cả trên trình duyệt cũ. `noreferrer` còn ảnh hưởng đến thông tin referrer.

[MDN HTML text and document structure](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content) · [WHATWG HTML elements](https://html.spec.whatwg.org/multipage/semantics.html)

<a id="chuong-3"></a>

### Chương 3 — Hình ảnh, SVG, media và iframe

| Tình huống | Markup thích hợp | Điều phải thử |
| --- | --- | --- |
| Ảnh có thông tin | `img` với `alt` giải thích thông tin liên quan | Tắt tải ảnh hoặc đọc accessibility tree và xem ý chính còn đủ không. |
| Ảnh chỉ làm đẹp | `img alt=""` khi cần đặt ảnh trong HTML | Đọc luồng nội dung với công nghệ hỗ trợ và kiểm tra ảnh có bị đọc thừa không. |
| Ảnh là toàn bộ link | `a` chứa ảnh với văn bản thay thế nêu đích hoặc hành động | Tên của link phải giúp dự đoán đích. |
| Hình, biểu đồ hoặc trích đoạn có chú thích | `figure` và `figcaption` | Chú thích thêm ngữ cảnh. Với biểu đồ phức tạp, cung cấp mô tả hoặc bảng dữ liệu. |
| Biểu tượng hoặc sơ đồ vector | SVG có `viewBox` và kích thước phù hợp | Kiểm tra tỉ lệ. Nếu SVG nằm trong nút có tên rõ, có thể ẩn biểu tượng trang trí dư thừa. |
| Audio/video trực tiếp | `audio` hoặc `video` với `controls`, `src` hoặc `source` | Thử phát, dừng, tua, âm lượng và kiểm tra ở kích thước màn hình nhỏ. |
| Tài liệu hoặc player do bên thứ ba phục vụ | `iframe` có `title` mô tả nội dung, URL nhúng đúng | Kiểm tra focus, khả năng nhúng, quyền cần thiết và lựa chọn mở tài nguyên trực tiếp. |

**Chọn ảnh theo nhu cầu.** JPEG hoặc WebP có thể phù hợp cho ảnh chụp, PNG hữu ích khi cần dữ liệu raster không mất mát và SVG phù hợp hình vector. Kích thước khai báo `width` và `height` có thể giúp giữ chỗ trước khi ảnh tải. Khi học responsive images, dùng `srcset` và `sizes` để trình duyệt chọn ứng viên phù hợp hoặc `picture` nếu cần nguồn khác nhau theo điều kiện.

**Ví dụ video cùng origin.** Đường dẫn bên dưới là một bố cục tệp mẫu cho bài thực hành.

```html
<h2>Đo độ mặn tại trạm ven bờ</h2>
<video controls width="600" aria-label="Video hướng dẫn đo độ mặn">
  <source src="assets/salinity-demo.mp4" type="video/mp4">
  <track src="assets/salinity-vi.vtt" kind="captions" srclang="vi" label="Tiếng Việt">
  <p><a href="assets/salinity-demo.mp4">Mở video đo độ mặn</a></p>
</video>
<p><a href="transcript.html">Đọc bản chép lời và mô tả thao tác</a></p>
```

`source` cung cấp tài nguyên âm thanh/hình ảnh. `track` cung cấp văn bản được đồng bộ theo mốc thời gian. `kind="captions"` phù hợp khi cần cả lời nói lẫn âm thanh có ý nghĩa. Subtitles thường phục vụ người cần văn bản của lời thoại, ví dụ người đọc bản dịch. Bản chép lời tách khỏi trình phát cho phép đọc và tìm kiếm toàn bộ nội dung. Với video có thông tin quan trọng chỉ thể hiện bằng hình, cân nhắc mô tả âm thanh và bản chép lời mô tả. Bản tóm tắt giúp tra nhanh và chỉ bao quát nội dung đã tóm tắt.

**Đọc sự cố theo lớp.** Kiểm tra URL media đang chọn, sau đó nội dung phản hồi và khả năng giải mã, rồi thử phụ đề riêng. Với phụ đề khác origin, đối chiếu chế độ CORS trên video và phần đầu phản hồi của máy chủ. Với iframe, trang đích có thể giới hạn nơi được phép nhúng. Việc thấy URL hợp lệ hoặc status `200` chưa xác nhận âm thanh, hình ảnh và phụ đề hoạt động.

[W3C WAI Images](https://www.w3.org/WAI/tutorials/images/) · [W3C WAI Making Audio and Video Media Accessible](https://www.w3.org/WAI/media/av/) · [MDN track](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/track)

<a id="chuong-4"></a>

### Chương 4 — Biểu mẫu và bảng dữ liệu

#### Từ nhãn nhìn thấy tới dữ liệu biểu mẫu

```html
<form action="search.html" method="get">
  <fieldset>
    <legend>Tra cứu mẫu nước</legend>
    <label for="station">Mã trạm</label>
    <input id="station" name="station" type="text"
           required pattern="[A-Z][0-9]{2}" aria-describedby="station-help">
    <p id="station-help">Một chữ cái in hoa và hai chữ số, ví dụ A01.</p>
    <label><input type="checkbox" name="verified" value="yes"> Chỉ mẫu đã kiểm tra</label>
  </fieldset>
  <button type="submit">Tìm mẫu</button>
</form>
```

Giả sử nhập `A01` và đánh dấu checkbox, dữ liệu có hai cặp `station=A01` và `verified=yes`. Bỏ dấu chọn làm cặp `verified` vắng mặt. `id` nhận tham chiếu từ nhãn hoặc ARIA, `name` là khóa gửi và `value` là giá trị. `action` chỉ đích, trang đích trong ví dụ cần được tạo nếu thực sự gửi. Dùng dữ liệu giả khi ôn tập.

| Kiểu tình huống | Quy tắc | Kiểm chứng |
| --- | --- | --- |
| Một lựa chọn trong một nhóm | Radio có chung `name` và từng `value` riêng; nhóm có `fieldset` và `legend` khi phù hợp | Chọn một mục khác, xem mục trước bị bỏ chọn và xem giá trị gửi. |
| Nhiều lựa chọn | Các checkbox độc lập; có thể gửi nhiều giá trị dưới cùng tên | Thử hai lựa chọn cùng tên và kiểm tra dữ liệu có cả hai giá trị. |
| Ô bắt buộc | Dùng `required` trên điều khiển hỗ trợ, thêm hướng dẫn nhìn thấy được | Thử chuỗi trống và chuỗi sai mẫu. Với `pattern`, biểu thức áp dụng cho toàn bộ giá trị khi có giá trị. |
| Mã định danh, số thẻ mẫu | `type="text"` giữ định dạng, `inputmode` gợi ý bàn phím | Thử `0012` và xem số 0 đầu vẫn còn. |
| Đại lượng thực sự là số | Chọn kiểu số với `min`, `max`, `step` dựa trên đơn vị và miền hợp lệ | Thử giá trị biên, bước thập phân, giá trị âm khi ngữ cảnh cho phép. |
| Dữ liệu hiện diện khi gửi | Điều khiển có tên và đủ điều kiện; ô `disabled` thường bị bỏ qua, ô `readonly` thường vẫn gửi | Trong Console của chính trang thử, xem `[...new FormData(document.querySelector("form"))]` mà chưa submit. |

GET đặt dữ liệu vào query và phù hợp tra cứu. POST thường gửi dữ liệu trong thân yêu cầu. HTTPS, kiểm tra tại máy chủ và việc ghi dữ liệu là các vấn đề riêng. Validation gốc giúp người dùng sửa lỗi sớm. `type="email"` kiểm tra dạng địa chỉ, chưa chứng minh hộp thư tồn tại. Với bài Checkout, văn bản hướng dẫn mô tả định dạng mẫu, không dùng dữ liệu thẻ thật.

#### Bảng cần trả lời ô này thuộc hàng và cột nào

```html
<table>
  <caption>Độ mặn đo tại hai trạm, đơn vị ppt</caption>
  <thead>
    <tr>
      <th scope="col">Thời điểm</th>
      <th scope="col">Trạm A</th>
      <th scope="col">Trạm B</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">09:00</th>
      <td>8.2</td>
      <td>11.0</td>
    </tr>
    <tr>
      <th scope="row">10:00</th>
      <td colspan="2">Tạm dừng đo</td>
    </tr>
  </tbody>
</table>
```

Đọc ô `11.0` thành **09:00, Trạm B, 11.0 ppt**. `caption` cung cấp tên và ngữ cảnh, `th` cung cấp tiêu đề còn `td` chứa giá trị. `thead`, `tbody`, `tfoot` chia nhóm hàng. `colspan="2"` chiếm hai vị trí trong lưới, `rowspan` chiếm nhiều hàng. Đếm số cột hiệu dụng sau khi gộp, kiểm tra nội dung gộp thực sự áp dụng cho các ô đó và tránh suy ra dữ liệu thiếu bằng số 0. Với bảng nhiều lớp, cân nhắc đơn giản hóa hoặc mã hóa quan hệ `headers` và `id` cụ thể. Hàng tổng kết vẫn cần cập nhật khi dữ liệu đổi.

[W3C WAI Forms Tutorial](https://www.w3.org/WAI/tutorials/forms/) · [W3C WAI Tables Tutorial](https://www.w3.org/WAI/tutorials/tables/)

<a id="chuong-5"></a>

### Chương 5 — Khả năng tiếp cận và kiểm chứng

**Bốn câu hỏi cho một điều khiển.** Người dùng đang tương tác với gì (**role**), nó tên gì (**name**), có trạng thái hoặc giá trị nào (**state/value**), còn hướng dẫn bổ sung gì (**description**)? Nút HTML có sẵn vai trò và hành vi bàn phím. HTML cũng cung cấp trạng thái như `required`, `checked` và `disabled`. Ưu tiên các cơ chế gốc; ARIA mô tả thông tin cho công nghệ hỗ trợ và không tự viết hành vi tương tác.

| Cơ chế | Tác dụng | Ví dụ liên hệ |
| --- | --- | --- |
| Nội dung của nút, `label[for]` | Đặt tên nhìn thấy và xác định điều khiển | Checkout có nhãn và trường nhập khớp ID. |
| `aria-labelledby` | Dùng văn bản từ một hoặc nhiều ID làm tên | Slider của Workshop 15 ghép hai phần văn bản theo thứ tự tham chiếu. |
| `aria-label` | Đặt tên trực tiếp khi cơ chế phù hợp không có nhãn có thể tham chiếu | Lab Multimedia đặt tên cho hai trình phát. |
| `aria-describedby` | Nối điều khiển với hướng dẫn bổ sung | Checkout đọc tên trường trước và có mô tả định dạng số thẻ. |
| `aria-hidden="true"` | Loại phần tử và nội dung con khỏi cây tiếp cận, vẫn có thể nhìn thấy | Giữ điểm chính xác bên ngoài cụm sao trang trí. Không dùng trên phần tử đang nhận focus hoặc vùng chứa điều khiển tương tác. |

Có thể tổ chức nguyên tắc tiếp cận theo **POUR**: *Perceivable* (cảm nhận được), *Operable* (thao tác được), *Understandable* (dễ hiểu) và *Robust* (tương thích đủ vững). Ví dụ một form có nhãn và gợi ý bằng chữ, dùng được với Tab, có thông báo cụ thể khi sai và dùng các điều khiển gốc có ý nghĩa. Thử phóng to, thử bỏ màu đi trong cách đọc trạng thái và xem focus còn rõ ở màn hình hẹp. Tiêu chí tự kiểm giúp phát hiện lỗi thường gặp; việc đánh giá đạt một tiêu chuẩn cần quy trình và phạm vi rõ ràng.

| Lớp kiểm tra | Câu hỏi | Bằng chứng |
| --- | --- | --- |
| Nguồn | Thẻ, thuộc tính, ID và cấu trúc có đúng không? | Validator, mã nguồn đã lưu, kiểm tra bài học. |
| DOM | Trình duyệt tạo cây nào? | Elements, so sánh với View Source nếu trình phân tích cú pháp sửa cây. |
| Tải tài nguyên | Trình duyệt yêu cầu đúng URL và nhận đúng nội dung không? | Network và Console, mở Response và Headers. |
| Hành vi | Có sử dụng chức năng theo đúng ý định được không? | Thử click, bàn phím, gửi form giả hoặc phát media, ghi kết quả quan sát. |
| Tiếp cận | Tên, vai trò, giá trị, luồng focus và văn bản thay thế được cung cấp ra sao? | Accessibility panel và kiểm tra thực tế bằng bàn phím, trình đọc màn hình khi có. |
| Responsive | Trang còn đọc được khi chiều rộng thay đổi hoặc phóng to? | Thử ở cửa sổ nhỏ, phóng to và kiểm tra tràn ngang, chữ, focus. |

**Một lỗi, một giả thuyết, một phép thử.** Ví dụ nhãn Billing hiển thị nhưng click vào nhãn không đưa focus tới ô. Kiểm tra `for`, `id` và ID trùng trước. Nếu label khớp nhưng công nghệ hỗ trợ đọc tên khác, kiểm tra tên tính toán và ARIA đang ghi đè. Dùng validator để phát hiện cả lỗi người dùng chưa nhìn thấy. Trong bài học, lưu riêng số kiểm tra chính thức, các chỉnh sửa sau nộp và những gì đã quan sát trong trình duyệt.

[W3C WAI Accessible Names and Descriptions](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/) · [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Nu HTML Checker](https://validator.w3.org/nu/)

### Thuật ngữ cần nói được trước CSS

| Thuật ngữ | IPA Anh–Anh | Cách đọc gần đúng và nghĩa |
| --- | --- | --- |
| HyperText Markup Language (HTML) | /ˈhaɪ.pə.tekst ˈmɑːk.ʌp ˈlæŋ.ɡwɪdʒ/ | Hai-pờ-tekst mac-ắp leng-guịch, ngôn ngữ đánh dấu siêu văn bản |
| Cascading Style Sheets (CSS) | /kæsˈkeɪ.dɪŋ staɪl ʃiːts/ | Kes-kây-đing stai-l shiits, ngôn ngữ định kiểu cho tài liệu |
| Document Object Model (DOM) | /ˈdɒk.jə.mənt ˈɒb.dʒɪkt ˈmɒd.əl/ | Đóc-yờ-mầnt ób-jịkt mó-đồl, mô hình cây tài liệu dạng đối tượng |
| Semantic HTML | /sɪˈmæn.tɪk ˌeɪtʃ.tiː.emˈel/ | Si-man-tịk âych-ti-em-el, HTML có ngữ nghĩa |
| Accessibility | /əkˌses.əˈbɪl.ə.ti/ | Ợc-xe-sờ-bi-lờ-ti, khả năng tiếp cận |
| Label / description | /ˈleɪ.bəl/ · /dɪˈskrɪp.ʃən/ | Lây-bồl / đi-skríp-shần, nhãn / mô tả |
| Constraint validation | /kənˈstreɪnt ˌvæl.ɪˈdeɪ.ʃən/ | Cần-strâynt va-li-đây-shần, kiểm tra ràng buộc |
| Selector / cascade | /sɪˈlek.tə/ · /kæsˈkeɪd/ | Si-léc-tờ / kes-kâyd, bộ chọn / cơ chế chọn giá trị kiểu thắng khi nhiều quy tắc áp dụng |

## Learning map

| Part | Subject | Status | Evidence |
| --- | --- | --- | --- |
| 01 | HTML elements, headings and paragraphs | Practiced / explained | [Workshop 01](./html/workshops/build-a-curriculum-outline/) |
| 02 | Debugging element names and closing syntax | Practiced / explained | [Lab 01](./html/labs/debug-camperbots-profile-page/) |
| 03 | Images, anchor links and attributes | Practiced / explained | [Lab 02](./html/labs/debug-pet-adoption-page/) |
| 04 | Document structure, semantic sections, lists, figures, captions and metadata | Practiced / explained | [Workshop 02](./html/workshops/build-a-cat-photo-app/), **42/42 steps** |
| 05 | Recipe page: independent user stories, `head`/`body`, ingredient and procedure lists, image behavior | Practiced / explained | [Lab 03](./html/labs/build-a-recipe-page/), original submission **100%** |
| 06 | Generic `div` containers, repeated classes, unique IDs and grouped buttons | Practiced / explained | [Workshop 03](./html/workshops/build-a-bookstore-page/), **19/19 steps** |
| 07 | Travel agency: description metadata, package links and image/caption nesting | Practiced / explained | [Lab 04](./html/labs/build-a-travel-agency-page/), original submission **100%** |
| 08 | HTML audio: native browser controls, Boolean attributes, remote MP3 resources and repeating playback | Practiced / explained | [Workshop 04](./html/workshops/build-an-html-music-player/), **9/9** steps |
| 09 | HTML video: one media element, four alternate sources, MIME hints, poster, muted state and display width | Practiced / explained | [Workshop 05](./html/workshops/build-an-html-video-player/), **13/13** steps |
| 10 | Combined HTML audio/video: two semantic sections, direct MP4 source, audio URL and resource-loading evidence | Practiced / explained | [Lab 05](./html/labs/build-an-html-audio-and-video-player/), original submission **18/18 (100%)** |
| 11 | Inline SVG heart: `svg`, `path`, `d`, 24×24 `viewBox`, and red `fill` | Practised / explained | [Workshop 06](./html/workshops/build-a-heart-icon/), **6/6 (100%)** |
| 12 | Iframe video embedding: browsing contexts, `/embed/` URLs, permission policy, referrer policy, fullscreen | Practised / explained | [Workshop 07](./html/workshops/build-a-video-display-using-iframe/), **7/7 steps** |
| 13 | Video compilation: direct child relationships, three ordered `h2` → `p` → `iframe` sections, iframe titles and embed URLs | Practised / explained | [Lab 06](./html/labs/build-a-video-compilation-page/), completion marker; archived HTML reconstructed |
| 14 | Description lists: `dl`, `dt`, `dd`, paired term/description semantics and browser defaults | Practiced / explained | [Workshop 08](./html/workshops/build-a-list-of-major-web-browsers/), **7/7 steps (100%)** |
| 15 | Semantic quotations: `q`, `blockquote`, `cite` attribute vs element, section hierarchy | Practiced / explained | [Workshop 09](./html/workshops/build-quincys-job-tips-page/), learner-reported complete |
| 16 | Semantic blog: landmarks, articles, fragment navigation and contact links | Practiced / explained | [Workshop 10](./html/workshops/build-a-cat-blog-page/), **19/19 steps (100%)** |
| 17 | Event hub: semantic landmarks, two fragment links, four articles and image alternatives | Practiced / explained | [Lab 07](./html/labs/build-an-event-hub/), original submission passed 28 checks; revised archive |
| 18 | Native HTML forms: labels, control groups, constraints, default values and POST | Practiced / explained | [Workshop 11](./html/workshops/build-a-hotel-feedback-form/), **33/33 steps (100%)** |
| 19 | Native HTML tables: caption, row groups, header/data cells, column span and static summary | Practiced / explained | [Workshop 12](./html/workshops/build-a-final-exams-table/), **10/10 steps (100%)** |
| 20 | Book catalogue: four-column schema, consistent records, full-width footer and static count | Practiced / explained | [Lab 08](./html/labs/build-a-book-catalog-table/), original **13/13 (100%)** |
| 21 | Survey form: accessible labels, input constraints, choice groups and native validation | Practiced / explained | [Certification project 01](./html/certification-projects/build-a-survey-form/), original **44/44** |
| 22 | Accessible data tables: explicit column and row header scopes; merged cells for shared events | Practiced / explained | [Workshop 13](./html/workshops/build-a-tech-conference-schedule-table/), **14/14 steps (100%)** |
| 23 | Accessible form debugging: void syntax, label/ID association, email input and selective required constraints | Practiced / explained | [Lab 09](./html/labs/debug-a-donation-form/), **19/19 checks (100%)** |
| 24 | Accessible blog debugging with headings, landmarks, fragment links and mailto | Practiced / explained | [Workshop 14](./html/workshops/debug-a-coding-journey-blog-page/), **9/9 steps (100%)** |
| 25 | Native audio controls and accessible slider naming through ID references | Practiced / explained | [Workshop 15](./html/workshops/build-an-accessible-audio-controller/), **7/7 steps (100%)** |
| 26 | Checkout semantics, required state, accessible form instructions and native validation | Practiced / explained | [Lab 10](./html/labs/build-a-checkout-page/), 18 local source checks passed |
| 27 | Movie review landmarks, poster alternatives, decorative stars and cast credits | Practiced / explained | [Lab 11](./html/labs/design-a-movie-review-page/), **15/15 checks** |
| 28 | Native multimedia, accessible playback labels, WebVTT and notes | Practiced / explained | [Lab 12](./html/labs/build-a-multimedia-player/), **27/27 checks** |
| 29 | Computers / Computer Basics | Theory review and self-practice | [Course map and review](./computers/computer-basics/README.md) |
| 30 | CSS foundations, selectors, cascade and box model | Planned | Future curriculum work |
| 31 | Flexbox, Grid, positioning and responsive behavior | Planned | Future curriculum work |
| 32 | Certification projects and cross-browser/accessibility reviews | Planned | Future curriculum work |

---

## Part 01 — HTML structure, headings and paragraphs

### Meaning of HTML

**HTML** (*HyperText Markup Language*) describes the **structure and semantics** of webpage content. It is a markup language, not a replacement for application logic expressed in JavaScript.

Workshop 01 created one `h1`, one `h2`, three sibling `h3` headings and four `p` paragraphs:

| Element | Role in the exercise | Important distinction |
| --- | --- | --- |
| `h1` | Main welcome heading | Represents meaning, not merely a large font |
| `h2` | Curriculum heading | Signals section hierarchy |
| `h3` | Three parallel subject headings | Equal level suggests related peer topics |
| `p` | Ordinary explanatory text | Raw text may render without paragraph semantics |

**Tag versus element:** `<h3>Introduction to CSS</h3>` comprises an opening tag, text and a closing tag. The complete construct is an HTML element.

### Browser interpretation

```text
HTML source → HTML parser → DOM tree
                                 ↓
                     user-agent default styles
                                 ↓
                         layout and preview
```

Browsers ordinarily make headings larger and bolder via default stylesheets, but this is not the semantic purpose of a heading.

**Archive distinction:** the workshop editor supplied an HTML fragment. The repository adds a standalone document wrapper to allow direct browser opening. This addition is not a claim about further official lessons. The learner's spelling `Javascript`/`javaScript` was preserved where it appeared in the completed work; the conventional name is **JavaScript**.

---

## Part 02 — Debugging HTML syntax and element names

Lab 01 corrected:

| Incorrect markup | Intended markup | Lesson |
| --- | --- | --- |
| `<heading2>About</heading2>` | `<h2>About</h2>` | A made-up element does not automatically become a standard heading |
| `<pp>...</pp>` | `<p>...</p>` | Standard paragraph tag is `p` |
| `<h3>...<h3/>` | `<h3>...</h3>` | An HTML closing tag starts with `</` |

Browsers recover from many HTML mistakes, so source may still display text without producing the intended DOM or semantics. An unknown element can exist in the DOM without gaining the role/default styling of `h2` or `p`.

**Debugging sequence:** read requirements → compare expected/actual tags → change the smallest possible source span → inspect DOM and Preview → check the official challenge. Rendering alone is not proof of validity or accessibility.

---

## Part 03 — Images, hyperlinks and attributes

Lab 02 introduced the distinct roles of `img`, `a`, `src`, `alt` and `href`:

```html
<img src="cats.jpg" alt="Two kittens sleeping">
<a href="/cats">Visit cats page</a>
```

| Construct | Purpose |
| --- | --- |
| `img` | Embed an image |
| `src` | Identify an embedded resource URL |
| `alt` | Supply alternative text for an image |
| `a` | Create a hyperlink when it has a suitable `href` |
| `href` | Identify a link destination |

The lab starter used `href` on `img`, `att` instead of `alt`, an invalid `</img>` and `src` on two links. Fixing those five faults restored the intended markup.

An `img` is a **void element**, having no content children or closing `</img>` tag. An anchor encloses linked content and closes with `</a>`. Alternative text is not merely a tooltip; it conveys useful information when the image cannot be perceived. **Extension:** some purely decorative images correctly use `alt=""`.

**URL nuance:** an image CDN URL is typically an absolute HTTPS URL. `/cats` and `/dogs` are root-relative. A valid `href` can still point to a missing page—HTML semantics and resource availability are different kinds of correctness.

---

## Part 04 — Complete HTML documents, semantic sections, lists and captions

**Evidence:** [Workshop 02 — Build a Cat Photo App](./html/workshops/build-a-cat-photo-app/) completed **42/42** steps. Unlike the older archived fragments, the complete document shell was included in this workshop's submitted source.

### 1. HTML skeleton and metadata

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>CatPhotoApp</title>
  </head>
  <body>...</body>
</html>
```

- The doctype requests standards mode.
- The `html` element is the root and `lang="en"` identifies the primary document language.
- The `head` contains metadata, including `title` and character encoding.
- The `title` is **not** the visible page heading.
- `meta charset="UTF-8"` declares character encoding; `meta` is a void element.
- The `body` contains page content.

**Do not confuse** human language (`lang`) with character encoding (`charset`). No authored CSS, JavaScript or viewport meta element was used in this particular completed workshop.

### 2. Semantic groups and heading hierarchy

```text
body
├── main
│   ├── h1 (CatPhotoApp)
│   ├── section (Cat Photos)
│   │   └── h2, paragraphs, links and an image
│   └── section (Cat Lists)
│       └── h2, h3 headings, lists and two figures
└── footer
    └── attribution paragraph with a link
```

`main` signals primary content, `section` groups related topics and `footer` identifies supplementary final information. Heading level reflects hierarchy, not desired font size. **Extension:** when to use `section`, `article` or a generic container depends on their actual semantic role.

### 3. Unordered versus ordered lists

“Things cats love” uses `ul` with three items; “Top 3 things cats hate” uses `ol` with three items. Unordered lists convey collections; ordered lists convey sequence or ranking. Browser presentation can later change with CSS, independently of the underlying semantics.

### 4. Figure, caption and textual emphasis

```html
<figure>
  <img src="..." alt="A slice of lasagna on a plate.">
  <figcaption>Cats <em>love</em> lasagna.</figcaption>
</figure>
```

`figure` represents a self-contained illustration or supporting unit; `figcaption` supplies its caption. `em` indicates stress emphasis; `strong` expresses importance, seriousness or urgency. Default italic/bold styling does not exhaust their meaning.

### 5. Clickable images and external navigation

A relaxing-cat `img` sits inside an `a`, making the image linked content. The `alt` describes the image; the containing anchor's `href` identifies the destination. Another link uses `target="_blank"` to request a new browsing context. **Extension:** use new-tab navigation deliberately; its security and usability implications merit consideration beyond this exercise.

### 6. Verification boundaries

The learner's screenshots showed **42/42** accepted steps and a page Preview with photos, lists, captions and footer. This does not independently establish accessibility conformance, cross-browser layout, live deployment, source availability of every external asset or production performance.

---

## Part 05 — Independent Recipe Page Lab: structure, sequence and real image loading

**Evidence:** [Lab 03 — Build a Recipe Page](./html/labs/build-a-recipe-page/) was accepted by freeCodeCamp at **100%** using the learner's original Fish Recipe code. The learner also supplied a Preview showing a broken image despite passing the tests. The archived `index.html` is a **lightly polished local edition**, and that revised edition has **not** been independently re-submitted to freeCodeCamp.

### 1. From a user story to actual HTML

Lab 03 did not lead the learner step-by-step. It required selecting an appropriate collection of elements and assigning them the proper hierarchy. The page's user stories specify a valid HTML5 document, a visible recipe title, an introduction, ingredient and cooking sections, lists with at least four items each, and an image with `src` and `alt`.

This is a transition from **following instructions** to **implementing requirements**:

| Requirement | HTML representation | What it conveys |
| --- | --- | --- |
| Recipe identity | `title` and `h1` | Browser/tab identity vs visible main heading |
| Introduction | `p` | Introductory prose |
| Ingredients | `h2` + `ul > li` | A collection of ingredients |
| Instructions | `h2` + `ol > li` | An ordered procedure |
| Illustration | `img` with `src`, `alt` | External visual content with a textual alternative |

### 2. `head` and `body` are siblings

The learner initially wrote `<body><head>...</head></body>` and received failed checks for elements that appeared to be present. The corrected structure is:

```html
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Fish Recipe</title>
  </head>
  <body>
    <h1>Fish Recipe</h1>
  </body>
</html>
```

The `head` does not belong inside the `body`. Browsers use HTML parsing and error recovery; a tag's textual presence does not guarantee it becomes the intended DOM node in the intended location. A tester may check structure, not mere substring presence.

This reinforces the earlier lessons: **DOM is what the browser constructs, not necessarily exactly the tree the author imagined from the source text**.

### 3. Why ingredient lists differ from cooking procedures

A recipe typically has two forms of organization:

- `ul` for ingredients: the items usually form a set, not an ordered operation.
- `ol` for cooking steps: the order typically affects the result.

The `li` items are children of their associated list container, not independent paragraphs. CSS may alter marker appearance later, without changing these semantics.

### 4. A passing source test is not a successful asset request

The original solution included `<img src="abcd.com/fish.jpg" alt="that is fish">` and still passed the exercise checks. The screenshot showed a **broken image icon** and displayed the alternative text. Without a scheme and valid available local file, `abcd.com/fish.jpg` is a relative path; the browser cannot be assumed to retrieve a photo from the domain `abcd.com`.

The locally polished archive uses an externally hosted Wikimedia Commons fish photo and more descriptive `alt` text. Its source/licensing information is recorded in [Lab 03 README](./html/labs/build-a-recipe-page/README.md). Whether the image is retrievable on the learner's browser must be verified separately.

**Practical distinction:**

```text
HTML elements present and well arranged
              ≠
External image URL resolves and transfers successfully
              ≠
Full accessibility and cross-browser acceptance
```

Diagnose with **Developer Tools → Network** for image status/URL/content type and **Elements** for the actual DOM attributes. This is a useful lesson in not overclaiming automated checks.

### 5. Content quality beyond exact element counts

Four instructions named `cook1`, `cook2`, `cook3`, `cook4` can meet a minimum list length but do not constitute a useful recipe. The edited archive replaces placeholders with meaningful sequential actions and makes ingredients consistent with those actions.

**Engineering lesson:** passing acceptance checks is necessary for the exercise, but a quality page must also communicate real information accurately and intelligibly. The coursework remains an HTML fundamentals task, not proof of a culinary, safety or professional content review.

### 6. Bridge to future CSS

Without custom CSS, the browser's default styles already present `h1`/`h2`, bullet and numbered markers, and images. In later CSS lessons, layout and appearance may change, but **HTML semantics must remain correct**. This separation is the foundation for responsive web design.

---

## Part 06 — Bookstore Workshop: `div`, `class`, `id`, grouping and buttons

**Evidence:** [Workshop 03 — Build a Bookstore Page](./html/workshops/build-a-bookstore-page/) was accepted by freeCodeCamp at **19/19 steps (100%)**, according to the learner's final screenshot. The archived `index.html` preserves the learner's source content and structure, with only whitespace normalization.

### 1. The next structural idea: grouping beyond headings and lists

The page uses `<div class="card-container">` to contain **two** `<div class="card">` children. Each child has a unique `id`, a book-title `h2`, a descriptive paragraph and a `button` labeled "Buy Now". A second `<div class="btn-container">` groups "View Cart" and "Checkout".

The `div` element has **no intrinsic book, product or commerce semantics**. Its purpose here is neutral grouping. The words `card` and `btn-container` are human-authored class values, not built-in browser layout features.

### 2. Different roles for `class` and `id`

| Source | Actual purpose | Reuse expectation |
| --- | --- | --- |
| `class="card"` | Identifies both book-card elements as a group | Shared on multiple elements |
| `class="btn"` | Groups all four buttons | Shared on multiple elements |
| `id="sally-adventure-book"` | Distinguishes Sally's book | Unique per document |
| `id="dave-cooking-book"` | Distinguishes Dave's book | Unique per document |
| `id="view-cart-btn"` | Distinguishes the cart button | Unique per document |
| `id="checkout-btn"` | Distinguishes the checkout button | Unique per document |

A class may contain several whitespace-separated tokens. An ID is intended to identify exactly one element. A future CSS selector `.btn` targets the class, while `#checkout-btn` targets the ID. These selectors are **extensions**, because the submitted workshop contains no CSS.

### 3. Nested DOM structure determines ownership

The two book cards are siblings inside `.card-container`, **not** nested inside each other. Their `h2`, `p` and `button` descendants belong to the relevant card. The final two buttons are in `.btn-container`, outside both book cards. This distinction matters for source reading order, future CSS selectors and event handling.

The page's only `h1` labels the bookstore; each `h2` identifies a book title. A generic wrapper does not replace heading semantics. Inspect the DOM tree rather than inferring structure from indentation alone.

### 4. A clickable element is not a working business feature

A native `button` is keyboard-focusable and has an accessible text label by default. However, the four buttons have **no click logic** in the submitted HTML. `Buy Now`, `View Cart` and `Checkout` are labels, not evidence of working purchases, cart state or payment processing. This reinforces the Lab 03 lesson: **passing a source checker does not prove that an external or interactive feature actually works**.

### 5. Relation to earlier tasks and future CSS

- **Workshop 01:** headings and paragraphs organize text; Workshop 03 groups repeated text into larger components.
- **Lab 01:** malformed closing tags can change the DOM hierarchy and misplace a book into another card.
- **Lab 02:** `class` and `id` are attributes like `src` and `href`, but have different meaning.
- **Workshop 02:** `section`/`main` convey semantics, while `div` provides neutral grouping.
- **Lab 03:** `ul`/`ol` express list meaning, while `div` does not automatically create a list.
- **Future CSS/JavaScript:** class/ID selectors can target elements, and event handlers may add behavior; neither is implemented in this workshop.

**Checks still needed outside freeCodeCamp:** independent browser re-open, keyboard Tab order, responsive inspection and accessibility audit. A passing 19/19 screenshot is evidence for this workshop's acceptance tests only.

For British English IPA, detailed diagnostic examples and 20 unanswered questions, see [Workshop 03 REVIEW](./html/workshops/build-a-bookstore-page/REVIEW.md).

---

## Part 07 — Travel Agency Lab: metadata, package links and linked figures

**Evidence:** The learner's **original** [Lab 04 — Build a Travel Agency Page](./html/labs/build-a-travel-agency-page/) passed the freeCodeCamp checker at **100%**, while the Preview showed broken images because the three `img` elements used empty `src` values. The repository archives a **polished version** with source improvements and three working freeCodeCamp CDN URLs; it has **not** been re-submitted to freeCodeCamp.

### 1. New metadata: page description and character encoding serve different roles

Lab 04 required both `<meta charset="UTF-8">` and a separate `<meta name="description" content="...">` inside `head`. The first describes encoding; the second supplies an optional page summary to consumers such as search engines. The `title` is distinct from the on-page `h1` and must meet the lab's specified text.

The description alone is neither a visible paragraph nor proof of search rankings, accessibility or SEO performance. This exercise establishes the **HTML structure** only.

### 2. `ul > li > a`: list structure before link behavior

The two package choices are direct `li` children of `ul`, each with a nested anchor containing exact text **Group Travels** and **Private Tours**. The learner's earlier malformed `<a <li>` attempt made both list structure and link requirements fail; correcting the actual DOM hierarchy resolved the root cause. For this lab, each of the two links must point to `https://www.freecodecamp.org/learn` and use `target="_blank"`.

### 3. `figure > a > img` and sibling `figcaption`

Each itinerary figure has two direct children: the first is `a` containing `img`, and the second is `figcaption` containing visible text. The original attempt used `text="1"` as though it were visible content, but HTML caption text belongs **between** opening and closing tags. A caption inside the anchor does not meet this challenge's required nesting.

| Construct | Question answered | Consequence |
| --- | --- | --- |
| `href` | Where does this anchor navigate? | Can be a valid link even when an image is broken |
| `target="_blank"` | Where should navigation open? | Usually opens a new tab; usability needs independent consideration |
| `src` | What image should the browser fetch? | Empty or missing resources may show broken-image placeholders |
| `alt` | What textual alternative conveys the image? | Should describe meaningful visual content, not `img1` |
| `figcaption` | What visible text accompanies the figure? | Does not replace the image's `alt` requirement |

### 4. Acceptance tests versus real resource requests

The screenshot establishes the original lab's **100% checker result**, not working image downloads. In the polished edition, empty `src` values were replaced with the course's images of the Colosseum, the Alps and the sea, and placeholder captions were replaced with descriptions. These changes were reviewed structurally but were not tested through a new freeCodeCamp submission. Use the browser's **Elements** and **Network** panels to separate source structure from actual resource delivery.

### 5. Relationships to earlier material

- **Lab 02:** the image `src` and anchor `href` attributes are different, even when an image itself is clickable.
- **Workshop 02:** `figure`, `figcaption` and `target="_blank"` become combined requirements rather than individually guided steps.
- **Lab 03:** a passing source check can coexist with failed external resources.
- **Workshop 03:** a generic `div` is neutral grouping; `figure` and `ul` express more specific meaning.
- **Future work:** richer accessible link naming, keyboard review, verified image availability, responsive image sizing, actual itinerary navigation and booking interactions remain extensions.

For British English IPA, eight diagnostic cases and 24 unanswered questions, see [Lab 04 REVIEW](./html/labs/build-a-travel-agency-page/REVIEW.md).

---

## Part 08 — HTML Music Player Workshop: native audio and playback controls

**Evidence:** [Workshop 04 — Build an HTML Music Player](./html/workshops/build-an-html-music-player/) completed **9/9 steps (100%)** in the learner's final screenshot. Its [index.html](./html/workshops/build-an-html-music-player/index.html) is preserved from the learner's supplied final source, not rewritten as an invented production player.

### 1. Audio as a first-class HTML element

The document has a main heading `freeCodeCamp Tunes`, three track titles (`h2`), three artist paragraphs (`p`), and three separate `audio` elements. Each of the audio elements has an absolute HTTPS MP3 `src` plus `controls` and `loop` Boolean attributes:

```html
<h2>Scratching the Surface</h2>
<p>Artist: Quincy Larson</p>
<audio src="https://cdn.freecodecamp.org/curriculum/js-music-player/scratching-the-surface.mp3" loop controls></audio>
```

The markup provides native media controls without authored CSS or JavaScript. The `audio` element is **not** void and is explicitly closed with `</audio>`.

### 2. Boolean semantics: `controls` and `loop`

| Attribute | Applied behavior | Important misconception |
| --- | --- | --- |
| `src` | Identifies the audio resource | Does not guarantee HTTP success or supported decoding |
| `controls` | Requests browser-native playback controls | Does not imply autoplay or a universal UI |
| `loop` | Requests repetition after the media ends | Does not advance to the next track or start immediately |

Boolean HTML attributes are true when present, regardless of a string like `"false"`; omitting the attribute is different from setting `controls="false"`. The original workshop does **not** set `autoplay`, `preload`, an audio codec hint, custom controls, or a JavaScript event handler.

### 3. Each browser player is independent

Because the page contains three independent `audio` elements and no coordination code, two tracks may play simultaneously when the user starts both. The workshop is a basic music *page*, not a full playlist system with "play only one at a time" logic. The browser supplies the native player UI and media event handling.

**Accessibility and user experience:** nearby headings identify tracks visually and structurally, but this does not replace real keyboard and assistive-technology testing. Control affordances may vary by browser. Native controls should not be confused with the inert bookshop buttons in Workshop 03.

### 4. Media URL correctness vs actual playback

The three MP3s are hosted on freeCodeCamp's CDN and are **not** copied into this repository. Browser playback requires compatible audio and successful network delivery. If the element appears but playback fails, inspect **Developer Tools → Network** and device/browser audio settings before assuming an HTML parse error. A passing freeCodeCamp exercise is evidence of that challenge's acceptance, not a universal media availability guarantee.

### 5. The supplied document head and scope

The source retains `meta charset="UTF-8"`, `meta name="viewport" content="width=device-width, initial-scale=1.0"`, the document `title` *Working with the HTML Audio Element*, and `html lang="en"`. Viewport metadata supports mobile viewport handling; it does not itself create a responsive CSS design. The document `title` and the visible `h1` can legitimately differ.

**Connections:** `h1`/`h2`/`p` hierarchy (Workshop 01), complete HTML boilerplate (Workshop 02), external `src` resources (Lab 02 and Lab 04), and native control versus missing application logic (Workshop 03). [Workshop 04 REVIEW](./html/workshops/build-an-html-music-player/REVIEW.md) contains debugging cases, British English IPA and **26 unanswered questions**.

---

## Part 09 — HTML Video Player Workshop: source alternatives and browser playback

**Evidence:** [Workshop 05 — Build an HTML Video Player](./html/workshops/build-an-html-video-player/) passed the learner's final freeCodeCamp screenshot at **Step 13, 13/13 (100%)**. The archived [index.html](./html/workshops/build-an-html-video-player/index.html) reproduces the learner's video block and reconstructs the opening HTML5 scaffold from the lesson screenshots.

### 1. Video player versus alternative source candidates

The page contains exactly **one** `video` element with `width="640"`, `loop`, `controls`, `muted`, and a `poster` URL. Four nested void `source` elements provide MP4, WebM, Ogg and QuickTime candidates. The browser selects a suitable resource; **four sources do not render four players and are not a four-item playlist**. The `video` element needs `</video>`, while `<source>` does not have a closing tag.

```html
<video width="640" loop controls muted
       poster="https://cdn.freecodecamp.org/curriculum/labs/past-event2.jpg">
  <source src="https://cdn.freecodecamp.org/curriculum/labs/what-is-the-map-method-and-how-does-it-work.mp4" type="video/mp4">
  <source src="https://cdn.freecodecamp.org/curriculum/labs/mapmethod.webm" type="video/webm">
  <source src="https://cdn.freecodecamp.org/curriculum/labs/mapmethod.ogg" type="video/ogg">
  <source src="https://cdn.freecodecamp.org/curriculum/labs/mapmethod.mov" type="video/quicktime">
</video>
```

### 2. Boolean attributes, preview image and width

- **`controls`** asks the browser to provide native media UI; it is not a custom JavaScript player.
- **`loop`** repeats playback of the selected video after ending; it does **not** imply `autoplay` (which is absent).
- **`muted`** requests the initial muted state; like other HTML Boolean attributes, `muted="false"` still means present/true.
- **`poster`** is a separate still-image resource shown before a video frame is available. Successful poster loading does not guarantee playable media.
- **`width="640"`** is a fixed rendered width; a viewport meta declaration alone is not responsive styling. A max-width CSS adjustment would be a later extension.

### 3. Media format, MIME hint and actual decode support

The MIME values `video/mp4`, `video/webm`, `video/ogg` and `video/quicktime` describe candidate content. Container names and extensions do not guarantee support for the encoded codecs. Modern browsers may choose different candidates depending on their codecs and platform; support for QuickTime/MOV is not universal. **A source test passing does not establish successful HTTP delivery or decoding.**

To debug a blank player or failed playback, inspect the HTML tree, selected media URL (`currentSrc` during debugging), browser **Network** response, media/console diagnostics and UI mute state. Do not assume the browser loads every source in order or that all four are downloaded.

### 4. Relationship to Workshop 04 and future accessibility

| Comparison | Workshop 04 (Audio) | Workshop 05 (Video) |
| --- | --- | --- |
| Media context | Three separate `<audio src="...">` players | One `<video>` with four nested `<source>` candidates |
| Native controls | `controls` | `controls` |
| Repetition | `loop` | `loop` |
| New attributes practiced | MP3 `src` | `muted`, `poster`, `width` and explicit MIME `type` |
| Video alternatives | Not practiced | MP4/WebM/Ogg/MOV candidate selection |
| Scripted behavior | No custom JS | No custom JS |

**Accessibility extension, not completed exercise:** consider captions via a timed-text resource and `<track>`, a transcript and actual keyboard testing. `h1` and `poster` are not substitutes for video captions. Network availability, cross-browser compatibility and complete accessibility require independent checks.

For British English pronunciation, 30 independent review questions, code comparisons and troubleshooting, see [Workshop 05 REVIEW](./html/workshops/build-an-html-video-player/REVIEW.md).

---

## Part 10 — Audio and Video Lab: combined media, direct URLs and playback evidence

**Practice evidence:** The learner's original HTML passed **18/18 official checks (100%)**. The Preview showed a playable-looking video and an audio player with `0:00 / 0:00`; the original audio source was a relative MP3 path not supplied with the page. The revised archive uses freeCodeCamp's provided MP3 URL and was **not** resubmitted to the official checker.

### 1. The DOM contract and semantic regions

```text
body
├── h1 — page title
├── section
│   ├── h2 — video title
│   └── video[controls][width=640]
│       └── source[src=direct .mp4][type=video/mp4]
└── section
    ├── h2 — audio title
    └── audio[src=direct .mp3][controls][loop]
```

The two `section` elements represent related but distinct subject areas. They are not interchangeable with `div` when section semantics are intended. Each has its own descriptive `h2`; the page has only one main `h1`.

### 2. A valid URL is not necessarily a media resource

A YouTube `watch?v=...` URL points to a **webpage** rather than the file expected by an HTML video `source`. Declaring `type="video/mp4"` cannot turn that webpage into an MP4. Use a genuine direct media URL; a provider-hosted embedded player generally requires `iframe` and is **not** a substitute for this lab's `<video>` requirement.

A relative audio path such as `whatisthemapmethod.mp3` is valid HTML syntax but requires the corresponding file to exist at the resolved location. The original source met freeCodeCamp's attribute checks yet the screenshot showed no loaded audio duration. This is a useful distinction between **syntax/structure**, **network retrieval**, **decoding**, and **actual playback**.

### 3. Attribute semantics and user experience

| Construct | Behavior | Caveat |
| --- | --- | --- |
| `video controls` | Built-in video controls | Browser UI varies |
| `video width="640"` | Width hint in CSS pixels | Does not guarantee mobile responsiveness |
| `video > source` | Video candidate with optional MIME hint | MIME declaration is not resource or codec verification |
| `audio src="...mp3"` | Direct audio resource URL | File must be reachable and decodable |
| `audio controls loop` | Visible controls; repeat at end | Neither attribute forces autoplay |

**Manual check:** inspect Elements for nesting and Network for response status/type; try playing, pausing and reaching the track's end; inspect keyboard usability and distinguish the structural checker result from live behavior. For accessibility beyond this lab, investigate captions, transcripts and responsive layout. Those are extensions, **not** evidenced as completed here.

See [Lab 05 REVIEW](./html/labs/build-an-html-audio-and-video-player/REVIEW.md) for bilingual technical vocabulary, diagnostic examples and 28 self-assessment questions.

---

## Part 11 — Inline SVG and the Heart Icon Workshop

**Evidence:** the learner's Step 6 freeCodeCamp screenshot confirms **6/6 (100%)** for the SVG heart markup.

### Structure and geometry

The `<svg>` element creates an inline vector drawing. Its `width="24"` and `height="24"` specify the visible drawing size, while `viewBox="0 0 24 24"` maps an internal coordinate system from (0, 0) to (24, 24). The `<path>` child stores shape instructions in its `d` attribute. The workshop uses `fill="red"` on the parent, inherited by the heart path. A filled shape does not imply a filled rectangular background.

### Browser behaviour and boundaries

This SVG is part of the HTML document, not an externally downloaded image. Its visual dimensions are distinct from the coordinate system, and resizing the SVG does not automatically guarantee accessible or responsive design. The workshop implements a decorative static heart; it is not a "like" button and has no JavaScript actions. An accessible name for meaningful icons and `aria-hidden="true"` for purely decorative icons are extensions to consider according to context.

### Relating this to previous lessons

Unlike `<img src="...">`, the SVG path does not require an image URL. Unlike the `<video>` and `<audio>` resources, it is vector drawing data rather than playable media. `fill` is a presentation property, distinct from the link `href` and media `src` attributes. See [Workshop 06 REVIEW](./html/workshops/build-a-heart-icon/REVIEW.md) for examples, pronunciation and self-assessment questions.

---

## Part 12 — Third-party video embedding with iframe

[Workshop 07 — Build a Video Display Using iframe](./html/workshops/build-a-video-display-using-iframe/) introduces the distinction between embedding another web **document** and loading a media **file**. The learner's final code uses a 560×315 `iframe` and YouTube's `/embed/I0_951_MPE0` endpoint; the surrounding page has its own title and `h1`.

| Earlier source constructs | Workshop 07 distinction |
| --- | --- |
| `<video><source src="file.mp4" type="video/mp4"></video>` | The browser's native video element loads a video resource. |
| `<iframe src="https://www.youtube.com/embed/I0_951_MPE0"></iframe>` | A separate cross-origin YouTube document loads its own player. |
| `controls`, `loop`, `muted` on media elements | An iframe instead has a permissions-policy `allow` attribute and the embedded provider's UI. |
| A local or CDN media URL | A third-party embed URL may impose cookies, origin restrictions and network availability constraints. |

The fixed `width` and `height` determine a 16:9 viewport but do not make the page responsive. `allowfullscreen` permits fullscreen where supported, whereas `referrerpolicy="strict-origin-when-cross-origin"` limits referrer information; it does not disable third-party scripts or tracking. A normal YouTube watch page is not a direct MP4 URL. **Extension:** add an accessible iframe `title`, semicolon-separated feature directives in `allow`, and responsive CSS as appropriate. Those changes are not part of the archived accepted submission.

**Evidence boundary:** the learner completed the freeCodeCamp seven-step workshop, but source acceptance does not prove cross-browser playback, accessible keyboard operation, fullscreen behavior or mobile layout.

---
## Technical vocabulary — British English IPA

| Term | IPA | Vietnamese |
| --- | --- | --- |
| Markup | /ˈmɑː.kʌp/ | Đánh dấu |
| Element | /ˈel.ɪ.mənt/ | Phần tử |
| Attribute | /ˈæt.rɪ.bjuːt/ | Thuộc tính |
| Heading | /ˈhed.ɪŋ/ | Tiêu đề |
| Paragraph | /ˈpær.ə.ɡrɑːf/ | Đoạn văn |
| Hierarchy | /ˈhaɪə.rɑː.ki/ | Hệ phân cấp |
| Debugging | /ˌdiːˈbʌɡ.ɪŋ/ | Gỡ lỗi |
| Syntax | /ˈsɪn.tæks/ | Cú pháp |
| Semantic | /sɪˈmæn.tɪk/ | Ngữ nghĩa |
| Image | /ˈɪm.ɪdʒ/ | Hình ảnh |
| Anchor | /ˈæŋ.kə/ | Phần tử neo/liên kết |
| Alternative text | /ɒlˈtɜː.nə.tɪv tekst/ | Văn bản thay thế |
| Void element | /vɔɪd ˈel.ɪ.mənt/ | Phần tử rỗng |
| Document | /ˈdɒk.jə.mənt/ | Tài liệu |
| Character encoding | /ˈkær.ək.tə ɪnˈkəʊ.dɪŋ/ | Mã hóa ký tự |
| Section | /ˈsek.ʃən/ | Mục/phần nội dung |
| Unordered list | /ʌnˈɔː.dəd lɪst/ | Danh sách không thứ tự |
| Ordered list | /ˈɔː.dəd lɪst/ | Danh sách theo thứ tự |
| Figure | /ˈfɪɡ.ə/ | Hình minh họa |
| Caption | /ˈkæp.ʃən/ | Chú thích |
| Emphasis | /ˈem.fə.sɪs/ | Sự nhấn mạnh |
| Recipe | /ˈres.ɪ.pi/ | Công thức nấu ăn |
| Ingredient | /ɪnˈɡriː.di.ənt/ | Nguyên liệu |
| Instruction | /ɪnˈstrʌk.ʃən/ | Hướng dẫn |
| Sequence | /ˈsiː.kwəns/ | Trình tự |
| Accessibility | /əkˌses.əˈbɪl.ə.ti/ | Khả năng tiếp cận |
| Browser | /ˈbraʊ.zə/ | Trình duyệt |
| Bookstore | /ˈbʊk.stɔː/ | Cửa hàng sách |
| Container | /kənˈteɪ.nə/ | Vùng chứa |
| Card | /kɑːd/ | Thẻ nội dung |
| Class | /klɑːs/ | Nhóm/lớp |
| Identifier | /aɪˈden.tɪ.faɪ.ə/ | Định danh |
| Button | /ˈbʌt.ən/ | Nút bấm |
| Checkout | /ˈtʃek.aʊt/ | Thanh toán |
| Travel agency | /ˈtræv.əl ˈeɪ.dʒən.si/ | Công ty du lịch |
| Destination | /ˌdes.tɪˈneɪ.ʃən/ | Điểm đến |
| Itinerary | /aɪˈtɪn.ə.rər.i/ | Lịch trình |
| Package | /ˈpæk.ɪdʒ/ | Gói du lịch |
| Metadata | /ˈmet.əˌdeɪ.tə/ | Siêu dữ liệu |
| Description | /dɪˈskrɪp.ʃən/ | Mô tả |
| Music player | /ˈmjuː.zɪk ˈpleɪ.ə/ | Trình phát nhạc |
| Audio | /ˈɔː.di.əʊ/ | Âm thanh |
| Playback | /ˈpleɪ.bæk/ | Phát nội dung |
| Track | /træk/ | Bản nhạc |
| Loop | /luːp/ | Lặp |
| Boolean | /ˈbuː.li.ən/ | Giá trị logic |
| Viewport | /ˈvjuː.pɔːt/ | Vùng hiển thị |
| Video player | /ˈvɪd.i.əʊ ˈpleɪ.ə/ | Trình phát video |
| Media source | /ˈmiː.di.ə sɔːs/ | Nguồn dữ liệu đa phương tiện |
| Muted | /ˈmjuː.tɪd/ | Tắt tiếng |
| Poster | /ˈpəʊ.stə/ | Ảnh xem trước |
| Codec | /ˈkəʊ.dek/ | Bộ mã hóa/giải mã |
| MIME type | /maɪm taɪp/ | Kiểu dữ liệu truyền thông |
| Format | /ˈfɔː.mæt/ | Định dạng |
| Compatibility | /kəmˌpæt.əˈbɪl.ə.ti/ | Khả năng tương thích |
| Captions | /ˈkæp.ʃənz/ | Phụ đề chú thích âm thanh |
| Transcript | /ˈtræn.skrɪpt/ | Bản chép lời |
| Direct media URL | /dɪˈrekt ˈmiː.di.ə ˌjuː.ɑːrˈel/ | Đường dẫn trực tiếp đến tài nguyên media |
| Duration | /djʊəˈreɪ.ʃən/ | Thời lượng phát |
| Media player | /ˈmiː.di.ə ˈpleɪ.ə/ | Trình phát đa phương tiện |
| Vector graphics | /ˈvek.tə ˈɡræf.ɪks/ | Đồ họa vector |
| Scalable | /ˈskeɪ.lə.bəl/ | Có thể mở rộng tỷ lệ |
| Heart icon | /hɑːt ˈaɪ.kɒn/ | Biểu tượng trái tim |
| Coordinate | /kəʊˈɔː.dɪ.nət/ | Tọa độ |
| Path | /pɑːθ/ | Đường hình học |
| Fill | /fɪl/ | Màu tô |
| Inline frame | /ˈɪn.laɪn freɪm/ | Khung nội tuyến |
| Embed | /ɪmˈbed/ | Nhúng nội dung |
| Referrer | /rɪˈfɜː.rə/ | Nguồn giới thiệu/yêu cầu |
| Fullscreen | /ˈfʊl.skriːn/ | Toàn màn hình |
| Cross-origin | /ˌkrɒs ˈɒr.ɪ.dʒɪn/ | Khác nguồn gốc |
| Tabular data | /ˈtæb.jə.lə ˈdeɪ.tə/ | Dữ liệu dạng bảng |
| Table caption | /ˈteɪ.bəl ˈkæp.ʃən/ | Tiêu đề bảng |
| Row | /rəʊ/ | Hàng |
| Column | /ˈkɒl.əm/ | Cột |
| Header cell | /ˈhed.ə sel/ | Ô tiêu đề |
| Data cell | /ˈdeɪ.tə sel/ | Ô dữ liệu |
| Row group | /rəʊ ɡruːp/ | Nhóm hàng |
| Column span | /ˈkɒl.əm spæn/ | Phạm vi gộp cột |
| Arithmetic mean | /ˌær.ɪθˈmet.ɪk miːn/ | Trung bình cộng |
| Row header | /rəʊ ˈhed.ə/ | Ô tiêu đề hàng |
| Column header | /ˈkɒl.əm ˈhed.ə/ | Ô tiêu đề cột |
| Scope | /skəʊp/ | Phạm vi áp dụng |
| Merged cell | /mɜːdʒd sel/ | Ô gộp |
| Screen reader | /ˈskriːn ˌriː.də/ | Trình đọc màn hình |
| Assistive technology | /əˈsɪs.tɪv tekˈnɒl.ə.dʒi/ | Công nghệ hỗ trợ |
| Timetable | /ˈtaɪmˌteɪ.bəl/ | Thời gian biểu |
| Donation | /dəʊˈneɪ.ʃən/ | Khoản quyên góp |
| Label | /ˈleɪ.bəl/ | Nhãn |
| Required | /rɪˈkwaɪəd/ | Bắt buộc |
| Checkbox | /ˈtʃek.bɒks/ | Hộp kiểm |
| Subscribe | /səbˈskraɪb/ | Đăng ký nhận tin |
| Constraint validation | /kənˈstreɪnt ˌvæl.ɪˈdeɪ.ʃən/ | Kiểm tra tính hợp lệ theo ràng buộc |
| Accessible name | /əkˈses.ə.bəl neɪm/ | Tên có khả năng tiếp cận |
| Query string | /ˈkwɪə.ri strɪŋ/ | Chuỗi truy vấn |

## Cross-lesson self-assessment — answer independently

1. **Remember:** Explain the difference between an opening tag and an HTML element.
2. **Understand:** Why does a heading appear bold/larger than raw text without authored CSS?
3. **Analyze:** Why might `<heading2>About</heading2>` render but not behave semantically like `h2`?
4. **Apply:** Correct `<img href="photo.jpg" att="River mouth"></img>`.
5. **Understand:** How does an `img` become a clickable image when nested within `a`?
6. **Analyze:** An anchor has `href="/stations"` but returns HTTP 404. Is the HTML necessarily wrong?
7. **Understand:** Distinguish `lang="en"` from `meta charset="UTF-8"`.
8. **Apply:** Explain when `ul`, `ol` and `li` should be used in a coastal survey procedure vs an equipment inventory.
9. **Analyze:** Explain the relationship between `figure`, `img`, `figcaption`, `em` and `strong`.
10. **Evaluate — extension:** Is `target="_blank"` appropriate for every external link? Why or why not?
11. **Analyze:** Why does `<body><head>...</head></body>` create unexpected freeCodeCamp structural failures?
12. **Evaluate:** Why could the original recipe receive **100%** while its fish image was broken?
13. **Create:** Design a short HTML-only engineering procedure with an inventory, ordered steps, source-attributed image and descriptive `alt`.
14. **Evaluate — extension:** Which observations would you need to make before claiming a page is accessible and cross-browser compatible?
15. **Understand:** Why may both bookstore cards have `class="card"`, but not the same `id`?
16. **Analyze:** What relationships in the DOM would change if the first book card were missing its closing `</div>`?
17. **Evaluate:** Why is a `button` labeled "Checkout" not evidence of a working purchase flow?
18. **Apply:** Design a third card that retains the shared `card` class but has its own ID and heading.
19. **Compare:** When should a page use `div`, `section`, `article`, `ul` or `ol` rather than treating them as interchangeable?
20. **Evaluate — extension:** How would you verify correct keyboard focus order in an unstyled bookstore page?
21. **Apply:** Why must the two package choices be `li > a` rather than `a > li`?
22. **Analyze:** What exact child-order relationship must each itinerary `figure` satisfy?
23. **Evaluate:** Why could the original Travel Agency Page pass at 100% while all three images appeared broken?
24. **Understand:** What is the difference between `meta name="description"` and an introductory `p` paragraph?
25. **Create:** Describe three itinerary images with meaningful `alt` and `figcaption` text, avoiding redundant placeholders.
26. **Understand:** Why is `loop` not equivalent to `autoplay` in Workshop 04?
27. **Apply:** How would you turn the same MP3 URL into native browser audio controls using HTML only?
28. **Analyze:** Why can the three audio players play simultaneously in the completed music page?
29. **Evaluate:** How would you distinguish a missing MP3 resource from an unsupported media format?
30. **Evaluate:** What does Workshop 04’s 100% result prove, and what does it not prove about audio playback or accessibility?
31. **Remember:** Which native `<video>` attributes were present in Workshop 05, and which were absent?
32. **Understand:** Why does one `<video>` with four `<source>` elements render one player rather than four?
33. **Analyze:** How does `muted` differ from `autoplay`, and why does `muted="false"` not turn muting off?
34. **Apply:** What specific DevTools evidence would you inspect when a poster appears but playback fails?
35. **Evaluate:** Why is support for `video/quicktime` not guaranteed by the exercise passing its HTML tests?
36. **Compare:** Why does the HTML Music Player use three independent media elements but the Video Player uses one element with alternatives?
37. **Evaluate:** Can `width="640"` plus viewport metadata establish mobile responsiveness? Why or why not?
38. **Create — extension:** For a coastal field-experiment video, what captions, transcript and descriptive context might be needed beyond this workshop?
39. **Understand:** Why does Lab 05 use two `section` elements rather than two generic `div` elements?
40. **Analyze:** What is the difference between a YouTube watch-page URL and a direct MP4 URL in a `source` element?
41. **Evaluate:** What did Lab 05's 18/18 result prove, and what did the audio `0:00 / 0:00` preview leave unresolved?
42. **Apply:** Write a `video` element with `controls`, `width="640"` and a nested MP4 `source` with the correct MIME type.
43. **Debug:** How would you distinguish a missing MP3 resource from an unsupported media codec in Developer Tools?
44. **Compare:** When is `audio[src]` appropriate and when might nested `source` elements be useful?
45. **Evaluate:** What additional accessibility and mobile-layout work would improve this lab without changing its HTML user-story contract?
46. **Understand:** Explain the difference between SVG dimensions and viewBox coordinates.
47. **Analyse:** Why can inline SVG render a heart without an image URL?
48. **Apply:** How would you change the heart colour from red to blue?
49. **Debug:** How would you investigate an incorrect heart outline caused by the path data?
50. **Evaluate — extension:** When should an SVG icon receive an accessible name, and when is it decorative?

51. **Understand:** Why does an iframe embed another HTML document rather than a direct MP4 resource?
52. **Apply:** Rewrite a YouTube watch URL into its supported `/embed/VIDEO_ID` form.
53. **Analyze:** Explain the difference between `allowfullscreen` and `allow="autoplay"`.
54. **Evaluate:** Does `referrerpolicy="strict-origin-when-cross-origin"` block third-party cookies or all tracking?
55. **Debug:** What would you inspect if the iframe appears but playback fails?
56. **Apply — extension:** How could a meaningful iframe `title` improve accessibility?
57. **Compare:** What differences in browser control and network requests arise between native `video` and a third-party iframe?
58. **Create — extension:** Design a responsive iframe video panel for a coastal field-monitoring training site.
59. **Understand:** Why must Lab 06 use `main` as the sole direct `body` child?
60. **Debug:** What if an iframe is nested inside a wrapper rather than directly inside its section?
61. **Compare:** Why are iframe `title` and section `h2` both useful?
62. **Apply:** Turn a YouTube watch URL into an embed URL.
63. **Evaluate:** What does the dashboard completion marker demonstrate without the original submitted HTML?
64. **Remember:** What do `dl`, `dt` and `dd` represent?
65. **Compare:** Why are term–description pairs different from `ul > li` and `ol > li`?
66. **Analyze:** Does browser indentation prove `dd` is nested in `dt`?
67. **Apply:** Create a description list of three coastal measurements and their SI units.
68. **Evaluate:** What does the Workshop 08 7/7 screenshot prove, and what remains unverified?
69. **Debug:** How would you inspect the parsed DOM when a `dt` or `dd` closing tag is misplaced?

Answers are intentionally not supplied. Exercise-specific questions are preserved in each activity's `REVIEW.md`, including [Lab 03 REVIEW](./html/labs/build-a-recipe-page/REVIEW.md), [Workshop 03 REVIEW](./html/workshops/build-a-bookstore-page/REVIEW.md), [Lab 04 REVIEW](./html/labs/build-a-travel-agency-page/REVIEW.md), [Workshop 04 REVIEW](./html/workshops/build-an-html-music-player/REVIEW.md) and [Workshop 05 REVIEW](./html/workshops/build-an-html-video-player/REVIEW.md), plus [Workshop 06 REVIEW](./html/workshops/build-a-heart-icon/REVIEW.md) and [Workshop 07 REVIEW](./html/workshops/build-a-video-display-using-iframe/REVIEW.md).

---

## Part 13 — Video Compilation Lab: `main`, ordered sections and accessible embeds

**Evidence:** The learner's curriculum screenshot marks [Lab 06 — Build a Video Compilation Page](./html/labs/build-a-video-compilation-page/) completed. Because the original submitted HTML was not supplied, the source in this repository is a **reconstructed example**, not a claim that the archived file itself passed all 20 freeCodeCamp checks.

### 1. Direct-child relationships are part of the acceptance contract

The exercise demands one `main` as the only direct element child of `body`. Within it, the `h1` and introductory paragraph precede three `section` siblings. Each section has exactly the first three children `h2`, `p` and `iframe` in that order. This requirement concerns the **DOM tree**, not visual appearance or indentation.

A common failure is inserting a `header` as a sibling of `main`, placing an `iframe` inside another wrapper, or moving the description before `h2`. Inspect **Developer Tools → Elements** and count the direct children rather than inferring them from the Preview.

### 2. Three independently identified embedded browsing contexts

Unlike the previous workshop's single iframe, the new lab embeds three videos with separate descriptive `title` values, plus `src`, `height` and `width`. The `title` identifies an iframe to assistive technology; it does not replace its surrounding `h2` text. An HTTPS YouTube URL using `/embed/VIDEO_ID` is appropriate for an iframe; a YouTube `/watch?v=` page is not interchangeable with a direct media URL used by `video > source`.

The example adds `loading="lazy"`, `referrerpolicy` and `allowfullscreen` as optional enhancements. These do not replace any required attribute, and their presence does not ensure successful network access or mobile responsiveness.

### 3. Validation, loading and responsive limits

The 20 user stories verify document structure, content ordering, iframe URLs and metadata. Even if the source checker passes, embedded players may still fail because of network restrictions, permissions, third-party cookies, regional availability or provider settings. Fixed dimensions such as `width="560" height="315"` may overflow narrow viewports until responsive CSS is introduced in later units.

**Evidence discipline:** the dashboard completion marker confirms the learning activity was recorded as complete. It does not reveal the exact HTML originally submitted. This locally reconstructed example must be treated separately from that evidence. The [Lab 06 REVIEW](./html/labs/build-a-video-compilation-page/REVIEW.md) supplies British English IPA, failure cases and twenty unanswered questions.

---

## Part 14 — Major Web Browsers Workshop: `dl`, `dt` and `dd`

**Evidence:** The learner's Step 7 screenshot confirms Build a List of Major Web Browsers passed freeCodeCamp at **7/7 steps (100%)**. The archive reproduces their submitted HTML; no external historical fact-check or cross-browser audit was performed.

### Description list semantics

The page contains a single `dl`, holding five ordered term-and-description pairs as sibling `dt` and `dd` elements. Unlike `ul > li` or `ol > li`, this structure expresses **associations** rather than unordered items or procedural sequence. The browser's default `dd` indentation is a style, not a nesting relationship.

### Validation and practical interpretation

`dt` labels a browser; `dd` explains it. `title` in `head` is document metadata while `h1` in `body` is the visible main heading. There is no CSS, JavaScript, browser ranking or external asset. A 100% workshop check verifies lesson acceptance, not a screen-reader audit, historical accuracy of browser release years or cross-device quality.

**Engineering transfer:** A description list may also associate coastal station abbreviations with definitions or measured parameter names with values and units; if used in a scientific interface, accuracy and provenance remain separate obligations.

Review British English pronunciation, debugging checks and 24 unanswered practice questions in [Workshop 08 REVIEW](./html/workshops/build-a-list-of-major-web-browsers/REVIEW.md).

---

## Part 15 — Quincy’s Job Tips: semantic quotations and citations

**Evidence:** The learner supplied a complete final HTML document for [Workshop 09 — Build Quincy's Job Tips Page](./html/workshops/build-quincys-job-tips-page/) and reported completing the exercise. No final checker screenshot, exact step count or independent browser audit is available for this archive.

### Inline and block quotations

The document uses one `q[cite]` for a short quotation inside an introductory paragraph and three `blockquote[cite]` elements for extended quotations. One block quote contains plain text, while the other two contain several paragraph children. Browser quotation marks and block indentation are default presentation details, not guarantees that a source is accurate.

### Work titles versus attribution metadata

`cite="https://..."` on a `q` or `blockquote` is a source URL **attribute**; it does not display a clickable link by itself. The `<cite>` **element** around the work title in the first section marks the title of a creative work. The author name and `&mdash;` punctuation in the attribution paragraph are separate content. The wording of the quoted material and permission to reproduce it have not been independently verified against the published source.

### Document hierarchy

The `body` contains the learner's `h1`, introductory `p`, and `main`, in that order. Three titled `section` elements appear inside `main`. Moving the heading and introduction inside `main` might improve landmark completeness in a later revision, but the supplied final source is archived unchanged rather than silently edited to fit an extension.

### Review prompts (unanswered)

70. When is `q` preferable to `blockquote`?
71. Why does a `cite` attribute not automatically render a hyperlink?
72. Which content belongs inside a `<cite>` element: a person's name or the title of a work?
73. Why might adding literal quotation marks around `<q>` create duplicated punctuation?
74. How does a quoted `blockquote` containing four `p` elements differ from four separate quotations?
75. What can a freeCodeCamp code check prove about HTML structure, and what can it not prove about quotation accuracy, accessibility or copyright?

For detailed British English IPA, debugging examples and 20 independent self-assessment questions, see [Workshop 09 REVIEW](./html/workshops/build-quincys-job-tips-page/REVIEW.md).

---

## Part 16 — Cat Blog Page: semantic landmarks, articles and internal navigation

**Evidence:** [Workshop 10 — Build a Cat Blog Page](./html/workshops/build-a-cat-blog-page/) passed **19/19 steps (100%)** in the learner's final screenshots. The archived HTML retains the supplied source, including placeholder posts and fictional contact values. No independent freeCodeCamp retest or browser accessibility audit is claimed.

### Page landmarks and content hierarchy

The `body` contains sibling `header`, `main` and `footer` elements. The header contains the visible `h1`, a figure and navigation. The main region contains About and Posts sections. The Posts section contains three `article` elements, each with an `h3` and two paragraphs; Contact is a titled section in the footer. `section` groups a theme, whereas `article` represents a self-contained composition. Heading levels reflect hierarchy, not merely visual size.

### Internal navigation and contact handlers

The `nav > ul > li > a` links point to `#about`, `#posts` and `#contact`, matching unique section IDs. Fragment links allow navigation within the document without JavaScript. `address` represents page or article contact information, not any generic postal address. `tel:` and `mailto:` request an appropriate application handler; they do not guarantee a call or send an email. The sample values are fictional.

### Verification and future work

The screenshots show the externally hosted cat image and a narrow preview with horizontal scrolling. The archive has no viewport metadata or responsive CSS. A future revision may add responsive image sizing and viewport metadata, and test keyboard and screen-reader access. These extensions are not claimed as completed work.

### Review prompts (unanswered)

76. How does `header` differ from `head`?
77. Why are the three posts represented by articles inside a section?
78. How do fragment links find their matching IDs?
79. What is the role of `address` in the footer?
80. Why is a valid `mailto:` link not proof that an email was sent?
81. How can an HTML exercise pass while narrow-screen layout still needs improvement?

For British English IPA, debugging examples and 22 unanswered self-assessment questions, see [Workshop 10 REVIEW](./html/workshops/build-a-cat-blog-page/REVIEW.md).

---

## Part 17 — Event Hub: semantic structure, fragment links and meaningful event content

**Evidence:** The learner supplied their full HTML and screenshots showing the original [Lab 07 — Build an Event Hub](./html/labs/build-an-event-hub/) submission passed. The original used placeholder titles/descriptions and broken image paths. The revised archive preserves the semantic hierarchy, adds meaningful sample event content, viewport metadata and two official lab image URLs. The revised file has not been independently resubmitted to the official checker.

### 1. Structural contract

The first body element is `header`, containing `h1` and `nav > ul > li > a`. A sibling `main` contains exactly two sections, identified by `upcoming-events` and `past-events`. Each section begins with its required `h2` and contains two self-contained articles. Every article has an `h3` and a description; each past article also has an image.

### 2. Fragment navigation and HTML parsing

The original navigation mistake was a missing `>` after `li` and an `href` attached to a list item rather than its child anchor. A browser may recover enough to render text, but this does not mean the intended DOM exists. Use a complete `li` containing `a[href]`, and match each fragment to a unique section ID. This extends the internal navigation pattern from Workshop 10.

### 3. Resource checks and content quality

The original checker accepted the placeholder image paths even though Preview showed broken images. The revision uses the two freeCodeCamp JPEG URLs, visually inspected during preparation, with meaningful alternative text. The event descriptions are illustrative rather than verified event listings. A passing structure is distinct from a network request, image decoding, meaningful content and an accessibility audit. No CSS or JavaScript is included; mobile image sizing remains future work.

### Review prompts (unanswered)

82. Why is `header` different from `head`?
83. How can malformed nesting render visible text without producing a valid link?
84. How do the two `href` fragments match the section IDs?
85. Why does each event belong in an `article` within a `section`?
86. Why can a valid-looking image filename fail to render?
87. What distinguishes the original passing submission from the revised local archive?

For British English IPA, the acceptance matrix and 24 unanswered questions, see [Lab 07 REVIEW](./html/labs/build-an-event-hub/REVIEW.md).

---

## Part 18 — Hotel Feedback Form: native controls, validation and submission

**Evidence:** [Workshop 11 — Build a Hotel Feedback Form](./html/workshops/build-a-hotel-feedback-form/) reached **33/33 steps (100%)** in the learner's final screenshot. The supplied markup and defaults are archived. No independent checker retest or actual POST is claimed.

### 1. Form structure and accessible labeling

A form inside `main` groups controls for a submission. Four `fieldset` elements with `legend` headings separate personal information, first stay, reasons and ratings. An explicit `label[for]` points to a unique control `id`; the control's `name` is a submitted key and its value is the submitted data. A placeholder is a hint rather than a label. This builds on the IDs and semantic grouping practiced in earlier workshops.

### 2. Control types and constraints

Text and email fields are required. The optional number input permits empty input but otherwise must satisfy min 3, max 100 and the default integer step. The two first-stay radios share one name so only one is selected at a time. Five independent checkboxes share another name; checked boxes can produce repeated keys and unchecked boxes are omitted. `checked` and `selected` are Boolean attributes. Both ratings start at excellent and reputation is initially checked; these defaults are preserved, not endorsed as unbiased survey design.

### 3. Submission and verification boundaries

The form uses `method="POST"` and an external `action`. Native interactive submission normally validates controls before sending URL-encoded data; server validation remains essential. `textarea` supplies comments and `button[type=submit]` initiates submission. Inspect `form.checkValidity()` and `new FormData(form)` with fictional values instead of sending real personal information. Course completion does not establish backend acceptance, storage, mobile responsiveness or accessibility.

### Review prompts (unanswered)

88. How do `for`, `id`, `name` and `value` differ?
89. Why do the radio buttons share a name, and how do checkboxes behave differently?
90. What is the difference between `size` and `maxlength`?
91. Why can age be blank but not 101 or 4.5?
92. How do Boolean defaults affect form data and survey bias?
93. How can validation and form serialization be inspected without making a network request?
94. Why is POST not proof of encryption, server-side validation or persistence?

For British English IPA, debugging guidance and 28 unanswered questions, see [Workshop 11 REVIEW](./html/workshops/build-a-hotel-feedback-form/REVIEW.md).

---

## Part 19 — Final Exams Table: semantic data grids and column spanning

**Evidence:** [Workshop 12 — Build a Final Exams Table](./html/workshops/build-a-final-exams-table/) reached **10/10 steps (100%)** in the final screenshot. The supplied HTML ends after `</tbody>`; the visible footer and closing tags are restored. The arithmetic mean is checked. No independent official checker retest or browser audit is claimed.

### 1. Semantic table structure

`table` represents tabular data; `caption` names the dataset. `thead`, `tbody` and `tfoot` group the header, records and summary. Each `tr` contains cells; `th` supplies header semantics and `td` supplies data. The five student records have three cells each, in the same column order. This extends the semantic grouping used in lists, sections and forms: rows represent records, columns represent fields.

### 2. Logical columns versus actual cells

The footer has two actual cells: `td[colspan="2"]` for Average Grade and a `td` containing 78.8. The first occupies two logical columns and the second occupies the Grade column. The rest of the table still has three columns. The archive contains seven rows, three header cells and seventeen data cells. `rowspan` and explicit `scope` are explained as extensions, not used in the exercise.

### 3. Static values and verification boundaries

The grades sum to 394; dividing by five gives 78.8. HTML does not calculate the mean or update it when a grade changes. Inspect the row groups and cell span in Developer Tools; distinguish semantic markup from CSS borders, accessibility testing and dynamic data processing. For engineering tables, state units and aggregation methods and distinguish missing values from zero; a mean of station RMSE values is not automatically pooled RMSE.

### Review prompts (unanswered)

95. How do `caption`, `title` and `figcaption` differ?
96. What are the responsibilities of `thead`, `tbody` and `tfoot`?
97. Why is a `th` different from a visually bold `td`?
98. How many actual cells and logical columns are in the footer, and why?
99. Calculate the mean independently. Why does changing a grade not update it automatically?
100. How can the DOM and header associations be inspected without changing the source?
101. Design a model-validation table with station names, metrics, units and a scientifically meaningful summary.

For British English IPA, debugging guidance and 28 unanswered questions, see [Workshop 12 REVIEW](./html/workshops/build-a-final-exams-table/REVIEW.md).

---

## Part 20 — Book Catalog Table: semantic data grids and static record counts

**Evidence:** [Lab 08 — Build a Book Catalog Table](./html/labs/build-a-book-catalog-table/) passed **13/13 checks (100%)** in the learner's final screenshot. The archived HTML preserves the learner's table structure and replaces the twenty placeholder values with book records. The revised structure has been checked against the supplied conditions. No independent official checker retest or browser audit is claimed.

### 1. Semantic table structure

The header row establishes the four column headings in order: Title, Author, Genre and Publication Year. Each body row represents one book record with four data cells. The archive contains one table, three row groups, seven total rows, four header cells and twenty-one data cells. As in Workshop 12, the field order connects each data cell to its column heading.

### 2. Logical columns versus actual cells

The single footer cell uses `td[colspan="4"]` and occupies all four logical columns. Compare Workshop 12, where the label occupied two of three columns and a second cell displayed the mean. The actual number of cells and the number of occupied column positions are separate counts.

### 3. Static values and verification boundaries

There are five `tbody` rows, so the footer displays `Total Books: 5`. Adding a sixth record requires updating the text while keeping the span at four. HTML does not compute the total automatically. Inspect the row groups, header order, count and span using Developer Tools. For engineering applications, a station catalogue can use the same pattern with consistent measurement units, documented observation periods and explicit missing values.

### Review prompts (unanswered)

102. How does a record differ from a field in a catalogue?
103. Why must each body row use four data cells in the same order?
104. How many actual cells and logical columns does the footer have?
105. If a sixth record is added, what changes and why?
106. How do selected edition years and first publication years differ?
107. What can the original checker and the subsequent structural inspection each establish?
108. Design a four-column coastal station catalogue and specify how its count should be maintained.

For British English IPA, debugging guidance and 28 unanswered questions, see [Lab 08 REVIEW](./html/labs/build-a-book-catalog-table/REVIEW.md).

---

## Part 21 — Survey Form: input semantics, constraint validation and form data

**Evidence:** [Certification project 01 — Build a Survey Form](./html/certification-projects/build-a-survey-form/) passed **44/44 checks** in the learner's submission. The local edition replaces placeholders with a coastal-engineering survey, connects labels, names controls and keeps native validation. It was checked locally against the supplied conditions; the official checker has not been independently rerun. The first project is not the full certification.

### 1. Identifiers, labels and data keys

The required IDs `title`, `description`, `survey-form`, `name`, `email`, `number`, `dropdown` and `submit` serve the acceptance criteria. The descriptive label IDs are separate from their `for` associations. The latter match the input IDs. A control's `name` supplies its submitted key; its current value supplies its data. A placeholder is a hint, not an accessible label or a submitted default.

### 2. Native constraint validation

Required text and email controls reject empty values; the email control also checks email syntax. The revised number field represents whole years of coastal-engineering experience, from 0 to 50 inclusive, with step 1 and `required` retained from the learner's source. Zero is a valid value. The browser normally blocks invalid interactive submissions; email syntax does not prove mailbox ownership, and client-side validation is not a substitute for server validation.

### 3. Single versus multiple selections

The role dropdown offers selectable options with meaningful values. The radio group shares one name and represents one primary modeling interest. Checkboxes share one name but allow multiple distinct values. Unchecked controls are omitted from FormData; repeated keys are possible. The multiline comments field has its own name. The submit button triggers native checks; no real collection endpoint is configured in this HTML-only exercise.

### 4. Inspection and engineering connection

Use fictional inputs, `checkValidity()`, individual `validity` flags and `new FormData(form)` to inspect constraints and data without making a request. The same design pattern can support a coastal observation form or model configuration interface, provided units, valid ranges, missing values and server-side checks are defined independently.

### Review prompts (unanswered)

109. Why does a label ID differ from its `for` attribute?
110. How do `id`, `name`, `value` and `placeholder` serve different purposes?
111. Which constraints reject blank, malformed and out-of-range input?
112. Why is zero valid for the experience field? Is 50.5 valid?
113. Why must radios share a name, while several checked boxes can share a name and submit repeated entries?
114. How can FormData be inspected without submitting the form?
115. What does the original 44/44 result establish, and why does it not establish backend functionality or a certificate?
116. Design a coastal observation form with named fields, units, sensible constraints and accessible labels.

For British English IPA, debugging guidance and 28 unanswered questions, see the [Certification project 01 REVIEW](./html/certification-projects/build-a-survey-form/REVIEW.md).

---

## Part 22 — Tech Conference Schedule Table: explicit header associations and shared cells

**Evidence:** [Workshop 13 — Build a Tech Conference Schedule Table](./html/workshops/build-a-tech-conference-schedule-table/) reached **14/14 steps (100%)** in the final screenshot. The learner supplied the complete HTML; the archive retains it unchanged. Local parsing verifies the structure, not independent freeCodeCamp checker results or assistive-technology behavior.

### 1. Meaningful two-dimensional data

Workshop 12 and Lab 08 introduced native table groups, captions, header cells, data cells and merged footer cells. Workshop 13 uses a caption and two dimensions of explicit header semantics: time labels are row headers, and Track A, B and C are column headers. For CSS for Beginners, the contextual pair is 10:00 AM and Track B. Using native `th` elements with `scope="row"` and `scope="col"` helps assistive technologies expose the relationships. Visual boldness alone does not provide header semantics.

### 2. Actual cells versus logical positions

A normal row contains one row header and three data cells. Break and Lunch Break each have one row header and one data cell with `colspan="3"`. In every row four logical column positions are occupied. The seven total rows contain ten actual header cells and fourteen actual data cells: 24 cells occupy 28 grid positions. Unlike the earlier tables, the merged cells are within `tbody`, describing common events rather than a footer summary.

### 3. Accessibility and evidence

A static data table is not an interactive grid; ordinary Tab navigation need not focus every cell. Use the accessibility inspector and screen-reader table-navigation commands to evaluate exposed roles and practical header associations. No specific spoken announcement is guaranteed by the markup alone. The workshop has no custom CSS and does not establish responsive behavior or WCAG conformance; complex header groups, `rowspan`, and explicit `id` / `headers` associations remain extensions.

### 4. Transfer to engineering

In a salinity validation table, row headers can identify monitoring stations and column headers can specify metrics and units. Use captions that state the variable and period, distinguish missing values from zeros, and merge cells only when one fact truly applies to the spanned columns. Avoid treating static markup as a calculation, data collection or simulation system.

### Review prompts (unanswered)

117. What different roles do the page title, main heading and caption play?
118. How does `scope="row"` differ from `scope="col"`?
119. Which two headers identify JavaScript Fundamentals?
120. Why do the break rows have two actual cells but four logical columns?
121. Calculate the actual and logical cell counts for the full table.
122. What would an incorrect span of four do after the time header?
123. How can DOM inspection, screen-reader testing and the curriculum checker establish different kinds of evidence?
124. Design an accessible coastal-model validation table with station row headers and unit-aware column headers.

For British English IPA, debugging guidance and 28 unanswered questions, see the [Workshop 13 REVIEW](./html/workshops/build-a-tech-conference-schedule-table/REVIEW.md).

---

## Part 23 — Debug a Donation Form: semantic labels and native validation

**Evidence:** [Lab 09 — Debug a Donation Form](./html/labs/debug-a-donation-form/) passed **19/19 checks (100%)** in the learner's submission. The original complete HTML and passing screenshot were supplied. Local parsing checks the supplied conditions; the archive preserves the markup apart from trailing whitespace. The official checker and browser accessibility audit were not independently rerun.

### 1. Debug source syntax, not only appearance

The original inputs had invalid end tags. Input is a void element and must not have an end tag. HTML parser error recovery can hide syntax mistakes from visual inspection; correct display alone is not proof of correct source. This revisits the early debugging labs and the void media/metadata elements from the document-structure lessons.

### 2. Label relationships and accessible names

Four explicit labels target unique IDs fullname, email, donation and subscribe. The submitted data keys are name, email, amount and newsletter respectively. The ID is the association target; the name identifies a form-data key. The Send input is a submit button named by its value and does not require a separate label. This builds on Workshop 11 and the Survey Form certification project, making accessibility a specific independent debugging responsibility.

### 3. Native input behavior and validation limits

The email field uses type email instead of text. Full name, email and amount are required; the newsletter checkbox and button are not. Required is Boolean: its presence is true even if the written value is false. A valid email format does not establish ownership. The numeric amount lacks a positive range or explicit step, so zero and negative integers can be valid and the default step may reject fractional currency amounts. These are production-rule limitations rather than changes made to the exercise.

### 4. Submission and engineering transfer

With no method/action, a normal valid submission uses GET targeting the current document and can expose named data in a URL query. An unchecked checkbox is omitted; when checked it sends newsletter=on in this source. No payment backend is configured. Inspect FormData using fictional values without submitting. In coastal monitoring, use explicit unit-aware labels, meaningful field names and scientifically justified constraints; for example, negative water level relative to a reference datum may be legitimate. Client validation does not replace server checks or physical interpretation.

### Review prompts (unanswered)

125. Why is an input end tag invalid even when the field renders?
126. How do for, ID and name serve different purposes?
127. Which control is named by its value rather than a separate label?
128. Which three fields are required and why is subscription optional?
129. What does type email validate, and what does it not validate?
130. Why might a negative integer be valid while 25.50 is invalid in this form?
131. What values does a checked or unchecked newsletter checkbox contribute, and why should fictional data be used?
132. Design a labeled coastal measurement form with appropriate domain constraints and explain how to verify it.

For British English IPA, debugging guidance and 28 unanswered questions, see the [Lab 09 REVIEW](./html/labs/debug-a-donation-form/REVIEW.md).

---

## Part 24 — Debug a Coding Journey Blog Page

**Evidence** — The learner's Step 9 screenshot shows **9/9 steps (100%)**. The local archive removes the repeated plain-text email after the footer link and trims trailing whitespace. [Workshop 14](./html/workshops/debug-a-coding-journey-blog-page/)

### Heading hierarchy and semantic regions

The page uses one `h1` for its title and five `h2` headings for navigation, the three article titles and contact information. Four `h3` headings introduce article subsections. This builds on the curriculum outline and cat blog by making heading levels and landmarks the focus of a debugging exercise. A page-level `nav`, `main` and `footer` identify regions, while the three `article` elements group the blog entries.

### Fragment links and contact

Each navigation link points to a unique heading ID. In this source, `#post1`, `#post2` and `#post3` refer to the corresponding article headings. Renaming a target ID calls for updating its link at the same time. A `mailto:` link hands the address to the configured mail handler. These patterns also suit a fieldwork diary where each observation has a heading and a stable fragment link.

### Verification

Parse the HTML to confirm heading order, nesting, unique IDs, matching links and one visible email address. In a browser, check keyboard navigation and verify headings and landmarks in the accessibility tree. The learner's screenshot records the platform result for the submitted source. The local copy was checked structurally after the footer cleanup.

### Review prompts

133. Why is each article title an h2?
134. How does an h3 identify a subsection within an article?
135. How do landmarks and headings support different ways of navigating?
136. What joins a fragment link to its destination?
137. What role does the local mail handler play when opening a mailto URI?
138. Design an outline and fragment links for three engineering field reports.

Read [Workshop 14 REVIEW](./html/workshops/debug-a-coding-journey-blog-page/REVIEW.md) for British English IPA and 28 practice questions.

---

## Part 25 — Build an Accessible Audio Controller

**Evidence** — The learner's final Step 7 screenshot shows **7/7 steps (100%)**. The local version preserves the submitted HTML. [Workshop 15](./html/workshops/build-an-accessible-audio-controller/)

### Native control semantics

Play and Mute are native buttons, named by their visible text. The native range input provides slider semantics and keyboard interaction. The interval is 0–100, the initial value is 50 and the default step is 1. The exercise demonstrates the control markup. Actual playback and muting would require connecting the controls to an audio source.

### Name and description

The two references in `aria-labelledby="volume-label volume-description"` resolve to visible spans. Their text contributes to the slider's accessible name in reference order. Here the expected name is **Volume Adjust the sound level**. A separate `aria-describedby` association can expose supplementary instructions as an accessible description when the design calls for that distinction. [W3C WAI guidance](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/)

### Verification and application

Check the unique IDs and the matching references in the source. In the browser, navigate by Tab, adjust the slider by keyboard and inspect its role, name and value in the accessibility tree. The same structure can support controls for simulation time or map opacity with labels and ranges appropriate to the task.

### Review prompts

139. Which text supplies the names of the two buttons?
140. What name is computed for the range input and in which order?
141. How does an accessible description differ from its name?
142. What are the range bounds, default step and initial value?
143. Which parts of this exercise would still need application logic for playback?
144. Specify a native slider for a coastal model and explain how you would test it.

Read the [Workshop 15 review](./html/workshops/build-an-accessible-audio-controller/REVIEW.md) for IPA, debugging guidance and 28 practice questions.

---

## Part 26 — Build a Checkout Page

**Evidence** — The learner completed the freeCodeCamp lab. The local version reconstructs it using the supplied criteria and screenshot. Its original design includes a Coastal Field Notebook, an offline product illustration and a native HTML form. [Lab 10 README](./html/labs/build-a-checkout-page/README.md)

### Structure and accessible controls

A single Checkout heading is immediately followed by the Your Cart and Payment Information sections. The product uses a descriptive text alternative. Both required text inputs use matching IDs and labels. The visible asterisks are hidden from the accessibility tree while native required attributes communicate the state.

### Name versus format instruction

The Card number label supplies the accessible name. Its helper paragraph immediately follows the input and is linked with `aria-describedby`. The format is a sample 16-digit value with optional spaces between groups of four. This directly extends Workshop 15 by separating the control's name from the explanatory text. [W3C WAI guidance](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/)

### Validation and review

A text input preserves the identifier format. `inputmode` hints at a suitable keyboard, and `pattern` constrains the demo format. The browser exposes the input’s native validity through its constraint validation API. The local example presents form structure and format guidance. The same association pattern suits survey forms that describe station IDs or measurement units.

### Review prompts

145. Which two regions follow Checkout in document order?
146. What makes the product alternative text useful?
147. How do the label, asterisk and required attribute work together?
148. How would an accessible name differ from the card-number description?
149. How do inputmode, pattern and required contribute different behavior?
150. Apply the same techniques to an instrument serial number and explain your verification steps.

Read [Lab 10 REVIEW](./html/labs/build-a-checkout-page/REVIEW.md) for British English IPA, debugging guidance and 28 practice questions.

---

## Part 27 — Design a Movie Review Page

**Evidence** — The learner’s screenshot shows 15/15 checks passing. The local edition keeps the required HTML sequence and turns the placeholder text into a fictional Rise Beyond review. [Lab 11 README](./html/labs/design-a-movie-review-page/README.md)

### Content order and image purpose

Main contains the film title, a poster, a synopsis, a rating and the cast section. The h1 identifies the film and the h2 marks a distinct topic. The informative poster has an alt description of the guitarist and city skyline. The synopsis conveys plot information separately.

### Equivalent rating representations

The rating begins with the label Movie Rating, then an aria-hidden span with ten star symbols, then the parenthesized score 9.2/10 in ordinary text. The stars offer a quick whole-star impression. The score remains the precise value available to both sighted readers and assistive technology. Applying aria-hidden to the whole paragraph would remove the label and value along with the decorative characters.

### Cast list and transfer

Each list item marks one actor–character pair. The actor name is inside b and the role follows the word as. This connects earlier exercises on lists, headings, images and ARIA. For an engineering dashboard, a coloured swatch can sit alongside equivalent text that states the measurement category or status. Confirm that the textual equivalent carries the same information before hiding a redundant visual marker.

### Review prompts

151. What information does the alt text add to the movie title?
152. Why is the exact score outside the aria-hidden span?
153. How would you update the visual stars to match a lower numeric score?
154. Why are actor and character names kept within the same list item?
155. Where can you compare DOM contents with computed accessibility properties?
156. Apply the visual-plus-text pattern to the quality flag of a coastal observation.

Read [Lab 11 REVIEW](./html/labs/design-a-movie-review-page/REVIEW.md) for the full acceptance matrix, Console inspection, British English IPA and 28 practice questions.

---

## Part 28 — Build a Multimedia Player

**Evidence** — The learner’s screenshot shows 27/27 checks passing. The local version corrects placeholder media metadata and adds real course URLs, English timed text and a written summary. All 27 supplied structural conditions were checked separately for the archive. [Lab 12 README](./html/labs/build-a-multimedia-player/README.md)

### Source, player and timed text

The audio and video elements expose native controls. Source children identify their audio/mpeg and video/mp4 resources. A track child after the MP4 source associates English WebVTT subtitles with the video. A separate link in the notes points to the original timed text. This lets a reader consult both an original summary and the course’s time-coded text.

### Accessible identification and delivery

The section headings provide navigation and the two aria-label values identify their respective controls. Source and track are void elements, yet the parent players require corresponding closing tags. The cross-origin track is requested through the video’s anonymous CORS mode; the media and text responses must be compatible with that request. Confirm actual playback and subtitle visibility separately from positive DOM checks.

### Transfer and review prompts

A coastal survey tutorial could combine a spoken description of equipment, a native video player with synchronized instructions, and readable notes for users who cannot play the video at that moment.

157. What distinguishes the source element from the track element?
158. How do kind, srclang and label describe the English track?
159. Why can an exercise pass DOM checks even if the media does not load?
160. How would you isolate a timed-text loading error from a media decoding error?
161. Which elements have closing tags, and which are void?
162. Design three sections for an accessible fieldwork media page.

Read [Lab 12 REVIEW](./html/labs/build-a-multimedia-player/REVIEW.md) for the acceptance matrix, debugging, vocabulary and 28 practice questions.

---

<a id="computers-review"></a>

## Part 29 — Computers / Computer Basics

Computer Basics gồm **14 bài lý thuyết, một Review và một Quiz**. Đây là một chương học độc lập giữa HTML và CSS. Phần này có tài liệu lý thuyết và câu tự luyện trong [computers/computer-basics](./computers/computer-basics/README.md). Ảnh học tập ghi nhận 0/16. Việc xuất bản tài liệu chưa thay đổi tiến độ trên freeCodeCamp.

| Chủ đề | Liên hệ với HTML | Vì sao cần trước CSS |
| --- | --- | --- |
| Máy tính, mạng và công cụ | Trình soạn thảo lưu mã lên ổ, trình duyệt đọc mã và tải tài nguyên | Tách lỗi sửa/lưu tệp, lỗi mạng và lỗi kiểu dáng. |
| Hệ thống tệp | `href` và `src` dựa vào địa chỉ của tài liệu | Tìm chính xác stylesheet được liên kết và tài nguyên được dẫn từ bên trong CSS. |
| Duyệt web hiệu quả | Dùng trình duyệt, URL, DevTools và nguồn tham khảo | Thử một thay đổi nhỏ rồi đọc Network, Elements, Styles và Computed để thấy nguyên nhân. |

Ví dụ một trang dựng được biểu mẫu nhưng không hiện phông chữ. Đầu tiên xác nhận trang mở đúng thư mục, stylesheet thực sự tải và phân tích được. Sau đó mới kiểm tra URL của phông trong CSS, trạng thái phản hồi, quy tắc áp dụng và kiểu chữ dự phòng. Cách làm này nối kiến thức Computer Basics với việc gỡ lỗi CSS.

[Ôn chi tiết 16 bước và làm 16 câu có lời giải](./computers/computer-basics/REVIEW.md) · [Mở chương trình freeCodeCamp](https://www.freecodecamp.org/learn/computer-basics)

<a id="bai-tu-kiem"></a>

## Bài tự kiểm trước CSS

### Tình huống tích hợp

Bạn đang làm một trang ghi chép đo độ mặn tại `pages/survey.html`. Trang có bảng mẫu theo giờ, ảnh vị trí trạm và form lọc số liệu. Ảnh ở `assets/stations.webp` và stylesheet ở `styles/site.css`, cả hai thư mục nằm ngang cấp với `pages`. Các đoạn sau được rút từ một bản đang lỗi:

```html
<link rel="stylesheet" href="styles/site.css">
<main>
  <h1>Ghi chép đo độ mặn</h1>
  <h3>Bản đồ trạm</h3>
  <img src="../assets/Stations.webp" alt="image">
  <a href="#results">Bấm vào đây</a>
  <form>
    <label for="station-code">Mã trạm</label>
    <input id="station" name="station" type="number" required="false">
    <p id="station-format">Mã gồm ba chữ số, ví dụ 007.</p>
  </form>
  <section id="results">
    <h2>Kết quả</h2>
    <table>
      <tr><td>Giờ</td><td>Trạm A</td></tr>
      <tr><td>09:00</td><td>8.2</td></tr>
    </table>
  </section>
</main>
```

Sửa đường dẫn; giải thích ý nghĩa heading; viết lại văn bản thay thế nếu ảnh minh họa vị trí A ở cửa sông và B phía thượng lưu; đổi tên liên kết; sửa association của form và giữ được mã `007`; đưa các quan hệ hàng/cột vào bảng. Sau đó thử một quy tắc CSS nhỏ với màu tiêu đề, quan sát trình duyệt khi viết sai một ký tự trong `href` và khi viết selector khớp sai.

### Câu tự kiểm

1. Khi View Source và Elements khác nhau, mỗi công cụ đang cho bạn xem thứ gì?
2. ID phù hợp làm gì trong link fragment, nhãn form và hướng dẫn ARIA? Khi nào dùng class tốt hơn?
3. Tại sao nội dung `abbr` hoặc một dấu sao nhìn thấy chưa đủ để thay cho lời hướng dẫn rõ ràng?
4. Hai radio có chung `name` nhưng cùng `value`. Người dùng vẫn đổi lựa chọn được. Dữ liệu gửi gặp vấn đề gì?
5. Nếu ô `8.2` có số nhưng không có đơn vị và tiêu đề hàng, một người đọc bảng theo ô mất thông tin gì?
6. So sánh subtitle, caption, transcript và summary cho cùng một video bài học.
7. Khi màu tiêu đề không đổi, làm sao xác định lỗi thuộc đường dẫn, CSS parser, selector hay cascade?
8. Lab báo xanh. Cần quan sát thêm gì để khẳng định một video có phụ đề chạy được trên máy của bạn?
9. CSS khác HTML ở vai trò nào? Thế nào là selector, property và value trong quy tắc `h1 { color: navy; }`?
10. Khi nào một dự án trên GitHub có thể tải HTML nhưng không tải tài nguyên đang hoạt động trên Windows?

<details>
<summary>Mở đáp án tình huống và câu tự kiểm</summary>

**Tình huống.** Đặt `link` trong `head` với `href="../styles/site.css"`. Dùng `src="../assets/stations.webp"` theo đúng tên trên đĩa. Dùng `h2` cho Bản đồ trạm, cùng cấp với Kết quả. Có thể dùng `alt="Trạm A ở cửa sông, trạm B ở phía thượng lưu"` và đặt link **Xem bảng kết quả đo**. Chọn `label for="station"` và ô `id="station" name="station" type="text" inputmode="numeric" pattern="[0-9]{3}" aria-describedby="station-format"`. Thêm `required` nếu mã là bắt buộc, bỏ thuộc tính nếu là bộ lọc tùy chọn. Với bảng, thêm caption kèm đơn vị, dùng hai `th scope="col"` và `th scope="row"` cho 09:00. Với trình duyệt, đọc yêu cầu CSS trong Network trước, rồi chọn `h1` trong Elements và đối chiếu Styles/Computed.

| Câu | Đáp án ngắn |
| --- | --- |
| 1 | View Source hiển thị tài liệu nguồn đã tải, Elements hiển thị cây sau khi trình duyệt phân tích và sau các thay đổi lúc chạy. |
| 2 | ID cung cấp đích duy nhất cho liên kết hoặc quan hệ. Class đặt tên một nhóm có thể tái sử dụng để định kiểu. |
| 3 | Cần nêu rõ tên đầy đủ, lý do hoặc định dạng ngay ở nơi người dùng có thể đọc. Dấu sao cần đi cùng trạng thái bắt buộc thật nếu trường bắt buộc. |
| 4 | Máy chủ nhận cùng giá trị dù chọn phương án khác nhau. Đặt `value` có nghĩa riêng cho từng phương án. |
| 5 | Mất đơn vị, thời điểm và/hoặc tên trạm; con số đơn lẻ chưa đủ để diễn giải. |
| 6 | Subtitle đồng bộ lời thoại, caption có thể thêm âm thanh quan trọng, transcript là bản chép riêng và summary rút gọn. Xem đúng mục đích người dùng cần. |
| 7 | Xem URL, Response và Content-Type trong Network. Nếu tệp đúng, thử xem quy tắc có xuất hiện trong Styles, kiểm tra selector, khai báo lỗi và giá trị cuối trong Computed. |
| 8 | Thử tải thực, phát và tua video, bật track, quan sát cue hiện đúng thời điểm và kiểm tra thông báo Console nếu lỗi. |
| 9 | HTML diễn đạt nội dung/cấu trúc. CSS định kiểu. Selector là `h1`, property là `color`, value là `navy`. |
| 10 | Có thể do tên chữ hoa/thường khác, đường dẫn từ gốc bỏ qua tên dự án hoặc thiếu tệp trong commit. Đối chiếu URL đang tải với đường dẫn trên GitHub. |

</details>

### Checklist bàn giao sang CSS

- [ ] Viết từ đầu một tài liệu HTML có `lang`, charset, title, viewport, một vùng nội dung chính và dàn heading logic.
- [ ] Tạo một ảnh có văn bản thay thế hữu ích, một liên kết có tên rõ, một bảng có quan hệ header và một form có nhãn, giá trị gửi cùng hướng dẫn.
- [ ] Giải thích một lỗi do parser, một lỗi do đường dẫn và một lỗi do tên tiếp cận. Với mỗi lỗi, chỉ ra bằng chứng sửa thành công.
- [ ] Hoàn thành phần Computer Basics Review và Quiz chính thức, ghi lại các lỗi lý thuyết còn nhầm.
- [ ] Gắn một stylesheet nhỏ, xác nhận nó tải đúng, rồi giải thích một quy tắc đang áp dụng lên phần tử nào. Sang CSS để học chính thức selector, cascade, inheritance và box model.

## Future topics — not yet completed

- **Further HTML:** complex table structures with multi-level header associations, more advanced forms and validation patterns, deeper navigation accessibility and other accessibility checks.
- **CSS basics:** rules, selectors, specificity, inheritance, cascade, color, typography and the box model.
- **CSS layout:** dimensions, Flexbox, Grid, positioning, overflow, media queries and mobile-first design.
- **Visual behavior:** pseudo-classes, pseudo-elements, CSS variables, transitions, transforms and animations.
- **Project quality:** keyboard checks, responsive inspection, cross-browser behavior and certification projects.

**Maintenance:** keep the cumulative review grounded in completed work, separating what was practiced, technically explained, introduced as an extension and not yet studied. Do not add completion dates, Python tests or repository-update scripts.
