# Computers — Ôn tập nền tảng máy tính trước CSS

## Bản đồ 16 bước

| Bước | Trọng tâm | Bằng chứng bạn có thể tự tạo |
| --- | --- | --- |
| 01 | Bộ phận máy tính | Chỉ ra CPU, RAM, ổ lưu trữ và thiết bị nhập/xuất trong quy trình mở một trang. |
| 02 | Bàn phím, chuột, thiết bị trỏ | Tìm một từ trên trang và đi đến liên kết bằng bàn phím. |
| 03 | Nhà cung cấp dịch vụ Internet | Phân biệt lỗi kết nối cục bộ với lỗi của một website. |
| 04 | Đăng nhập máy an toàn | Giải thích mật khẩu, mã PIN thiết bị, khóa màn hình và MFA. |
| 05 | Công cụ của lập trình viên | Chọn Explorer, trình soạn thảo, trình duyệt, DevTools hoặc Git cho một tác vụ. |
| 06 | Ứng dụng quản lý tệp | Đọc thanh địa chỉ, nhận biết thư mục hiện hành và phần mở rộng. |
| 07 | Quy ước đặt tên | Đặt tên tệp ổn định và phát hiện lỗi hoa/thường. |
| 08 | Tổ chức dự án web | Tạo cây thư mục, tính đường dẫn tương đối và biết lúc cần máy chủ cục bộ. |
| 09 | Tạo, di chuyển, xóa | Thao tác trên bản sao và cập nhật các tham chiếu bị ảnh hưởng. |
| 10 | Tìm tệp và thư mục | Tìm đúng bản sao đang được trình duyệt hoặc trình soạn thảo mở. |
| 11 | Các loại tệp web | Nối phần mở rộng, định dạng và kiểu nội dung với vai trò của tệp. |
| 12 | Các trình duyệt phổ biến | Cài từ nguồn chính thức, cập nhật và so sánh cùng một trang. |
| 13 | Browser, website, search engine | Phân tích vai trò của từng thành phần và một URL cụ thể. |
| 14 | Tìm kiếm hiệu quả | Viết truy vấn có ngữ cảnh và tái hiện một ví dụ chính thức. |
| 15 | Review chính thức | Tự tóm tắt ba nhóm bằng ví dụ của mình và mở bài Review của khóa học. |
| 16 | Quiz chính thức | Làm Quiz trên freeCodeCamp và ghi lại khái niệm cần ôn thêm. |

Thứ tự nhóm và bài được đối chiếu với [danh mục Computer Basics](https://www.freecodecamp.org/learn/computer-basics) và [cấu trúc Responsive Web Design v9](https://github.com/freeCodeCamp/freeCodeCamp/blob/main/curriculum/structure/superblocks/responsive-web-design-v9.json).

## Nhóm 1 — Máy tính, Internet và công cụ

### 01. Bộ phận máy tính và quá trình mở một trang

| Thành phần | Vai trò | Ví dụ khi học web |
| --- | --- | --- |
| CPU, *central processing unit* | Thực thi chỉ thị và xử lý dữ liệu | Trình duyệt phân tích HTML và tính bố cục trang. |
| RAM, *random-access memory* | Giữ dữ liệu đang sử dụng trong lúc ứng dụng hoạt động | Nhiều tab và chương trình đang mở có thể tăng lượng RAM sử dụng. |
| SSD/HDD, ổ lưu trữ | Giữ tệp và ứng dụng qua lần tắt máy | Bản lưu `index.html` nằm trên ổ. Thay đổi chưa lưu còn trong bộ đệm của trình soạn thảo. |
| GPU, *graphics processing unit* | Xử lý đồ họa và hỗ trợ hiển thị tùy tác vụ và hệ thống | Trình duyệt có thể tận dụng tăng tốc phần cứng cho video hoặc kết hợp các lớp hiển thị. |
| Bo mạch chủ và thiết bị kết nối | Kết nối các thành phần, thiết bị nhập/xuất và giao tiếp mạng | Bàn phím gửi thao tác, màn hình hiển thị kết quả, card mạng truyền dữ liệu. |
| Hệ điều hành | Điều phối tài nguyên và cung cấp dịch vụ cho ứng dụng | Windows quản lý quyền, cửa sổ, thiết bị và tệp. |
| Ứng dụng | Chạy tác vụ cụ thể trên hệ điều hành | VS Code sửa tệp. Trình duyệt đọc và hiển thị tệp. |

Khi mở `index.html`, hệ điều hành cho trình duyệt đọc bản đã lưu. Trình duyệt chuyển mã HTML thành cây tài liệu trong bộ nhớ và hiển thị trang. Khi gặp hình, video hay stylesheet, trình duyệt giải địa chỉ và yêu cầu tài nguyên tương ứng. Vì vậy nội dung chữ có thể hiện bình thường trong khi một ảnh mạng bị lỗi.

### 02. Bàn phím, chuột và thiết bị trỏ

Chuột, bàn rê và màn hình cảm ứng giúp chọn vị trí trực tiếp. Bàn phím đi qua các điểm tương tác theo thứ tự focus, tức vị trí đang nhận thao tác. Rê chuột qua liên kết và di chuyển focus đến liên kết là hai trạng thái khác nhau.

| Việc cần làm | Windows phổ biến | macOS phổ biến |
| --- | --- | --- |
| Lưu, tìm trong trang | `Ctrl+S`, `Ctrl+F` | `⌘S`, `⌘F` |
| Chuyển cửa sổ, ứng dụng | `Alt+Tab` | `⌘Tab` |
| Chọn thanh địa chỉ, mở lại tab vừa đóng | `Ctrl+L`, `Ctrl+Shift+T` | `⌘L`, `⌘Shift+T` |
| Sao chép, cắt, dán, hoàn tác | `Ctrl+C/X/V/Z` | `⌘C/X/V/Z` trong trình soạn thảo |
| Đi đến hoặc lùi về điều khiển | `Tab`, `Shift+Tab` | `Tab`, `Shift+Tab`, tùy cài đặt điều hướng |

Trong Finder, di chuyển tệp đã sao chép thường dùng `⌥⌘V`. Trong trình duyệt, thử `Enter` với liên kết, `Enter` hoặc `Space` với nút gốc, và phím mũi tên trên thanh trượt. Đặt thiết bị trỏ trong tầm tay, giữ cổ tay ở tư thế tự nhiên và đổi tư thế khi học lâu.

### 03. Nhà cung cấp dịch vụ Internet

Mô hình thường gặp là máy → Wi‑Fi hoặc Ethernet → bộ định tuyến → đường truyền của nhà cung cấp Internet → dịch vụ đích. Wi‑Fi kết nối thiết bị với mạng gần nó. Nhà cung cấp kết nối mạng của người dùng với Internet. DNS phân giải tên miền thành địa chỉ mà hệ thống có thể kết nối.

| Loại đường truyền | Đặc điểm cần so sánh |
| --- | --- |
| Cáp quang | Thường có độ trễ thấp và băng thông cao. Tốc độ lên/xuống phụ thuộc gói và hạ tầng. |
| Cáp đồng trục, DSL | Cáp đồng trục và DSL dùng các hạ tầng khác nhau. DSL thường phụ thuộc chất lượng và chiều dài tuyến đồng. |
| Di động hoặc vô tuyến cố định | Hữu ích khi cáp khó tiếp cận. Độ ổn định phụ thuộc vùng phủ và tải mạng. |
| Vệ tinh | Có ích ở vùng xa. Độ trễ phụ thuộc hệ thống và quỹ đạo, cùng điều kiện triển khai. |

**Băng thông** nói về lượng dữ liệu có thể truyền mỗi giây. **Độ trễ** nói về thời gian phản hồi. Tải video lớn cần đủ lưu lượng. Mở nhiều tài nguyên nhỏ cũng chịu tác động của độ trễ, bộ nhớ đệm và cách trình duyệt gửi yêu cầu.

**Chẩn đoán.** Nếu trang HTML cục bộ mở được nhưng video CDN hỏng, thử mở đúng URL của video và thêm một website độc lập. Mọi website đều lỗi gợi ý kiểm tra mạng, DNS hoặc thiết bị. Chỉ một tài nguyên lỗi thì kiểm tra đường dẫn, trạng thái phản hồi và lỗi được trình duyệt ghi lại.

### 04. Đăng nhập máy an toàn

- Dùng tài khoản riêng, đặt mật khẩu hoặc cụm từ mật khẩu đủ dài và riêng cho từng dịch vụ. Trình quản lý mật khẩu giúp tạo và lưu mật khẩu.
- PIN dùng với cơ chế như Windows Hello được gắn với thiết bị đã đăng ký. Mật khẩu tài khoản có phạm vi sử dụng rộng hơn. Vân tay hoặc khuôn mặt là cách xác minh khi thiết bị và hệ điều hành hỗ trợ.
- MFA, *multi-factor authentication*, là việc dùng nhiều loại yếu tố xác minh, ví dụ mật khẩu và khóa bảo mật hoặc ứng dụng xác thực. Hai mật khẩu vẫn chỉ thuộc nhóm yếu tố kiến thức.
- Khóa màn hình khi rời máy. Trên Windows có thể dùng `Win+L`. Dùng tài khoản thông thường cho việc học và chỉ cấp quyền quản trị khi tác vụ cần.
- Khi đăng nhập trình duyệt hoặc GitHub trên máy dùng chung, kiểm tra tài khoản và tên miền. Thoát phiên khi xong và lưu mã khôi phục ở nơi riêng.

### 05. Công cụ và thứ tự sử dụng

| Công cụ | Câu hỏi nó trả lời |
| --- | --- |
| File Explorer hoặc Finder | Tệp đang ở đâu, tên thật và phần mở rộng là gì? |
| VS Code hoặc trình soạn thảo mã | Đĩa đang chứa dòng mã nào, tệp đã lưu chưa? |
| Trình duyệt | Người dùng thấy gì và có dùng được điều khiển không? |
| DevTools | DOM đang có gì, yêu cầu tài nguyên nào thất bại, CSS nào được áp dụng? |
| Terminal và shell | Mình đang ở thư mục nào và lệnh trả về gì? Terminal là giao diện, PowerShell hoặc Bash xử lý lệnh. |
| Git và GitHub | Git ghi lịch sử phiên bản. GitHub lưu trữ kho từ xa và hỗ trợ cộng tác. Có thể tạo commit cục bộ trước khi push. |
| Trình kiểm tra HTML | Mã nguồn có tuân thủ cấu trúc HTML ở các điểm công cụ kiểm tra được không? |

Khi sửa `README.md`, dùng `git status --short` xem trạng thái, `git diff -- README.md` đọc thay đổi chưa đưa vào vùng chuẩn bị và `git diff --cached -- README.md` đọc bản sắp được commit. Bản lưu trên đĩa, bản trong commit và bản trên GitHub có thể khác nhau.

## Nhóm 2 — Làm việc với hệ thống tệp

### 06–07. Đọc vị trí, phần mở rộng và đặt tên

Explorer và Finder hiển thị hình thức trực quan của cây thư mục. Xem **đường dẫn đầy đủ** cùng **phần mở rộng** khi hai bản có tên giống nhau. Bật hiển thị phần mở rộng trong trình quản lý tệp để nhận ra `index.html.txt`. Trình soạn thảo và trình duyệt có thể đang mở hai bản từ hai thư mục khác nhau.

Trong tài nguyên web, dùng tên ngắn, chữ thường, dấu gạch nối và phần mở rộng đúng, ví dụ `transect-map.webp`. Quy ước này giúp viết URL dễ hơn. Máy Windows có thể chấp nhận sự khác nhau về hoa/thường ở thư mục thông thường, trong khi máy chủ hoặc hệ thống tệp khác có thể trả lỗi. Đổi tên tệp kéo theo việc rà mọi `href`, `src` và đường dẫn trong CSS.

### 08. Tổ chức thư mục và giải đường dẫn

Một cây tệp mẫu cho bài luyện trước CSS:

```text
field-notes/
├── index.html
├── pages/
│   └── stations.html
├── assets/
│   ├── station-map.webp
│   └── captions-en.vtt
└── styles/
    └── site.css
```

| Nơi viết tham chiếu | Giá trị | Tài nguyên đích |
| --- | --- | --- |
| `index.html` | `assets/station-map.webp` | Hình trong thư mục con `assets`. |
| `pages/stations.html` | `../assets/station-map.webp` | Lên một cấp rồi vào `assets`. |
| `index.html` | `styles/site.css` | Stylesheet dùng cho bài luyện. |
| `styles/site.css` | `url("../assets/station-map.webp")` | Đường dẫn tương đối của stylesheet ngoài tính từ chính tệp CSS. |
| `index.html` | `pages/stations.html#station-a` | Tải tài liệu đích rồi định vị một phần tử có `id="station-a"`. |
| Trang trên host có dự án ở đường dẫn con | `/assets/station-map.webp` | Tính từ gốc của origin, có thể bỏ qua tiền tố tên repo. |

Địa chỉ `C:\Users\...\station-map.webp` chỉ có ý nghĩa trong môi trường máy tương ứng. Trên web, dùng dấu `/` cho đường dẫn URL. Với tài liệu HTML thông thường, tài nguyên tương đối dựa vào URL hiện tại, trừ khi tài liệu đặt một URL cơ sở khác bằng `<base href>`.

Mở `file://` thuận tiện cho trang tĩnh đơn giản. Máy chủ phát triển tại `http://localhost` giúp kiểm tra yêu cầu theo HTTP và tránh một số khác biệt về chính sách origin đối với tệp cục bộ. Máy chủ cục bộ và GitHub Pages có thể có thư mục gốc khác nhau.

### 09–10. Tạo, di chuyển, khôi phục và tìm đúng bản

1. Tạo thư mục thử riêng bằng Explorer hoặc Finder. Tạo `index.html` bằng trình soạn thảo văn bản thuần.
2. Sao chép ảnh thử vào `assets/` rồi đọc tên đầy đủ. Đổi tên bản sao, sửa một tham chiếu, lưu và tải lại.
3. Khi luyện xóa, dùng bản sao và kiểm tra Recycle Bin hoặc Trash theo cấu hình. Ổ rời, ổ mạng, thao tác xóa vĩnh viễn và công cụ dòng lệnh có thể xử lý khác.
4. Tìm `station-map` hoặc `*.html` trong thư mục dự án. So sánh đường dẫn và ngày sửa của từng kết quả. Công cụ tìm kiếm của hệ điều hành có thể phụ thuộc phạm vi tìm và lập chỉ mục.
5. Trong PowerShell mở tại dự án, dùng `Get-Location` để đọc thư mục hiện hành, `Get-ChildItem -File -Filter index.html -Recurse` để liệt kê các bản `index.html`. Đối chiếu với URL trên trình duyệt.

**Tình huống thường gặp.** Giải nén gói làm việc tạo thêm một tầng thư mục có tên gói. VS Code mở repo thật, còn trình duyệt mở bản trong `Downloads`. Khi Preview đứng yên sau lúc lưu, đối chiếu đường dẫn trước khi thử xóa bộ nhớ đệm.

### 11. Định dạng thường gặp và phản hồi thật

| Phần mở rộng | Vai trò | Ví dụ kiểu nội dung HTTP |
| --- | --- | --- |
| `.html`, `.css`, `.js` | Nội dung, định kiểu, chương trình phía trình duyệt | `text/html`, `text/css`, `text/javascript` |
| `.json`, `.md` | Dữ liệu có cấu trúc và tài liệu văn bản | `application/json`, `text/markdown` |
| `.jpg`, `.png`, `.webp`, `.svg` | Hình raster hoặc vector | `image/jpeg`, `image/png`, `image/webp`, `image/svg+xml` |
| `.mp3`, `.mp4`, `.vtt` | Âm thanh, vùng chứa media có thể chứa video, văn bản theo thời gian | `audio/mpeg`, `video/mp4` cho tệp video, `text/vtt` |
| `.woff2`, `.zip` | Phông web, gói nén | `font/woff2`, `application/zip` |

Đuôi tệp giúp đặt quy ước cho tên. Định dạng nằm trong dữ liệu tệp. Máy chủ khai báo kiểu nội dung trong phản hồi HTTP. Đổi tên `logo.png` thành `logo.svg` giữ nguyên dữ liệu; muốn đổi định dạng cần xuất hoặc vẽ lại. Gợi ý `type` trên `<source>` hỗ trợ chọn ứng viên, còn phát được hay không phụ thuộc tài nguyên và codec trình duyệt hỗ trợ.

## Nhóm 3 — Duyệt web hiệu quả

### 12. Trình duyệt, cài đặt và so sánh

Chrome, Edge, Firefox và Safari là ví dụ về trình duyệt. Cài từ trang nhà phát triển hoặc kho ứng dụng của hệ điều hành, kiểm tra đúng nhà phát hành và cập nhật. Một trình duyệt có thể cung cấp nhiều hồ sơ người dùng; mỗi hồ sơ có cấu hình, tiện ích và dữ liệu duyệt riêng. Khi so sánh, mở cùng URL và ghi lại trình duyệt, kích thước cửa sổ cùng tiện ích đang bật.

Dùng thanh địa chỉ, Bookmarks để lưu tài liệu và Downloads để xem vị trí tệp tải về. Cửa sổ riêng tư hữu ích khi muốn thử với một phiên tách biệt; website và mạng vẫn có thể quan sát các kết nối. Extension có thể thêm chức năng và thay đổi trang. Nếu bài kiểm tra hiển thị bất thường, so sánh với một hồ sơ sạch.

### 13. Trình duyệt, website, công cụ tìm kiếm và URL

- **Trình duyệt** là ứng dụng đọc, tải và hiển thị nội dung web.
- **Website** là tập hợp trang hoặc tài nguyên có liên hệ. Một **webpage** là một trang cụ thể.
- **Công cụ tìm kiếm** là dịch vụ lập chỉ mục và xếp hạng kết quả. Thanh địa chỉ có thể gửi từ khóa đến dịch vụ mặc định hoặc mở trực tiếp một URL.
- Với `https://example.com/field-notes/index.html?station=A#tides`, `https` là scheme, `example.com` là host, `/field-notes/index.html` là đường dẫn, `station=A` là query, `tides` là fragment. Fragment thường được trình duyệt xử lý và không nằm trong yêu cầu HTTP gửi máy chủ.
- HTTPS giúp bảo vệ kết nối và xác thực máy chủ theo chứng chỉ. Cần đọc đúng tên miền trước khi nhập thông tin đăng nhập.

### 14. Tra cứu, kiểm tra nguồn và tái hiện

1. Bắt đầu bằng tên công nghệ, lỗi và ngữ cảnh. Ví dụ, tìm `HTML track WebVTT crossorigin Network` thay vì chỉ tìm `video not working`.
2. Dùng dấu ngoặc kép cho lỗi ngắn cần tìm nguyên văn. Dùng `site:` khi công cụ hỗ trợ và biết nguồn cần tra, ví dụ `site:developer.mozilla.org HTML link stylesheet`.
3. Ưu tiên tiêu chuẩn, hướng dẫn chính thức và tài liệu có ví dụ kiểm chứng. Xem ngày, phiên bản và điều kiện áp dụng. Kiểm tra tên miền trước khi tải hoặc chạy lệnh.
4. Tái hiện trên một tệp thử. Ghi đầu vào, hiện tượng quan sát được, một biến đã sửa và kết quả. Tách lời giải mà bạn suy đoán khỏi dữ liệu DevTools trả về.

## Bài thực hành trên máy Windows

| Tình huống | Thao tác | Kết quả cần quan sát |
| --- | --- | --- |
| Tệp HTML chưa được lưu | Mở trang, đổi tiêu đề, tải lại trước và sau `Ctrl+S`. | Sau khi lưu đúng bản, trình duyệt tải nội dung mới. |
| Đường dẫn ảnh sai | Đổi tên ảnh trong cây mẫu. Mở DevTools → Network rồi tải lại. Sửa `src` và kiểm tra lần nữa. | Địa chỉ yêu cầu cũ giải thích lỗi. Sau khi sửa, ảnh hiện và yêu cầu mới đúng vị trí. Với `file://`, lỗi có thể là không tìm thấy tệp thay cho mã HTTP. |
| CSS không tải | Tạo `styles/site.css` có `h1 { color: navy; }` và liên kết trong `head`. Tạm đổi `href` thành tên sai rồi phục hồi. | Nếu Network báo lỗi, kiểm tra đường dẫn. Nếu tệp đã tải mà màu chưa đổi, xem quy tắc trong Elements → Styles. |
| Phụ đề không xuất hiện | Mở Multimedia Player, bật track English, xem cả Console và Network. | Kiểm tra riêng video và yêu cầu VTT. Với tài nguyên HTTP, xem status, kiểu nội dung và thông báo về chính sách truy cập. |
| Trang phụ thuộc chuột | Mở một lab có liên kết, nút hoặc form. Thử `Tab`, `Shift+Tab`, `Enter`, `Space`. | Focus nhìn thấy được, thứ tự đi theo nội dung, điều khiển gốc phản hồi phù hợp. |

Mở DevTools trước khi tải lại. Khi xem một yêu cầu HTTP, đọc **Request URL**, **Status**, **Content-Type** và **Response**. Phản hồi `200` đôi khi là trang HTML dự phòng trong khi URL đáng lẽ phục vụ CSS. Trường hợp đó khác với selector sai trên một stylesheet đã tải đúng. [Tài liệu Network của Chrome DevTools](https://developer.chrome.com/docs/devtools/network/overview/)

## Thuật ngữ và cách đọc

IPA theo Anh–Anh. Cột cuối là cách đọc gần đúng bằng tiếng Việt.

| Thuật ngữ | IPA | Nghĩa và cách đọc gần đúng |
| --- | --- | --- |
| Computer basics | /kəmˈpjuː.tə ˈbeɪ.sɪks/ | Nền tảng máy tính, cờm-piu-tờ bây-sịks |
| Hardware / software | /ˈhɑːd.weə/ · /ˈsɒft.weə/ | Phần cứng / phần mềm, hađ-que / sóft-que |
| Operating system | /ˈɒp.ər.eɪ.tɪŋ ˈsɪs.təm/ | Hệ điều hành, óp-ờ-rây-ting sít-tầm |
| CPU / GPU / RAM | /ˌsiː.piːˈjuː/ · /ˌdʒiː.piːˈjuː/ · /ræm/ | Bộ xử lý, bộ xử lý đồ họa, bộ nhớ làm việc. Đọc xi-pi-yu, gi-pi-yu, ram |
| Storage | /ˈstɔː.rɪdʒ/ | Lưu trữ, sto-rịch |
| Keyboard / mouse | /ˈkiː.bɔːd/ · /maʊs/ | Bàn phím / chuột, ki-bođ / mao-s |
| Internet service provider | /ˈɪn.tə.net ˈsɜː.vɪs prəˈvaɪ.də/ | Nhà cung cấp Internet, in-tờ-nét sơ-vịt-x prờ-vai-đờ |
| Bandwidth / latency | /ˈbænd.wɪdθ/ · /ˈleɪ.tən.si/ | Băng thông / độ trễ, benđ-uýtth / lây-tần-xi |
| Directory | /dəˈrek.tər.i/ | Thư mục, đờ-réc-tờ-ri |
| File extension | /faɪl ɪkˈsten.ʃən/ | Phần mở rộng, phai-l ích-sten-shần |
| Relative path | /ˈrel.ə.tɪv pɑːθ/ | Đường dẫn tương đối, re-lờ-tịv pa-th |
| Browser / website | /ˈbraʊ.zə/ · /ˈweb.saɪt/ | Trình duyệt / trang web, brao-zờ / uép-sait |
| Search engine | /sɜːtʃ ˈen.dʒɪn/ | Công cụ tìm kiếm, sơ-ch en-jin |
| Cache | /kæʃ/ | Bộ nhớ đệm, kesh |
| Request / response | /rɪˈkwest/ · /rɪˈspɒns/ | Yêu cầu / phản hồi, ri-quést / ri-spóns |
| Developer tools | /dɪˈvel.ə.pə tuːlz/ | Công cụ cho lập trình viên, đi-ve-lờ-pờ tulz |
| Stylesheet | /ˈstaɪl.ʃiːt/ | Tệp định kiểu, stai-l shiit |

## Tự luyện và lời giải

1. Gõ thêm chữ trong VS Code rồi tải lại trang. Vì sao nội dung cũ vẫn hiện?
2. Vì sao mở nhiều tab có thể làm máy chậm dù ổ đĩa còn trống?
3. Bạn dùng phím nào để đi lùi đến điều khiển trước đó? Nút và liên kết gốc khác nhau thế nào khi kích hoạt?
4. Có sóng Wi‑Fi mạnh nhưng mọi website báo lỗi. Hai lớp tiếp theo cần kiểm tra là gì?
5. PIN thiết bị và MFA giải quyết hai việc gì?
6. Nêu ba công cụ giúp chứng minh tệp đúng vị trí, HTML đúng cấu trúc và CSS thực sự tải.
7. Vì sao `index.html.txt` dễ bị tưởng là HTML?
8. Từ `pages/stations.html`, viết đường dẫn đến `assets/captions-en.vtt`.
9. Vì sao `/assets/photo.webp` có thể chạy trên localhost nhưng lỗi khi site nằm ở `/field-notes/` trên máy chủ?
10. Di chuyển `assets/photo.webp` sang `images/photo.webp`. Cần rà phần nào ngoài tên tệp?
11. Tìm được hai bản `index.html`. Làm sao biết trình duyệt đang hiển thị bản nào?
12. Vì sao đổi `.png` sang `.svg` trong tên không tạo ra ảnh vector?
13. Tách trình duyệt, website và công cụ tìm kiếm trong một lần tìm tài liệu bằng Firefox.
14. Phần nào của `https://example.com/docs?topic=css#selectors` dùng để định vị nội dung sau khi tải tài liệu?
15. Yêu cầu CSS trả `200` nhưng Response có `<!doctype html>`. Nên sửa gì trước?
16. Viết một truy vấn tìm tài liệu chính thức cho lỗi track VTT. Bước nào giúp kiểm chứng lời giải?

<details>
<summary>Mở lời giải và cách kiểm tra</summary>

| Câu | Lời giải |
| --- | --- |
| 1 | Lưu đúng bản đang được trình duyệt mở. Đối chiếu đường dẫn nếu tải lại vẫn cũ. |
| 2 | Tab và ứng dụng đang chạy chiếm RAM. Thiếu bộ nhớ có thể làm hệ điều hành phải dùng thêm lưu trữ để trao đổi dữ liệu. |
| 3 | `Shift+Tab` đi lùi. Thử `Enter` trên liên kết và `Enter` hoặc `Space` trên nút gốc. |
| 4 | Kiểm tra đường truyền từ bộ định tuyến tới nhà cung cấp và khả năng phân giải tên miền. Thử thêm thiết bị hoặc website để khoanh vùng. |
| 5 | PIN xác minh trên thiết bị đã gắn cơ chế đăng nhập. MFA dùng các loại yếu tố khác nhau để xác minh danh tính. |
| 6 | Explorer cho vị trí, trình kiểm tra HTML cho cấu trúc nguồn, Network cho yêu cầu stylesheet. |
| 7 | Explorer có thể ẩn đuôi `.txt`. Bật hiển thị phần mở rộng để thấy tên đầy đủ. |
| 8 | `../assets/captions-en.vtt`. Lên khỏi `pages` một cấp rồi vào `assets`. |
| 9 | Dấu `/` bắt đầu tại gốc origin. URL triển khai cần kể đến tiền tố dự án hoặc dùng đường dẫn tương đối phù hợp. |
| 10 | Tìm tên cũ trong HTML, CSS, Markdown và những nơi khác tham chiếu tới ảnh. Sau đó mở trang và quan sát yêu cầu mới. |
| 11 | So sánh thanh địa chỉ trình duyệt hoặc Request URL với đường dẫn tuyệt đối trong Explorer. |
| 12 | Hậu tố là tên. Dữ liệu PNG vẫn ở định dạng raster. |
| 13 | Firefox là trình duyệt. Dịch vụ hiển thị kết quả là công cụ tìm kiếm. Trang tài liệu được mở thuộc website đích. |
| 14 | `#selectors` là fragment. Với HTML thông thường, nó có thể trỏ đến `id="selectors"`. |
| 15 | Kiểm tra địa chỉ yêu cầu và cấu hình máy chủ trước. Phản hồi HTML có thể là trang dự phòng của tuyến sai. |
| 16 | Thử `site:developer.mozilla.org HTML track WebVTT crossorigin`. Đối chiếu điều kiện áp dụng và xem yêu cầu VTT thực tế trong Network. |

</details>

## Tự kiểm trước CSS

- [ ] Giải thích được vì sao mở một trang cục bộ có thể thành công trong khi tài nguyên Internet của trang bị lỗi.
- [ ] Xác nhận được đang sửa đúng tệp, đã lưu và dùng tên tệp đúng cả chữ hoa/thường.
- [ ] Viết được đường dẫn tương đối từ thư mục hiện hành, từ trang con và từ stylesheet.
- [ ] Phân biệt lỗi tải tài nguyên, lỗi cú pháp HTML và lỗi quy tắc CSS.
- [ ] Điều hướng ít nhất một form hoặc media player bằng bàn phím.
- [ ] Hoàn thành bài Review và Quiz ở mục Computers trên freeCodeCamp.

## Tài liệu đọc tiếp

- [freeCodeCamp — Computer Basics](https://www.freecodecamp.org/learn/computer-basics).
- [MDN — Dealing with files](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Dealing_with_files).
- [MDN — What is a URL?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL).
- [MDN — Same-origin policy](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy).
- [Chrome DevTools — Network](https://developer.chrome.com/docs/devtools/network/overview/).
- [Git — Recording changes to the repository](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository).
- [Đi đến sách ôn HTML → Computers → CSS](../../RWD_REVIEW.md).
