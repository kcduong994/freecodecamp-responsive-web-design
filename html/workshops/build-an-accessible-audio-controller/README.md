# Workshop 15 — Build an Accessible Audio Controller

**Completion** — Step 7 of 7, 100%, as shown in the learner's freeCodeCamp screenshot. [Workshop](https://www.freecodecamp.org/learn/responsive-web-design-v9/workshop-accessible-audio-controller/step-1)

## Objective / Mục tiêu

Build a small audio-controller interface with native buttons, a native slider and an accessible name assembled from two pieces of visible text. The exercise isolates markup, control semantics and ARIA references. It prepares the same naming distinction used in Lab 10, where a visible label supplies the name and associated helper text supplies a description.

## Files

| File | What to read |
| --- | --- |
| [index.html](./index.html) | The complete HTML exercise, including the introductory heading, both buttons and the labelled volume slider. |
| [REVIEW.md](./REVIEW.md) | Source walkthrough, acceptance checks, Console inspection, debugging, IPA and practice questions. |

## Document structure

```text
html[lang=en]
├── head: charset UTF-8, title Accessible Controls
└── body
    ├── h1: Audio Controls
    ├── button[type=button]: Play
    ├── div
    │   ├── span#volume-label: Volume
    │   ├── span#volume-description: Adjust the sound level
    │   └── input[type=range][min=0][max=100][value=50]
    └── button[type=button]: Mute
```

The three controls occur in Play → slider → Mute order. The two spans supply visible strings. Their IDs appear in the slider's `aria-labelledby` attribute, in the order in which those strings contribute to its name.

## What the page contains

| Element | Purpose |
| --- | --- |
| `title` and `h1` | Name the browser tab and the main page heading respectively. |
| `button type="button"` | Present native Play and Mute buttons. Their text supplies their accessible names. |
| `span id="volume-label"` | Provide the visible text Volume. |
| `span id="volume-description"` | Provide the visible instruction Adjust the sound level. |
| `input type="range"` | Set a native slider with minimum 0, maximum 100 and initial value 50. |
| `aria-labelledby` | Reference both spans in order to form the slider's accessible name. |

The source archive preserves the learner's completed HTML. In this exercise, the slider changes its own value. Media playback and muting would require media and application logic.

## Control inventory and expected behavior

| Control | Expected role and name | What to observe |
| --- | --- | --- |
| Play | Button, Play | Tab reaches the button. A user can activate it, but the exercise provides no media action. |
| Volume | Slider, Volume Adjust the sound level | Starts at 50. Arrow keys adjust its current value within 0–100. |
| Mute | Button, Mute | The final Tab stop in the exercise. No mute toggle is implemented. |

The markup sets the slider's initial value to 50. Its DOM value updates as it moves while the HTML value attribute continues to represent the initial value. Reload the page to start a fresh test.

## Open and inspect locally

1. Open [index.html](./index.html) directly in a browser.
2. Press Tab to move through Play, the slider and Mute. Use the arrow keys on the slider and observe its position.
3. Select the input in developer tools and inspect its accessibility properties. Expect role `slider`, name `Volume Adjust the sound level`, minimum 0, maximum 100 and a current value initially equal to 50.
4. If a screen reader is available, focus the slider and compare the name, role and value with the accessibility tree. Announcement wording depends on the browser, screen reader and verbosity settings.

The archived HTML was checked locally for tag order, text, range attributes and ARIA ID references. The freeCodeCamp checker result is taken from the screenshot. Browser and assistive-technology checks above are manual exercises.

## Verification checklist

- Confirm one visible page heading and two buttons with explicit `type="button"`.
- Compare the slider's 0–100 range and initial value of 50 with its live value after arrow-key interaction.
- Resolve both ID references against the two visible spans and check their order.
- Use the accessibility tree to compare the two button names with the slider's composite name.
- Record browser and screen-reader readings separately from the course completion evidence.

Read [Workshop Review](./REVIEW.md) and [Cumulative Part 25](../../../RWD_REVIEW.md#part-25--build-an-accessible-audio-controller).
