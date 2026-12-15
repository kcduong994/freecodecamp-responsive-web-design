# Workshop 14 Review — Debug a Coding Journey Blog Page

## Headings and landmarks

The page has one `h1`, five `h2` headings and four `h3` headings. A heading communicates its level to assistive technology. Visual size can be adjusted independently with CSS. The three article titles sit at the same level. Subsections such as Early Challenges belong one level deeper, at `h3`.

The native `nav`, `main` and page-level `footer` expose navigation, main and content-info landmarks. Each `article` groups a self-contained blog entry. A screen-reader user may use landmarks to move between page regions and headings to inspect the outline within those regions.

## Fragment links and mailto

```html
<a href="#post2">Accessibility</a>
<h2 id="post2">Accessibility Matters</h2>
```

The hash identifies an in-page destination with the matching ID. An ID should be unique in the document. The anchor retains native keyboard behavior. Changing the heading level preserves the link as long as the target ID remains the same.

The contact link uses the `mailto:` scheme to request a draft addressed to the specified recipient. The browser hands the request to its configured mail handler when available. The user controls whether the message is sent.

## Debugging checklist

| Symptom | What to inspect |
| --- | --- |
| Several headings act like page titles | Check which content uses `h1` and whether articles use `h2`. |
| Heading list jumps levels within a post | Check that the post's subsections use `h3`. |
| Navigation link jumps to the wrong place or nowhere | Match each fragment to one unique ID. |
| Landmark list omits a region | Check native tags and their placement in the document. |
| Footer repeats the address | Inspect surrounding paragraph text and keep one link label. |
| Contact link does not open a draft | Check the `mailto:` target and browser mail handler. |

## Từ vựng và phát âm Anh–Anh

| Tiếng Anh | IPA | Nghĩa |
| --- | --- | --- |
| Debug | /ˌdiːˈbʌɡ/ | Gỡ lỗi |
| Coding journey | /ˈkəʊ.dɪŋ ˈdʒɜː.ni/ | Hành trình học lập trình |
| Heading | /ˈhed.ɪŋ/ | Tiêu đề |
| Hierarchy | /ˈhaɪə.rɑː.ki/ | Thứ bậc |
| Landmark | /ˈlænd.mɑːk/ | Mốc điều hướng |
| Navigation | /ˌnæv.ɪˈɡeɪ.ʃən/ | Điều hướng |
| Article | /ˈɑː.tɪ.kəl/ | Bài viết độc lập |
| Footer | /ˈfʊt.ə/ | Chân trang |
| Fragment | /ˈfræɡ.mənt/ | Phần định danh đích trong URL |
| Anchor | /ˈæŋ.kə/ | Phần tử liên kết |
| Accessibility | /əkˌses.əˈbɪl.ə.ti/ | Khả năng tiếp cận |
| Screen reader | /ˈskriːn ˌriː.də/ | Trình đọc màn hình |
| Breakthrough | /ˈbreɪk.θruː/ | Bước đột phá |
| Mailto | /ˈmeɪl tuː/ | Lược đồ URI dùng để mở bản nháp thư |

Đọc `mailto` như “mail to”. Trong *accessibility*, trọng âm chính rơi vào âm /bɪl/. Trong *navigation*, nhấn vào /ɡeɪ/.

## Self-assessment

1. What does the only `h1` identify?
2. How is `title` different from the page heading?
3. What heading level do the posts use?
4. What heading level do post subsections use?
5. How many posts are in the blog?
6. What is the role of `nav`?
7. What is the role of `main`?
8. What makes a blog entry suitable for `article`?
9. What content belongs in this page's `footer`?
10. Which region in the outline contains the contact address?
11. How does heading level communicate structure?
12. Why can semantic structure and font size be set independently?
13. How might a screen-reader user navigate by headings?
14. How might a screen-reader user navigate by landmarks?
15. Which element provides the target for `#post2`?
16. What would break if you renamed `post2` without changing the link?
17. What happens if two elements use the same ID?
18. What keyboard action can activate a focused link?
19. Why are three links grouped in a list?
20. What is the visible text of the email link?
21. What is the destination of the email link?
22. What determines whether activating it opens a draft?
23. Why did the submitted footer show the email address twice?
24. How would you check the heading order in developer tools?
25. How would you test each fragment link without a mouse?
26. Add a hypothetical fourth post and describe the related nav change.
27. Apply the same structure to an engineering notebook with three field reports.
28. Which checks require observing the page in a browser beyond source inspection?
