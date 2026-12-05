# Lab 08 — Book Catalog Table: Technical Review

## 1. Learning objective

Translate seven user stories into a coherent semantic data table. Strengthen the distinction between records, fields, header cells, logical columns and summary data. This lab extends Workshop 12 from a guided three-column table to an independently authored four-column catalogue.

## 2. Vocabulary and British English pronunciation

| Term | IPA (British English) | Approximate Vietnamese reading | Vietnamese meaning |
| --- | --- | --- | --- |
| Book catalog | /bʊk ˈkætəlɒɡ/ | buk két-tờ-log | Danh mục sách |
| Table | /ˈteɪbəl/ | tây-bồ | Bảng |
| Title | /ˈtaɪtəl/ | tai-tồ | Tên sách |
| Author | /ˈɔːθə/ | o-thờ | Tác giả |
| Editor | /ˈedɪtə/ | e-đi-tờ | Chủ biên |
| Genre | /ˈʒɒnrə/ | zhon-rờ | Thể loại |
| Publication year | /ˌpʌblɪˈkeɪʃən jɪə/ | pấp-li-kây-shần yia | Năm xuất bản |
| Edition | /ɪˈdɪʃən/ | i-đi-shần | Ấn bản |
| Row | /rəʊ/ | rôu | Hàng |
| Column | /ˈkɒləm/ | ko-lầm | Cột |
| Cell | /sel/ | sel | Ô |
| Header | /ˈhedə/ | he-đờ | Tiêu đề |
| Footer | /ˈfʊtə/ | fu-tờ | Phần cuối |
| Span | /spæn/ | spen | Trải rộng |
| Total | /ˈtəʊtəl/ | tôu-tồ | Tổng |
| Record | /ˈrekɔːd/ | ré-kođ | Bản ghi |
| Field | /fiːld/ | fiild | Trường dữ liệu |
| At least | /ət liːst/ | ợt liist | Ít nhất |
| Exactly | /ɪɡˈzæktli/ | ig-zéc-li | Chính xác |

The pronunciation approximations are learning aids; use IPA for precise sounds.

## 3. Data structure and row groups

`table` represents the dataset. `thead` contains one `tr` with four `th` elements. Each `tr` in `tbody` represents one book and has four direct `td` children in the identical field order. `tfoot` groups the summary. A native header cell supplies table-header semantics; visual boldness alone does not provide these semantics.

There are seven rows, four header cells and twenty-one data cells. All rows cover four logical columns. The author field can contain multiple names; the edited volume identifies contributors as editors. Publication years refer to selected editions rather than a single universal first-publication date.

## 4. Column span and static count

```html
<tfoot>
  <tr>
    <td colspan="4">Total Books: 5</td>
  </tr>
</tfoot>
```

The attribute belongs to the cell. The footer has one actual cell occupying four logical column positions. If a sixth record is added, update the footer text to 6; `colspan` remains 4. HTML supplies static content and does not compute totals automatically.

## 5. Acceptance matrix

| Checks | Condition | Revised HTML |
| --- | --- | --- |
| 1 | One table | Present |
| 2–3 | One thead with one row | Present |
| 4–5 | Four th cells in exact required order | Present |
| 6–7 | One tbody with at least five rows | Exactly five |
| 8–9 | Four direct non-empty td cells per body row | 20 cells |
| 10–11 | One tfoot with one row | Present |
| 12 | Footer td spans four columns | colspan=4 |
| 13 | Footer text equals actual book count | Total Books: 5 |

The learner's original screenshot demonstrates 13/13 acceptance. A local parser check of the revised edition reflects the stated checks; it is not a new official test run.

## 6. Common mistakes and inspection

- Putting `th` directly in `thead` omits the required row.
- Using different field orders or extra cells breaks the consistent record schema.
- Missing a closing tag may trigger parser recovery and create a DOM that differs from the intended source.
- Putting `colspan` on `tr` fails to express a merged cell.
- Writing `Total Books: [5]` or leaving the count stale fails the required text/count relationship.
- A passing count test does not establish valid bibliographic details or suitable narrow-screen layout.

Inspect the Elements panel for the three row groups and their direct children. Compare the footer text with the number of body rows. A visible `caption` and explicit `scope="col"` may improve identification and header association in a future revision; neither was required here or silently added. Verify keyboard use, accessibility and narrow-screen overflow separately. CSS borders, spacing and scroll handling are later topics.

## 7. Engineering transfer

Apply the same pattern to a coastal monitoring station catalogue. A record could contain station name, variable, unit and observation period. Keep units explicit, preserve missing values as missing and use a summary that reflects actual records. A static count needs maintenance; a dynamic application would derive the count from data and update it when records change.

## 8. Self-assessment questions (unanswered)

1. What is the objective of a data table?
2. How does a record differ from a field?
3. What is the purpose of each of the three row groups?
4. Why does the header contain one tr?
5. What is the required order of the four columns?
6. How are th and td semantically different?
7. How many body rows are required at minimum?
8. Why must each body row have four cells?
9. How many td elements occur in the body?
10. How many tr elements occur in the full table?
11. How many actual cells occur in the footer?
12. How many logical columns does the footer occupy?
13. Where does colspan belong?
14. How would rowspan differ?
15. What should change when a sixth book is added?
16. Why does HTML not automatically recalculate the total?
17. How would a missing closing tr tag affect the parsed DOM?
18. What is the difference between a book's first publication year and its selected edition year?
19. Why are editors labelled explicitly?
20. How could caption name the table visibly?
21. What is the purpose of scope=col?
22. Why can a valid table overflow a mobile viewport?
23. How could you verify direct child relationships with Developer Tools?
24. What does the original 13/13 screenshot prove?
25. Which checks have not yet been conducted on the revised version?
26. How would you diagnose a footer count mismatch?
27. Design a coastal monitoring station catalogue with four fields.
28. How would a future dynamic application maintain a correct count?

Use the HTML source and browser tools to justify your answers. No answer key is supplied.
