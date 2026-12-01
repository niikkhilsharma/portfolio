# Homepage loading

Continues in [Images, portrait, and measurement](002-images-portrait-and-measurement.md).

## Context

The goal was to make the homepage faster. The first pass was a read of the assets and the render path, before changing behavior.

The page was already heavy before JavaScript:

| Asset | Size | Shown as |
|---|---|---|
| `public/me.png` | 1.9 MB, 1254×1254 | 96–128 px avatar |
| `public/assets/education-logo/aps-kota.png` | 1.1 MB, 1122×1402 | about 32–40 px |
| `public/assets/videos/assets-website.mov` | 8.1 MB | Project card, autoplay and loop |
| `public/assets/videos/Video Project.mp4` | 2.6 MB | Project card, autoplay and loop |

`public/og-image.png` (451 KiB) is only for social cards.

Other costs left for later: the flickering grid redraws thousands of 2 px squares every frame; blur-fade starts the hero at `opacity: 0` with a blur filter; the dock runs a motion spring and a backdrop blur; `ProjectCard` pulls `react-markdown` into the client; `WorkSection` imports the whole resume object; Geist is loaded in four weights and Geist Mono in five.

## Decision: load each project card when it nears the screen

The two videos were the largest downloads, and autoplay made the browser fetch them on first load.

Each card stays a placeholder until it is within about 320 px of the viewport. `src/components/section/lazy-project-card.tsx` then imports `ProjectCard`, which is what creates the `<video>`. On a desktop the cards sit side by side, so they load together. On a phone the lower card waits.

Checked locally: before scrolling there were no video elements. After scrolling to the projects, both videos played.

This stayed. A video `src` alone would still be in the HTML if the card rendered up front. The card has to stay out of the page until the scroll.

## Decision: do not use `content-visibility` for those videos

`content-visibility: auto` skips layout and paint for an off-screen section. It does not stop the browser from requesting a `<video src>` that is already in the markup.

We tried it anyway, with the scroll loader left in the file and switched off. On a fresh load, with the projects section about 1,600 px below the top of a 797 px window, both videos were already downloaded and playing.

The scroll loader was turned back on and `content-visibility` was removed from the projects section. The same check passed again: no videos at the top, both videos after scrolling to the projects.

## Still open at the end of this stretch

Images were still plain `<img>` tags at full file size. The flickering grid and the hero blur-fade were not changed.

Continued in [Images, portrait, and measurement](002-images-portrait-and-measurement.md).
