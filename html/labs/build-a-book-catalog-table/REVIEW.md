# Lab 08 — Conceptual Review / Ôn tập chuyên sâu

**Activity:** Build a Book Catalog Table.
**Evidence:** The final screenshot shows 100% completion (13/13 checks). The learner supplied the full HTML. The archived edition preserves the table structure and replaces the twenty placeholder values with five meaningful book records. The revised markup was structurally checked against the supplied conditions. No independent official checker retest or browser accessibility audit is claimed.

## 1. Tabular data and semantic structure

A table organizes related information into records and fields. In this exercise, each record represents a book and its four fields describe the title, author, genre and publication year. The four column headings establish a consistent data schema.

```html
<table>
  <thead>...</thead>
  <tbody>...</tbody>
  <tfoot>...</tfoot>
</table>
```

The ellipses represent omitted rows. Each row group has its own role within the data table. The existing document also uses `lang="en"`, UTF-8 character encoding, viewport metadata and a document `title`. The browser tab uses the title Book Catalog. A visible table `caption` could be added in a later exercise.

## 2. Row groups and cells

| Construct | Role in this exercise |
| --- | --- |
| `table` | Contains the complete book catalogue |
| `thead` | Groups one column-heading row |
| `tbody` | Groups five book records |
| `tfoot` | Groups the single total row |
| `tr` | Defines a row |
| `th` | Defines a header cell for one field |
| `td` | Defines a data cell |
| `colspan` | Specifies how many logical columns a cell spans |

The expected nesting is `table > thead > tr > th`, `table > tbody > tr > td`, and `table > tfoot > tr > td`. A row group contains rows. Each row contains its cells. The document `head` provides metadata and the table `thead` groups heading rows. Likewise, `tfoot` belongs to a table while the document `footer` provides concluding page or section content.

Browsers may create an implicit `tbody` when parsing rows directly under a table. Inspect the source as well as the parsed DOM to understand this behavior.

## 3. Header cells versus data cells

```html
<thead>
  <tr>
    <th>Title</th>
    <th>Author</th>
    <th>Genre</th>
    <th>Publication Year</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>Clean Code</td>
    <td>Robert C. Martin</td>
    <td>Software Engineering</td>
    <td>2008</td>
  </tr>
  <!-- Four additional book records follow. -->
</tbody>
```

The four `th` elements define column headings. Their exact text and order are required by the lab. The four `td` children of every body row follow the same field order. A bold-looking data cell would lack native header semantics. An explicit `scope="col"` can clarify header associations in a future revision. Complex tables may need more advanced associations.

A year such as 2008 is displayed as text within an HTML cell. HTML does not enforce a numerical data type on that cell. The table also does not verify bibliographic facts. The selected edition year and first publication year can differ.

## 4. Column spanning and the logical grid

```html
<tfoot>
  <tr>
    <td colspan="4">Total Books: 5</td>
  </tr>
</tfoot>
```

The `colspan` attribute belongs to a cell. Here its value of 4 lets the single footer cell occupy all four column positions. Without the attribute, that cell would occupy only one column position by default. The attribute changes the occupied grid positions without changing the number of DOM cells. `rowspan` describes vertical spanning and is an extension beyond this exercise.

| Row group | Actual rows | Actual cells | Logical columns per row |
| --- | ---: | ---: | ---: |
| `thead` | 1 | 4 | 4 |
| `tbody` | 5 | 20 | 4 |
| `tfoot` | 1 | 1 | 4 |
| Total | 7 | 25 | 4 |

Workshop 12 used two footer cells covering three columns. Lab 08 uses one footer cell covering four columns. Both tables illustrate the distinction between DOM cells and logical column positions.

## 5. Static count and acceptance criteria

The count of books equals the number of rows inside `tbody`. The header and footer rows are excluded. The visible label reads `Total Books: 5`. If another book is added, update the text to `Total Books: 6`. HTML displays the value supplied in the source. Automatic updates would require additional application logic.

| Checks | Requirement | Archived HTML |
| --- | --- | --- |
| 1 | One table element | 1 |
| 2–3 | One thead containing one tr | 1 group, 1 row |
| 4–5 | Four header cells with exact text and order | Title, Author, Genre, Publication Year |
| 6–7 | One tbody with at least five rows | 1 group, 5 rows |
| 8–9 | Exactly four nonempty data cells per body row | 20 data cells |
| 10–11 | One tfoot containing exactly one tr | 1 group, 1 row |
| 12 | Footer cell has colspan=4 | 4 |
| 13 | Footer text matches the book count | Total Books: 5 |

All thirteen checks passed on the learner's original submission. The archived HTML satisfies the corresponding structural conditions checked separately.

## 6. Read-only browser inspection

Open the HTML and use Developer Tools → Elements to inspect the row groups. The following optional Console expressions read the DOM without altering the archived HTML:

```js
const table = document.querySelector('table');
const headers = Array.from(table.tHead.rows[0].cells,
  cell => cell.textContent.trim());
const rows = Array.from(table.tBodies[0].rows);
const footer = table.tFoot.rows[0].cells[0];

console.log(headers);
console.log(rows.length, rows.map(row => row.cells.length));
console.log(table.rows.length, table.tFoot.rows[0].cells.length);
console.log(footer.colSpan, footer.textContent.trim());
console.log(footer.textContent.trim() === 'Total Books: ' + rows.length);
```

Expected outputs:

- Headers: `["Title", "Author", "Genre", "Publication Year"]`.
- Five body rows, each containing four cells.
- Seven total rows and one actual footer cell.
- Footer span 4 and text `Total Books: 5`.
- Count comparison: `true`.

These are read-only inspection instructions. They do not introduce JavaScript into the exercise source or claim that the Console was executed on the learner's machine.

## 7. Typical errors and debugging

| Symptom | Likely cause | Inspection / correction |
| --- | --- | --- |
| Header check fails | Missing, extra or reordered th | Compare exact labels and order |
| Header appears in the wrong row group | Thead or tr placed incorrectly | Inspect direct parent–child relationships |
| Book data appears under the wrong column | Missing td or incorrect field order | Inspect all four cells in each row |
| Body row-count check fails | Too few records | Count only tbody rows |
| Footer occupies one column | Missing or incorrect colspan | Inspect the footer td attribute |
| Total-count check fails | Stale count or incorrect label | Compare literal footer text with tbody row count |
| Unexpected rows appear | Incorrect closing tags or parser repair | Compare the source with the parsed DOM |
| Table has no visible borders | Default browser styling | Inspect semantics, then style with CSS in later work |
| Table is difficult to read on a phone | Wide content or unconstrained cells | Inspect narrow widths and plan responsive treatment |

The learner's original structure was correct. Placeholder strings were a content-quality issue addressed in the archive.

## 8. Engineering connection / Ứng dụng kỹ thuật

The same table structure can represent a catalogue of coastal monitoring stations, with one record per station and columns for station name, variable, measurement unit and observation period. The footer can report the number of listed stations. Keep units and observation periods consistent, identify missing values explicitly, and distinguish the number of stations from the number of observations. Future data-driven interfaces can generate rows and compute totals from the underlying records.

## 9. English vocabulary / Từ vựng chuyên ngành

British English IPA. Vietnamese-style readings are approximate. Capital letters indicate stress.

| Term | IPA (UK) | Cách đọc gợi ý | Nghĩa |
| --- | --- | --- | --- |
| Book catalog | /bʊk ˈkæt.əl.ɒɡ/ | buk KAT-ờ-log | Danh mục sách |
| Title | /ˈtaɪ.təl/ | TAI-tồ | Tên sách |
| Author | /ˈɔː.θə/ | O-thờ | Tác giả |
| Editor | /ˈed.ɪ.tə/ | E-đi-tờ | Chủ biên |
| Genre | /ˈʒɒn.rə/ | ZHON-rờ | Thể loại |
| Publication year | /ˌpʌb.lɪˈkeɪ.ʃən jɪə/ | pấp-li-KÂY-shần yia | Năm xuất bản |
| Edition | /ɪˈdɪʃ.ən/ | i-ĐI-shần | Ấn bản |
| Table | /ˈteɪ.bəl/ | TÂY-bồ | Bảng |
| Tabular data | /ˈtæb.jə.lə ˈdeɪ.tə/ | TAB-giu-lờ ĐÂY-tờ | Dữ liệu dạng bảng |
| Row | /rəʊ/ | râu | Hàng |
| Column | /ˈkɒl.əm/ | KO-lầm | Cột |
| Cell | /sel/ | sel | Ô |
| Header cell | /ˈhed.ə sel/ | HE-đờ sel | Ô tiêu đề |
| Data cell | /ˈdeɪ.tə sel/ | ĐÂY-tờ sel | Ô dữ liệu |
| Row group | /rəʊ ɡruːp/ | râu gruup | Nhóm hàng |
| Table body | /ˈteɪ.bəl ˈbɒd.i/ | TÂY-bồ BO-đi | Thân bảng |
| Table footer | /ˈteɪ.bəl ˈfʊt.ə/ | TÂY-bồ FUT-ờ | Phần cuối bảng |
| Column span | /ˈkɒl.əm spæn/ | KO-lầm span | Phạm vi gộp cột |
| Record | /ˈrek.ɔːd/ | RE-kood | Bản ghi |
| Field | /fiːld/ | fiild | Trường dữ liệu |
| Total | /ˈtəʊ.təl/ | TÂU-tồ | Tổng |
| Consistency | /kənˈsɪs.tən.si/ | cờn-SIS-tờn-si | Tính nhất quán |
| Accessibility | /əkˌses.əˈbɪl.ə.ti/ | ặc-se-sờ-BI-lờ-ti | Khả năng tiếp cận |

## 10. Self-assessment / Câu hỏi tự ôn tập (chưa có đáp án)

1. Why is a table appropriate for a collection of book records?
2. What is a record? What is a field?
3. What are the roles of `table`, `thead`, `tbody` and `tfoot`?
4. How does the document `head` differ from the table `thead`?
5. What are the four required headings and their order?
6. What is the minimum number of records required by this lab?
7. What is the difference between a `th` and a `td`?
8. Which elements are direct children of each row group?
9. Why should every book record contain four cells in the same field order?
10. How many rows and data cells are present in the archived table?
11. How many actual cells are in the footer, and how many logical columns do they occupy?
12. On which element is `colspan="4"` defined?
13. What happens to the logical grid when `colspan` is removed?
14. How does `rowspan` differ from `colspan`?
15. How should the footer change if a sixth book is added?
16. Why does HTML not automatically recompute the number of books?
17. What is the difference between an edition year and the original publication year?
18. Why should the contributors to an edited volume be identified as editors?
19. How can Developer Tools reveal an implicit `tbody`?
20. How can the number of records and footer span be inspected in the DOM?
21. How does a visible `caption` differ from the document `title`?
22. What does the optional `scope="col"` attribute communicate?
23. Why can the table be difficult to view on a narrow screen?
24. What does the original 13/13 result establish? Which checks still need separate verification?
25. How would you diagnose an incorrect footer total?
26. Design a four-column catalogue of observation stations with consistent measurement units.
27. How would you distinguish missing observations from valid zero values?
28. Which future features require CSS or JavaScript?

## 11. Connections and future extensions

Workshop 12 used a three-column examination table and a static arithmetic mean. Lab 08 consolidates that knowledge with a four-column catalogue, independent user stories and a total count. Earlier lists and forms introduced grouped information and structured inputs. Tables now organize consistent data records for presentation.

Future work includes visible captions, explicit header associations, more complex cell spans, responsive CSS and data-driven sorting, filtering and counts.
