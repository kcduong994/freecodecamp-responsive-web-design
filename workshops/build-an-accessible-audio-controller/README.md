# Workshop 15 — Build an Accessible Audio Controller

**Completion** — Step 7 of 7, 100%, as shown in the learner's freeCodeCamp screenshot. [Workshop](https://www.freecodecamp.org/learn/responsive-web-design-v9/workshop-accessible-audio-controller/step-1)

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

## Open and inspect locally

1. Open [index.html](./index.html) directly in a browser.
2. Press Tab to move through Play, the slider and Mute. Use the arrow keys on the slider and observe its position.
3. Select the input in developer tools and inspect its accessibility properties. Expect role `slider`, name `Volume Adjust the sound level`, minimum 0, maximum 100 and a current value initially equal to 50.
4. If a screen reader is available, focus the slider and compare the name, role and value with the accessibility tree. Announcement wording depends on the browser, screen reader and verbosity settings.

The archived HTML was checked locally for tag order, text, range attributes and ARIA ID references. The freeCodeCamp checker result is taken from the screenshot. Browser and assistive-technology checks above are manual exercises.

Read [Workshop Review](./REVIEW.md) and [Cumulative Part 25](../../RWD_REVIEW.md#part-25--build-an-accessible-audio-controller).
