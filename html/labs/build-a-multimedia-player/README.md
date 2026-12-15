# Lab 12 — Build a Multimedia Player

> **Evidence** — The learner’s screenshot shows 27/27 checks and a passing freeCodeCamp result. The archived HTML keeps the three-section structure and replaces the placeholder headings, sources, labels and transcript text. [Open the lab](https://www.freecodecamp.org/learn/responsive-web-design-v9/lab-multimedia-player/lab-multimedia-player)

## Objective / Mục tiêu

Build a native, labelled audio player and video player. Select files through `source`, attach an English WebVTT track to the video and keep a written synopsis plus a link to the timed text available on the page. The theme **Coastal Learning Desk** pairs an audio track called *Sailing Away* with a lesson on transforming arrays.

## Files

| File | What to read |
| --- | --- |
| [index.html](./index.html) | Complete standalone HTML with native players and three learning sections. |
| [README.md](./README.md) | Document tree, baseline changes, sources and local verification. |
| [REVIEW.md](./REVIEW.md) | Acceptance matrix, accessibility, Console checks, troubleshooting, IPA and 28 questions. |

## Document structure

```text
body
├── h1: Coastal Learning Desk: Multimedia Player
├── section
│   ├── h2: Sailing Away
│   └── audio[controls][aria-label]
│       └── source[src][type=audio/mpeg]
├── section
│   ├── h2: What Is the Map Method and How Does It Work?
│   └── video[controls][width=500][aria-label][crossorigin=anonymous]
│       ├── source[src][type=video/mp4]
│       └── track[src][kind=subtitles][srclang=en][label=English][default]
└── section
    ├── h2: Transcript and Lesson Notes
    └── p: English synopsis, map example and a link to the original WebVTT
```

Each section begins with a heading. The MP4 source and the text track are adjacent children of the video. The user can start or pause playback through the native controls. The example uses HTML only and depends on the course CDN for media files.

## Changes from the passing draft

| Draft | Archived edition |
| --- | --- |
| Generic heading strings | One page title and meaningful song, lesson and notes headings |
| MP3 and MP4 placeholder paths | Course-provided media URLs with full MIME types |
| Closing tags for source and track; typo in video closing tag | Void source and track tags, followed by the correct video closing tag |
| Generic audio label, video with no label | Distinct, descriptive accessible names for both players |
| Placeholder subtitle path and kind | English WebVTT, subtitles kind, English menu label |
| Paragraph containing “transcript” | Original short summary with a JavaScript example and a link to the course’s English timed text |

The summary is a learning note in original wording. The linked WebVTT provides the original time-coded text when available.

## Media and local inspection

| Resource | Role |
| --- | --- |
| [Sailing Away MP3](https://cdn.freecodecamp.org/curriculum/js-music-player/sailing-away.mp3) | Audio source |
| [Map method lesson MP4](https://cdn.freecodecamp.org/curriculum/labs/what-is-the-map-method-and-how-does-it-work.mp4) | Video and its primary audio |
| [English WebVTT](https://cdn.freecodecamp.org/curriculum/labs/what-is-the-map-method-and-how-does-it-work.vtt) | Playback subtitles and linked timed text |

1. Open `index.html` while online and start each player separately.
2. In the video controls, verify that **English** appears in the subtitle menu. Turn it on if your browser does not display it automatically.
3. Match the three headings to their contents. Check that the notes and timed-text link work independently of starting the video.
4. If subtitles do not appear, inspect the MP4 and VTT requests through the Network panel. Read the troubleshooting steps in the review before editing the markup.

## Verification and limitations

The learner’s course screenshot establishes **27/27** for the original submission. The rebuilt HTML was checked against **27/27 supplied structural conditions** and additionally checked for the video label, direct child order and absence of author CSS and scripts. Playback and subtitle loading were not verified in this environment; the CDN request timed out here. The browser’s native player, internet access and server response determine runtime availability.

Continue to [cumulative Part 28](../../../RWD_REVIEW.md#part-28--build-a-multimedia-player).
