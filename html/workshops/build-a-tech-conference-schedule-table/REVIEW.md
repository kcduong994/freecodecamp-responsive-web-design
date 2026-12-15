# Workshop 13 — Conceptual Review / Ôn tập chuyên sâu

**Activity:** Build a Tech Conference Schedule Table.
**Evidence:** Complete learner HTML and a passing Step 14 screenshot (14/14 steps, 100%). The archive retains the submitted source. Local structural inspection is distinct from an independent official checker retest or screen-reader audit.

## 1. A table as a semantic data model

A conference schedule is two-dimensional: one dimension is time and the other is track. Each session can be understood only in relation to those dimensions. Track B at 10:00 AM is CSS for Beginners, not simply the second text string in a row.

```html
<table>
  <caption>Schedule by Track and Time</caption>
  <thead>
    <tr>
      <th scope="col">Time</th>
      <th scope="col">Track A</th>
      <th scope="col">Track B</th>
      <th scope="col">Track C</th>
    </tr>
  </thead>
  <!-- Body rows follow -->
</table>
```

The document `title` identifies the page in its browser tab. The `h1` is the primary heading in the document body. The `caption` is directly associated with the table and describes the table's purpose. These elements perform different jobs; a visually similar paragraph outside a table does not supply the same native caption relationship.

`thead` groups header rows, `tbody` groups the body rows, and `tr` contains cells. `th` has native header semantics; `td` represents a data cell. Browsers typically render headers in bold by default, but bold text alone is not header semantics. The workshop does not include a `tfoot` because there is no separate summary row.

## 2. Column and row headers: explicit scope

```html
<tr>
  <th scope="row">10:00 AM</th>
  <td>Accessibility Deep Dive</td>
  <td>CSS for Beginners</td>
  <td>Inclusive Design Principles</td>
</tr>
```

| Markup | Meaning | Example |
| --- | --- | --- |
| `th[scope="col"]` | Header for its column | Track B |
| `th[scope="row"]` | Header for its row | 10:00 AM |
| `td` | Value within those dimensions | CSS for Beginners |

For the cell CSS for Beginners, the column header is Track B and the row header is 10:00 AM. Assistive technologies can use these semantic associations during table navigation. Actual announcement wording, order, frequency and navigation commands depend on the browser, screen reader and user settings; the HTML does not force a particular spoken sentence.

```text
                 Track B (column header)
                       │
                       ▼
10:00 AM ───────► CSS for Beginners
(row header)             (data cell)
```

Using `th` in a body row is valid and useful: it does not turn the entire row into a header group. `scope` clarifies the direction of the header relationship rather than changing visual alignment. In simple tables the browser may infer associations even without explicit scope, but this exercise deliberately supplies it. Do not add redundant ARIA roles to native elements without a demonstrated need.

## 3. Spanning columns: actual cells versus logical grid

```html
<tr>
  <th scope="row">11:00 AM</th>
  <td colspan="3">Break</td>
</tr>
```

```text
+-----------+-----------+-----------+-----------+
| Time      | Track A   | Track B   | Track C   |
+-----------+-----------+-----------+-----------+
| 11:00 AM  | Break (one cell across 3 tracks)   |
+-----------+-----------------------------------+
```

The break row has two actual elements, one header and one data cell. Their combined width in the logical grid is 1 + 3 = 4 columns. The 12:30 PM lunch row uses the same pattern. A regular session row has four actual cells and four logical columns.

Across the entire table there are 7 rows, 10 header cells and 14 data cells (24 actual cells). The rectangular grid has 7 × 4 = 28 logical positions. The two merged cells each account for two extra positions beyond their own element, so 24 + 2 × 2 = 28.

`colspan` describes how many columns a cell occupies, not CSS pixels, not a number of hidden cells, and not the length of a session. `rowspan` (extension, not used) spans rows. Neither attribute automatically computes time or validates a schedule.

The break cell is one event shared among tracks, so three duplicated data cells would represent a different table structure. Setting `colspan="4"` after the existing time header would instead occupy five logical positions. Adding empty cells after the correctly merged cell would likewise disrupt column alignment.

## 4. Accessibility versus appearance and interaction

Accessibility (khả năng tiếp cận) means that people with differing abilities can perceive and use the information. A visual reader may scan across a row and up a column, while a screen-reader user may navigate cell by cell. Native table semantics help convey relationships.

Passing the curriculum checks is evidence of the lesson's expected structure, not a complete accessibility certification. A browser inspector can show how native roles and names are exposed; a screen reader can reveal the practical navigation experience. A static table is not an interactive grid: do not add `tabindex="0"` to every cell just to make it reachable with Tab. Screen readers have table navigation mechanisms separate from the ordinary focus order. Use native links, buttons or other controls if interactive actions are needed in future.

The source has no authored CSS. Borders, alignment, type size and spacing are browser defaults. For a production UI, consider sufficient contrast, padding, responsive overflow behavior, readable zoom, and testing with keyboard and multiple assistive technologies. These are extensions, not implemented in the preserved code.

## 5. Inspect the source without changing it

Open the page locally. In Developer Tools → Console, these read-only snippets can help inspect the DOM:

```js
const table = document.querySelector("table");
table.caption.textContent;
table.tHead.rows.length;
table.tBodies[0].rows.length;
[...table.querySelectorAll("th")].map(th => [th.textContent, th.scope]);
[...table.rows].map(row => ({
  timeOrHeader: row.cells[0].textContent,
  actualCells: row.cells.length,
  logicalColumns: [...row.cells].reduce((n, cell) => n + cell.colSpan, 0)
}));
```

Expected cell counts by row: 4, 4, 4, 2, 4, 2, 4. Expected logical column counts: 4 for every row. The logical-column sum above works for this table because there are no row-spanning cells; it is not a general algorithm for all tables.

The archive was checked against these structural expectations using local parsing. Browser console expressions are provided for manual verification rather than claimed to have been executed here. See the [README](./README.md) for the evidence boundary.

## 6. Typical mistakes and debugging

| Mistake | Consequence | Correction |
| --- | --- | --- |
| Use `td` for every time label | Row header semantics are lost | Use `th scope="row"` |
| Put `scope="row"` on Track A/B/C | Wrong header direction | Use `scope="col"` for the top headings |
| Use a separate outside heading instead of `caption` | Loses the native table caption association | Use `caption` as the first child of the table |
| Set pause cell span to 4 while retaining time header | Five logical columns | Use span 3 |
| Leave extra empty data cells after the pause | Invalid/misaligned grid structure | One merged cell after the time header |
| Assume `colspan` merges separate existing elements | Extra cells remain | Remove unneeded cells from the markup |
| Use a table to position unrelated page panels | Misrepresents page layout as data | Use semantic sections and CSS layout |
| Assume bold text or correct appearance establishes accessibility | Visual and semantic evidence differ | Inspect roles, associations and assistive navigation |
| Treat the timetable as a real booking application | No validation, persistence or actions exist | Implement such features separately when needed |

## 7. Transfer to coastal engineering

The same two-dimensional structure is useful for a validation matrix. Rows could be monitoring stations (Vàm Kênh, Hòa Bình, Mỹ Tho) and columns could be NSE, RMSE (ppt) and R² for a salinity model. Use a caption that states the variable and observation period; use a row header for each station and column headers that include units or explain dimensionless metrics. A shared unavailable period may be shown with a merged cell only when it genuinely applies to all columns. An absent observation is not zero. In real engineering datasets, define quality flags, metric calculation methods and uncertainty.

For more complex multi-level headings, study `scope="colgroup"`, `scope="rowgroup"` and explicit `id` / `headers` associations when appropriate. These are future extensions, not features practiced in this workshop.

## 8. Technical vocabulary — British English IPA

| Term | IPA | Vietnamese / Meaning |
| --- | --- | --- |
| Tech conference | /tek ˈkɒn.fər.əns/ | Hội nghị công nghệ |
| Schedule | /ˈʃedʒ.uːl/ | Lịch trình |
| Track | /træk/ | Nhánh hoặc luồng chuyên đề |
| Timetable | /ˈtaɪmˌteɪ.bəl/ | Thời gian biểu |
| Accessible | /əkˈses.ə.bəl/ | Có khả năng tiếp cận |
| Accessibility | /əkˌses.əˈbɪl.ə.ti/ | Khả năng tiếp cận |
| Tabular data | /ˈtæb.jə.lə ˈdeɪ.tə/ | Dữ liệu dạng bảng |
| Caption | /ˈkæp.ʃən/ | Tiêu đề mô tả bảng |
| Row header | /rəʊ ˈhed.ə/ | Ô tiêu đề hàng |
| Column header | /ˈkɒl.əm ˈhed.ə/ | Ô tiêu đề cột |
| Scope | /skəʊp/ | Phạm vi áp dụng |
| Association | /əˌsəʊ.siˈeɪ.ʃən/ | Mối liên kết |
| Column span | /ˈkɒl.əm spæn/ | Số cột mà ô chiếm |
| Row span | /rəʊ spæn/ | Số hàng mà ô chiếm |
| Merged cell | /mɜːdʒd sel/ | Ô gộp |
| Screen reader | /ˈskriːn ˌriː.də/ | Trình đọc màn hình |
| Assistive technology | /əˈsɪs.tɪv tekˈnɒl.ə.dʒi/ | Công nghệ hỗ trợ |
| Keynote | /ˈkiː.nəʊt/ | Bài phát biểu chủ đề |
| Deep dive | /ˌdiːp ˈdaɪv/ | Tìm hiểu chuyên sâu |
| Inclusive design | /ɪnˈkluː.sɪv dɪˈzaɪn/ | Thiết kế bao trùm |
| Fundamentals | /ˌfʌn.dəˈmen.təlz/ | Kiến thức nền tảng |
| Essentials | /ɪˈsen.ʃəlz/ | Kiến thức thiết yếu |
| Contrast | /ˈkɒn.trɑːst/ | Độ tương phản |
| User interface (UI) | /ˈjuː.zə ˌɪn.tə.feɪs/ | Giao diện người dùng |
| User experience (UX) | /ˈjuː.zər ɪkˈspɪə.ri.əns/ | Trải nghiệm người dùng |
| Augmented reality (AR) | /ɔːɡˈmen.tɪd riˈæl.ə.ti/ | Thực tế tăng cường |
| Virtual reality (VR) | /ˌvɜː.tʃu.əl riˈæl.ə.ti/ | Thực tế ảo |

**Pronunciation note:** British `schedule` commonly begins with /ʃ/, like “sh”; American English commonly uses /ˈskedʒ.uːl/. The final `n` in `column` is silent. `UI` is read /ˌjuːˈaɪ/ (you-eye); `UX` /ˌjuːˈeks/ (you-ex); `AR` /ˌeɪˈɑː/ (ay-ar); `VR` /ˌviːˈɑː/ (vee-ar).

## 9. Self-assessment — answer independently

### Remember
1. What is the purpose of `table`?
2. What is the difference between `h1`, `title` and `caption`?
3. What does `tr` represent?
4. Define `th` and `td`.
5. What do `thead`, `tbody` and `tfoot` group?
6. What does the `scope` attribute express?
7. What is the meaning of `colspan`?

### Understand
8. Why is the caption placed within the table?
9. Why are time labels headers, although they appear in `tbody`?
10. How does `scope="col"` differ from `scope="row"`?
11. Why use one merged cell rather than three repeated break entries?
12. Why do actual cell counts and logical column counts differ?
13. Is bold styled text automatically a semantic header?
14. Why is a passing freeCodeCamp check not equivalent to an accessibility audit?

### Apply
15. Create a new ordinary row for 3:00 PM with three session names.
16. Add a shared closing event at 4:00 PM while retaining the time header.
17. Identify both headers for JavaScript Fundamentals.
18. Count the header and data cells in the original table independently.
19. Write a Console expression to list all row-header texts.
20. Inspect the table at a narrow viewport and describe any overflow.
21. Design a four-column station-validation table with proper units and headers.

### Analyze and debug
22. What would happen if the lunch cell used `colspan="4"`?
23. What changes if `th scope="row"` is replaced by `td`?
24. Why should empty `td` elements not follow the break cell?
25. How is a layout table different from a data table?
26. How would a row-spanning cell change the simple counting algorithm?
27. What observations would you gather with a screen reader or accessibility inspector?
28. For a complex salinity table with grouped months and metrics, what header-association approach would you investigate and why?

Continue to the [cumulative conceptual review](../../../RWD_REVIEW.md).
