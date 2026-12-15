# Workshop 12 — Conceptual Review / Ôn tập chuyên sâu

**Activity:** Build a Final Exams Table.
**Evidence:** Final Step 10 screenshot shows 100% completion. The learner's pasted HTML ends after `</tbody>`; the screenshot shows the footer label, `colspan="2"` and value 78.8. The archive restores this footer and closes the table and document. No independent official checker retest or browser accessibility audit is claimed.

## 1. Tabular data and semantic structure

A table represents information with meaningful relationships between rows and columns. In this exercise, each body row is one student record and each column is a field (last name, first name, grade). A table is appropriate for structured observations, not for arranging arbitrary page layouts. HTML supplies meaning and structure; CSS controls presentation.

```html
<table>
  <caption>Calculus Final Exam Grades</caption>
  <thead>...</thead>
  <tbody>...</tbody>
  <tfoot>...</tfoot>
</table>
```

The ellipses above stand for rows, not literal table content. `caption` identifies the table as a whole and is the first child here. Unlike a page `title`, it is visible in the document. Unlike `figcaption`, it specifically describes a table.

## 2. Row groups and cells

| Construct | Role in this exercise |
| --- | --- |
| `table` | Contains the complete data grid |
| `caption` | Names the dataset |
| `thead` | Groups the column-heading row |
| `tbody` | Groups the five student records |
| `tfoot` | Groups the summary row |
| `tr` | Defines one table row |
| `th` | Header cell, used for the three column labels |
| `td` | Data cell, used for names, grades and the footer |

A row group contains rows; rows contain cells. Do not put a `td` directly in `tbody`. `thead` is not the document `head`, and `tfoot` is not the page `footer`. The browser may insert an implicit `tbody` when parsing rows directly under a table; inspecting the DOM can reveal differences from the original source. Explicit row groups in this workshop make the structure clear.

## 3. Header cells versus data cells

```html
<tr>
  <th>Last Name</th>
  <th>First Name</th>
  <th>Grade</th>
</tr>
<tr>
  <td>Davis</td>
  <td>Alex</td>
  <td>54</td>
</tr>
```

These are illustrative rows from different row groups. A `th` communicates header semantics, not merely bold styling. A `td` communicates data. In this simple table, the first row contains column headers and the remaining body rows follow the same field order. Browsers and assistive technologies can use header associations to provide context. Explicit `scope="col"` can clarify column headers, and `scope="row"` can identify a row header; neither is present in the submitted exercise. Complex tables may need explicit `id`/`headers` associations. These are accessibility extensions, not evidence of an audited implementation.

## 4. Column spanning and the logical grid

```html
<tfoot>
  <tr>
    <td colspan="2">Average Grade</td>
    <td>78.8</td>
  </tr>
</tfoot>
```

`colspan="2"` makes the first footer cell occupy two adjacent column positions. The second cell occupies the third column, aligned with Grade. It does not create a second DOM cell or delete a column from the rest of the table. Without the span, the average would occupy the second logical column instead of the third. `rowspan` extends a cell vertically across rows; it is not used here.

```text
+-----------+------------+-------+
| Last Name | First Name | Grade |
+-----------+------------+-------+
| Davis     | Alex       | 54    |
| ...       | ...        | ...   |
+-----------+------------+-------+
| Average Grade          | 78.8  |
+------------------------+-------+
```

## 5. Arithmetic and static HTML

The five grades are 54, 92, 88, 77 and 83. Their sum is 394 and their arithmetic mean is 394 / 5 = 78.8. HTML stores the visible text; it does not compute the mean, validate a numerical range or enforce a data type. A changed grade would require updating the footer manually or implementing a calculation elsewhere. Sorting and filtering likewise require additional logic.

## 6. Read-only browser inspection

Open the local HTML and inspect the Elements panel. The following optional Developer Tools Console expressions read the DOM without modifying the archived file:

```js
const table = document.querySelector('table');
const grades = Array.from(table.tBodies[0].rows,
  row => Number(row.cells[2].textContent.trim()));
const mean = grades.reduce((sum, grade) => sum + grade, 0) / grades.length;
console.log(grades, mean);
console.log(table.rows.length, table.tFoot.rows[0].cells.length);
console.log(table.tFoot.rows[0].cells[0].colSpan);
```

Expected: grades `[54, 92, 88, 77, 83]`, mean `78.8`, seven total rows, two actual footer cells and first footer cell span `2`. These are inspection instructions, not a claim that the browser Console was run during preparation. For production input, explicitly validate nonempty finite numeric values before calculating.

## 7. Typical errors and debugging

| Symptom | Likely cause | Inspection / correction |
| --- | --- | --- |
| Grade appears under the wrong heading | Wrong order or missing cell | Compare the three cells in every body row |
| Footer value appears under First Name | Missing or incorrect `colspan` | Inspect the first footer cell's span |
| Table looks unstyled | Browser default styling | CSS is separate from table semantics |
| Header appears bold but lacks header semantics | Styled `td` instead of `th` | Inspect element names, not just appearance |
| Browser DOM contains unexpected row groups | Parser repair or implicit `tbody` | Compare source and Elements panel |
| Average is stale | Static text after a grade edit | Recalculate and update the summary |
| Table passes tests but is hard to navigate | Accessibility or layout issue | Inspect header associations and test assistive technology |
| Wide table overflows on a phone | No responsive treatment | Test narrow widths; consider an overflow wrapper as an extension |

## 8. Engineering connection / Ứng dụng kỹ thuật

The same semantic pattern can display coastal monitoring or model-validation data. A station comparison table might have Station, ME, RMSE and NSE columns, with a caption identifying the simulation scenario and units where appropriate. Keep each record in its own row and ensure summary metrics are scientifically meaningful: a mean of station RMSE values is not automatically the pooled RMSE. Distinguish missing data from zero, and document units, time periods and aggregation methods. This is an illustrative design exercise, not a claim that this workshop implements engineering calculations.

## 9. English vocabulary / Từ vựng chuyên ngành

British English IPA; Vietnamese-style readings are approximate. Capital letters indicate stress.

| Term | IPA (UK) | Cách đọc gợi ý | Nghĩa |
| --- | --- | --- | --- |
| Calculus | /ˈkæl.kjə.ləs/ | KAL-kiu-lờs | Giải tích |
| Final exam | /ˈfaɪ.nəl ɪɡˈzæm/ | FAI-nồ ig-ZAM | Kỳ thi cuối kỳ |
| Grade | /ɡreɪd/ | grâyđ | Điểm số |
| Table | /ˈteɪ.bəl/ | TÂY-bồ | Bảng |
| Tabular data | /ˈtæb.jə.lə ˈdeɪ.tə/ | TAB-giu-lờ ĐÂY-tờ | Dữ liệu dạng bảng |
| Caption | /ˈkæp.ʃən/ | KAP-shần | Tiêu đề/chú thích bảng |
| Row | /rəʊ/ | râu | Hàng |
| Column | /ˈkɒl.əm/ | KO-lầm | Cột |
| Cell | /sel/ | sel | Ô |
| Header cell | /ˈhed.ə sel/ | HE-đờ sel | Ô tiêu đề |
| Data cell | /ˈdeɪ.tə sel/ | ĐÂY-tờ sel | Ô dữ liệu |
| Row group | /rəʊ ɡruːp/ | râu gruup | Nhóm hàng |
| Table body | /ˈteɪ.bəl ˈbɒd.i/ | TÂY-bồ BO-đi | Thân bảng |
| Table footer | /ˈteɪ.bəl ˈfʊt.ə/ | TÂY-bồ FUT-ờ | Phần cuối bảng |
| Column span | /ˈkɒl.əm spæn/ | KO-lầm span | Phạm vi gộp cột |
| Row span | /rəʊ spæn/ | râu span | Phạm vi gộp hàng |
| Spreadsheet | /ˈspred.ʃiːt/ | SPRED-shiit | Bảng tính |
| Record | /ˈrek.ɔːd/ | RE-kood | Bản ghi |
| Average | /ˈæv.ər.ɪdʒ/ | AV-ờ-rij | Trung bình |
| Arithmetic mean | /ˌær.ɪθˈmet.ɪk miːn/ | a-rith-ME-tik miin | Trung bình cộng |
| Alignment | /əˈlaɪn.mənt/ | ờ-LAIN-mờnt | Căn chỉnh |
| Scope | /skəʊp/ | skâup | Phạm vi |
| Association | /əˌsəʊ.siˈeɪ.ʃən/ | ờ-sâu-si-ÂY-shần | Mối liên kết |
| Accessibility | /əkˌses.əˈbɪl.ə.ti/ | ặc-se-sờ-BI-lờ-ti | Khả năng tiếp cận |

## 10. Self-assessment / Câu hỏi tự ôn tập (chưa có đáp án)

1. What makes data tabular rather than a list of unrelated paragraphs?
2. Why should tables represent data rather than general page layout?
3. What is the difference between `title` and `caption`?
4. What is the difference between `caption` and `figcaption`?
5. What roles do `thead`, `tbody` and `tfoot` play?
6. How does `thead` differ from the document `head`?
7. How does `tfoot` differ from the page `footer`?
8. Which elements are valid children of a row in this exercise?
9. Why should a header use `th` instead of a bold `td`?
10. How many actual rows and data cells does this table contain?
11. What does `colspan="2"` do to the logical grid?
12. How many actual cells are in the footer? How many columns do they occupy?
13. What happens to the alignment if the footer span is removed?
14. How would `rowspan` differ from `colspan`?
15. Calculate the mean of the five grades independently.
16. If Alex's grade changes to 64, what is the new mean? Does HTML update it automatically?
17. What is the difference between a displayed number and a validated numeric value?
18. Why might a browser show an implicit `tbody` in the DOM?
19. How can you inspect the number of rows and footer cells without changing the file?
20. Why does a table without borders still have table semantics?
21. What is the purpose of `scope="col"`? Is it in the archived source?
22. When might explicit header associations be necessary?
23. What does a 10/10 checker result establish, and what does it not establish?
24. Design a three-column table of station names, observed salinity and predicted salinity with clear units.
25. Explain why averaging station RMSE values is not necessarily pooled RMSE.
26. How would you distinguish missing observations from genuine zero values?
27. Propose a narrow-screen and screen-reader inspection plan for a larger table.
28. Which features would require CSS or JavaScript beyond this static exercise?

## 11. Connections and future extensions

Earlier lists grouped sequential or associated information; the semantic blog and event hub grouped independent content; the hotel form collected structured input. Tables now present structured records and summaries. Explicit header scope, complex spans, responsive CSS, dynamic calculations, sorting, filtering and larger data-driven tables remain extensions. Preserve the learner's original workshop behavior in the archive.
