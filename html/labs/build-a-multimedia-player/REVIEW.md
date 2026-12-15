# Lab 12 — Conceptual Review / Ôn tập chuyên sâu

**Activity** — Build a Multimedia Player. The original screenshot shows all 27 checks passing. The archived page corrects media placeholders and unreliable syntax while retaining the required structure.

## 1. Resource elements and document structure

The page uses one `h1` and three sibling sections. Each has an `h2`. The first presents a music track, the second a video lesson, and the third written notes plus the original timed-text link. Grouping each player under a descriptive heading makes the page navigable even before any media loads.

```html
<audio controls aria-label="Sailing Away audio track">
  <source src="https://cdn.freecodecamp.org/curriculum/js-music-player/sailing-away.mp3"
    type="audio/mpeg">
</audio>
```

The `audio` and `video` elements represent players. Their child `source` elements identify candidate media files. The `type` attribute supplies a format hint, such as `audio/mpeg` for this MP3 and `video/mp4` for this MP4. A filename extension belongs in the URL, while a media type belongs in the type attribute. Put a real URL in `src`: an otherwise correct audio element can still show zero duration when the named file does not load.

In HTML, `source` and `track` are void elements. Omit their closing tags. The surrounding `audio` and `video` elements have ordinary matching end tags. The original draft used an invalid `</videos>`; the archive closes the element with `</video>`. [WHATWG HTML — Media elements](https://html.spec.whatwg.org/multipage/media.html)

## 2. Native controls, labels and sizing

| Feature | Role in this exercise |
| --- | --- |
| `controls` | Requests native playback controls. It is a Boolean attribute whose presence enables them. |
| `aria-label` | Gives each player a descriptive accessible name. It is independent of the visible section heading. |
| `width="500"` | Gives the video a nominal width of 500 CSS pixels in this HTML-only exercise. |
| No `autoplay` | Starts playback through the browser’s controls when the learner chooses. |

The exact presentation and interaction shortcuts of native controls depend on the browser. Try navigating them with the keyboard and checking accessible names through Developer Tools. A fixed nominal width can overflow a narrow viewport. Responsive styling would be a later exercise, while this archive intentionally retains plain HTML.

## 3. Timed text

```html
<track
  src="https://cdn.freecodecamp.org/curriculum/labs/what-is-the-map-method-and-how-does-it-work.vtt"
  kind="subtitles"
  srclang="en"
  label="English"
  default>
```

| Attribute | What it communicates |
| --- | --- |
| `src` | URL of the timed-text resource. |
| `kind="subtitles"` | Presents dialogue text as subtitles. |
| `srclang="en"` | Identifies the text language using a language tag. |
| `label="English"` | Names the track for the browser’s selection menu. |
| `default` | Offers the track as a default when preferences allow. |

The track follows the MP4 source and sits inside the video. It is a separate timed-text resource, not a second video source. WebVTT cues pair a time interval with text. A simplified syntax example is shown below; these lines are illustrative rather than a quote or an actual cue from the lesson.

```text
WEBVTT

00:00:00.000 --> 00:00:03.000
Apply the same operation to each measurement.
```

A subtitle can present speech text; captions may also include meaningful non-speech information, such as speaker identification or significant sounds. The archive uses subtitles as in the lab exercise. The word English is a menu label and `en` is its language tag. [MDN — The track element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/track)

## 4. Origin and loading behavior

The document and course CDN may have different origins. The video uses `crossorigin="anonymous"` so it can request the external text track in CORS mode. The CDN response still needs to permit the origin. The same video element also loads its MP4 in CORS mode. Therefore both responses matter. If the player alone loads but the text track does not, inspect the VTT request separately. Local `file:` pages may behave differently from HTTP pages; a local HTTP server is an optional troubleshooting step. [MDN — crossorigin](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/crossorigin)

Loading a video file and displaying a subtitle are separate from passing DOM checks. A passing checklist can coexist with an inaccessible file, invalid content type, blocked request, or incorrect cue timestamps. The latest media fetch attempt from this environment timed out. Verify actual playback and captions in your browser.

## 5. Standalone reading and the map example

The third section provides an original summary. The link gives access to the course’s timed transcript rather than copying it into the repository. The example uses a pure callback:

```js
const values = [2, 4, 6];
const doubled = values.map(value => value * 2);
// doubled is [4, 8, 12]; values remains [2, 4, 6]
```

The callback returns one result for each element in the dense array and `map()` collects the results into a new array. With an object-mutating callback, the fact that it returns a new array alone does not protect the original objects. The code displayed in the HTML is instructional text. The actual player uses no JavaScript. [ECMAScript — Array.prototype.map](https://tc39.es/ecma262/#sec-array.prototype.map)

## 6. Acceptance matrix

| Checks | Requirement | Archive evidence |
| --- | --- | --- |
| 1–3 | Nonempty h1 and three sections | Page title plus three sibling sections |
| 4–8 | Song heading, audio, controls, accessible label | Sailing Away section and its named native player |
| 9–11 | Audio source, src, media type | MP3 course URL and audio/mpeg |
| 12–16 | Nonempty video heading, video, controls, width | Named lesson, native video and 500-pixel nominal width |
| 17–19 | Video source, src, media type | MP4 course URL and video/mp4 |
| 20–24 | Track, WebVTT URL, kind, language and label | Adjacent track with subtitles, en and English |
| 25–27 | Nonempty notes heading and paragraph | Transcript and Lesson Notes with summary and WebVTT link |

The archived edition also provides the video's requested accessible name, a correctly closed video element and a valid void-element structure.

## 7. Read-only inspection and troubleshooting

Run in Developer Tools → Console after opening the page. This reads markup and media state and does not start playback.

```js
const audio = document.querySelector('audio');
const video = document.querySelector('video');
const track = video.querySelector('track');
console.log([...document.querySelectorAll('section > h2')].map(h => h.textContent.trim()));
console.table([audio, video].map(player => ({
  label: player.getAttribute('aria-label'),
  type: player.querySelector('source').type,
  selectedSource: player.currentSrc,
  readyState: player.readyState,
  error: player.error?.code ?? null
})));
console.log(track.kind, track.srclang, track.label, track.readyState);
```

Before loading, `currentSrc` may be empty. `track.readyState` of 2 indicates a loaded track; 3 indicates an error. These are distinct from the media element's own readiness. If the track starts disabled, select English in the native menu before evaluating its load state.

| Symptom | Inspect first |
| --- | --- |
| Player is visible but will not play | URL in source, media type and the response in Network. |
| Video markup appears to swallow the next section | End tags in source; verify that the browser parsed three sibling sections. |
| English absent from the track menu | Check track placement, kind, language and label. |
| Menu item exists but no subtitles are visible | Check track selection, cue times, HTTP status, content and CORS response. |
| Tests pass but no content is playable | Test the external resources separately from HTML structure. |
| Video is too wide on a phone | Inspect the nominal width against the viewport; handle responsive sizing in a later CSS exercise. |

## 8. Engineering transfer

A field-monitoring lesson could pair an audio briefing with a video walkthrough of a deployment and a concise text explanation of each step. Subtitles support synchronized viewing. A separate transcript or time-coded text link helps readers find terms without repeatedly seeking through the video. Use descriptive player names so a learner can distinguish the briefing from the walkthrough before starting either one.

## 9. Từ vựng và phát âm Anh–Anh

Chữ in hoa đánh dấu trọng âm trong cách đọc gợi ý.

| Term | IPA (UK) | Cách đọc gợi ý | Nghĩa |
| --- | --- | --- | --- |
| Multimedia player | /ˌmʌl.tiˈmiː.di.ə ˈpleɪ.ə/ | mâl-ti-MII-đi-ờ PLÂY-ờ | Trình phát đa phương tiện |
| Audio track | /ˈɔː.di.əʊ træk/ | O-đi-âu trak | Rãnh âm thanh |
| Source | /sɔːs/ | soos | Nguồn |
| Playback controls | /ˈpleɪ.bæk kənˈtrəʊlz/ | PLÂY-bak cờn-TRÂULZ | Nút điều khiển phát |
| Accessible name | /əkˈses.ə.bəl neɪm/ | ờk-SES-ờ-bồ nâym | Tên truy cập |
| Subtitle | /ˈsʌbˌtaɪ.təl/ | SĂB-tai-tồ | Phụ đề |
| Caption | /ˈkæp.ʃən/ | KAP-shần | Phụ đề có thể gồm thông tin âm thanh |
| Transcript | /ˈtræn.skrɪpt/ | TRAN-skript | Bản chép lời |
| Cue | /kjuː/ | kiu | Đoạn văn bản theo mốc thời gian |
| Origin | /ˈɒr.ɪ.dʒɪn/ | O-ri-jin | Nguồn gốc gồm giao thức, máy chủ và cổng |
| MIME type | /maɪm taɪp/ | maim taip | Kiểu nội dung |
| Callback | /ˈkɔːl.bæk/ | KOOL-bak | Hàm được gọi lại |
| Array | /əˈreɪ/ | ờ-RÂY | Mảng |

## 10. Self-assessment / Câu hỏi tự ôn tập

1. What is the purpose of the h1?
2. What are the three sections in source order?
3. What is the audio track called?
4. What does the source element do?
5. Where is the audio source URL?
6. Why is audio/mpeg different from mp3?
7. What is the video source media type?
8. Why must source and track omit closing tags?
9. Which player needs the corrected closing tag?
10. What behavior does controls expose?
11. How do the player labels differ from their visible headings?
12. What width does the video declare?
13. What element follows source inside video?
14. What does a WebVTT cue contain?
15. What is the archive’s track kind?
16. What is the difference between srclang and label?
17. What does default express?
18. How can captions differ from subtitles?
19. Why is crossorigin used on this video?
20. Which response must permit the request for the timed text?
21. In which panel can you diagnose a failed VTT request?
22. What does track.readyState describe?
23. What is the difference between a summary and the linked timed text?
24. What does map produce for the example array?
25. Why do passing HTML checks and actual media playback provide different evidence?
26. How would you verify keyboard access without a mouse?
27. What happens if a narrow viewport is smaller than the fixed video width?
28. Design an accessible media page for a coastal survey tutorial.

Continue to [cumulative Part 28](../../../RWD_REVIEW.md#part-28--build-a-multimedia-player).
