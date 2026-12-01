# Images, portrait, and measurement

Continues from [Homepage loading](001-homepage-loading.md).

## Decision: `next/image` only for plain `<img>` tags

`next/image` resizes the file and sets `loading="lazy"` unless `priority` is passed.

The hero portrait uses `Avatar`. `src/components/ui/avatar.tsx` was not changed. One edit put `next/image` inside that file, and another replaced the avatar markup on the page with `next/image`. Both were reverted. The hero is `Avatar`, `AvatarImage`, and `AvatarFallback`.

The five logos in Work Experience and Education were plain `<img>` tags, not avatars: two company logos and three school logos. Those use `next/image` at 40×40 with `sizes="40px"`. Project-card pictures that are not videos stayed as `<img>`, because a wider swap of every image was reverted.

## Decision: native lazy loading was not enough for the logos

With the page at the top, the Scout7 logo was about 200 px below the fold and the school logos about 400–540 px down. Chrome treats `loading="lazy"` as “near the screen.” On a fast connection that distance is a few screens, so all five files were requested with the hero.

A `ViewportImage` wrapper was tried so the Next.js image mounted only when the logo entered the viewport. At scroll 0 none of the five were requested. After scrolling to Work and Education, all five downloaded.

That wrapper is not in the tree now. The work logos call `next/image` with `loading="lazy"` directly. The education logos use `next/image` with its default lazy behavior. The fast-connection behavior above still applies to that markup.

## Decision: hero portrait file and priority

- `avatarUrl` changed from `/me.png` to `/me.jpeg`. The page loads `/me.jpeg`.
- `fetchPriority="high"` is set on `AvatarImage`. The rendered image has `fetchpriority="high"`.
- `object-cover` is set on that image so the photo fills the circle. Computed `object-fit` was `cover`.

## Decision: measure a production build, not the dev server

`npm run dev` compiles on demand and does not minify, so a Lighthouse score from it is not comparable to the live site. The Turbopack production build failed on `next/font` (`next/font/google queries have exactly one entry`). The measured build was `next build --webpack`, then `next start -p 3001`. The dev server stayed on port 3000.

Lighthouse was mobile, simulated throttling, performance only. It does not scroll, so localhost does not download the project videos during the test. The live site still does, because that deployment puts them in the first page.

Lab scores move between runs. Compare a live run with the localhost run from the same pass.

### First pass

| Metric | Live, itsnikhil.in | Localhost:3001 |
|---|---|---|
| Performance | 39 | 55 |
| Largest Contentful Paint | 5.8 s | 3.8 s |
| First Contentful Paint | 1.3 s | 1.0 s |
| Total Blocking Time | 7,290 ms | 6,170 ms |
| Cumulative Layout Shift | 0 | 0 |
| Speed Index | 10.1 s | 5.1 s |
| Time to Interactive | 15.2 s | 8.0 s |
| Transferred | 12,285 KiB | 453 KiB |
| Requests | 29 | 25 |

Largest live files: `assets-website.mov` 6,148 KiB, `Video Project.mp4` 2,619 KiB, `me.png` 1,917 KiB, `aps-kota.png` 1,140 KiB. Largest local file: `me.jpeg` 72 KiB.

### Second pass

| Metric | Live, itsnikhil.in | Localhost:3001 |
|---|---|---|
| Performance | 49 | 82 |
| Largest Contentful Paint | 5.8 s | 3.5 s |
| First Contentful Paint | 1.0 s | 0.9 s |
| Total Blocking Time | 2,080 ms | 360 ms |
| Cumulative Layout Shift | 0 | 0 |
| Speed Index | 4.2 s | 2.1 s |
| Time to Interactive | 6.4 s | 3.5 s |
| Transferred | 14,230 KiB | 453 KiB |
| Requests | 32 | 25 |

Largest live files: `assets-website.mov` 7,595 KiB plus a 547 KiB range request, `Video Project.mp4` 2,543 KiB, `me.png` 1,917 KiB, `aps-kota.png` 1,140 KiB. Largest local file: `me.jpeg` 72 KiB.

## Still open

The flickering grid and the hero blur-fade are unchanged. Total blocking time moved a lot between the two local runs, so it is not a stable number yet. The live site still serves the old `me.png`, both videos, and the large school logo until these changes are deployed.

This is the current file. The next decision starts `003-….md` and should say it continues from here.
