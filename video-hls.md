# Video streaming

Project cards play adaptive HLS from `public/hls`. Nothing is stored in Vercel Blob. `sitemap.ts` does not list video files.

## Player

`src/components/hls-video.tsx` is a client component. It renders a muted, autoplaying, inline `<video>` with no `loop` attribute.

On mount it checks `canPlayType("application/vnd.apple.mpegurl")`. When that returns a non-empty string, the browser plays the playlist natively: `video.loop` is set and `video.src` is the master playlist. Otherwise it dynamically imports `hls.js`, loads the playlist, and attaches it to the element. `hls.js` is not a static import, so the library is fetched only on that fallback path.

Looping on the fallback path is done in script. `ended`, a near-end `pause`, and `Hls.Events.MEDIA_ENDED` seek to `0` and call `play()`. A 500ms guard skips a second restart. The pause handler ignores a duration that is `NaN` or `Infinity`. Cleanup removes the listeners and calls `player.destroy()`.

## Playlists

FFmpeg built a VOD ladder for each source: 360p, 480p, 720p, and 1080p, H.264 video, AAC audio, 6-second segments, `hls_playlist_type vod`. Encode targets were 400k/64k, 800k/96k, 1500k/128k, and 2500k/128k. Master playlists list measured bandwidth, resolution, and codecs, with relative variant paths.

The encode directory `output/` is not in the workspace. The files the site serves are:

- `public/hls/assets-website/master.m3u8` — 523 kbps at 662×360, then 480p, 720p, and 1080p. The source was 1280×696, so 720p and 1080p are upscales.
- `public/hls/video-project/master.m3u8` — 192 kbps at 640×360, then 480p, 720p, and 1080p.

Each folder also has `360p`, `480p`, `720p`, and `1080p` directories with `playlist.m3u8` and `segment_*.ts`.

`src/data/resume.tsx` points the two project cards at `/hls/assets-website/master.m3u8` and `/hls/video-project/master.m3u8`.

## Project cards

`src/components/project-card.tsx` treats a video URL whose path ends in `.m3u8` (query string stripped) as a playlist and renders `HlsVideo`. Any other video still uses `<video autoPlay loop muted playsInline>`.

## Serving headers

`next.config.mjs` already sends `X-Content-Type-Options: nosniff` on every path. Two extra header rules set the media types the browser needs:

- `/hls/:path*.m3u8` → `Content-Type: application/vnd.apple.mpegurl`
- `/hls/:path*.ts` → `Content-Type: video/mp2t`

There are no rewrites and no webpack changes. `tsconfig.json` excludes `public/hls/**/*.ts` so the MPEG-TS segments are not typechecked as TypeScript.

## Blob and the sitemap

`@vercel/blob` is listed in `package.json`. No application file imports it, and no Blob store is connected. The playlists and segments are static files under `public/hls`.

`src/app/sitemap.ts` lists the homepage, `/resume`, `/blog`, and the seven blog posts. It builds those URLs from `NEXT_PUBLIC_PROD_CUSTOM_DOMAIN_URL`. It does not list `.m3u8` or `.ts` files.
