# Chat Docs Library — zoom timing reference

Parameters used for `chat-docs-library-video-final.mp4` (portfolio project card video). Reuse this recipe on future screen recordings with the same layout (1920×1080 UI capture).

**Source (portfolio):** `public/assets/videos/Video Project.mp4`  
**Deliverable MP4:** `chat-docs-library-video-final.mp4` (repo root)  
**Filter recipe (generated):** `/tmp/zoompan_filter_final.txt` (regenerated each encode)

---

## Output

| Setting | Value |
|--------|--------|
| Resolution | **1920×1080** |
| Frame rate | **60 fps** (via `fps=60` before `zoompan`) |
| Duration | **11.5 s** (matches source) |
| Follow-up scroll | **None** — no downward pan to bottom messages |

### HLS (web)

From repo root:

```bash
./src/scripts/encode-hls.sh chat-docs-library-video-final.mp4 chat-docs-library-video
```

| Setting | Value |
|--------|--------|
| Variant | **360p** only |
| Segment length | **3 s** |
| Output | `public/hls/chat-docs-library-video/` |

Do not use this script output path for `metagame-video` when only re-encoding chat docs.

---

## Uniform easing

| Parameter | Value |
|-----------|--------|
| **EASE** | **1.0 s** on all four zoom transitions |
| Curve | **Smoothstep:** \(u^2(3-2u)\), \(u = \mathrm{clamp}((t-t_0)/(t_1-t_0), 0, 1)\) |
| Frame span | **60 frames** at 60 fps per transition |

**Continuity:** Segments are **non-overlapping**. Each zoom transition is exactly **1.0 s** smoothstep. Adjacent segments share the same `z`, `px`, and `py` at join times (no abrupt segment hand-offs). Prompt zoom-out ends at **T=5.0** in the same **1× top-third** state that AI zoom-in starts from.

**Avoid:** Overlapping prompt in (2.5–3.5) and prompt out (3.0–4.0) windows — that caused a visible snap at 3.0 s when the nested `if(between())` chain switched segments.

---

## Focus constants (1920×1080)

| Name | Formula | Value (px) | Role |
|------|---------|------------|------|
| `CX`, `CY` | `IW/2`, `IH/2` | 960, 540 | Full-frame center |
| `PX_BOTTOM` | `IW × 0.27` | 518.4 | Pasted prompt (left) |
| `PY_BOTTOM` | `IH × 0.88` | 950.4 | Bottom input area |
| `PX_TOP` | `IW × 0.42` | 806.4 | Top ~30% emphasis |
| `PY_TOP` | `IH × 0.15` | 162.0 | Top third |
| `PX_AI` | `IW × 0.39 + 10` | **758.8** | AI block (+10 px from `0.39×width`) |
| `PY_AI` | `IH × 0.36` | **388.8** | Upward shift vs center |
| `Z_BOTTOM` | — | **2.2** | Prompt zoom |
| `Z_AI` | — | **1.525** | AI zoom |

Crop position in `zoompan`:

- `x = max(0, min(iw−iw/zoom, px − iw/zoom/2))`
- `y = max(0, min(ih−ih/zoom, py − ih/zoom/2))`

---

## Timeline

| Phase | Time (s) | Zoom | Focus |
|-------|----------|------|--------|
| Intro | 0 – 2.5 | 1× | Center |
| **Prompt zoom-in** | **2.5 – 3.5** | 1× → **2.2×** | Center → `PX_BOTTOM` / `PY_BOTTOM` |
| Prompt hold | 3.5 – 4.0 | **2.2×** | Hold pasted-prompt framing (steady, no motion) |
| **Prompt zoom-out** | **4.0 – 5.0** | **2.2× → 1×** | → `PX_TOP` / `PY_TOP` (top 30%); ends **T=5.0** |
| **AI zoom-in** | **5.0 – 6.0** | 1× → **1.525×** | Top third → `PX_AI` / `PY_AI` (continuous at **5.0**) |
| AI hold | 6.0 – 9.0 | **1.525×** | AI response (through **T=9.0**) |
| **AI zoom-out** | **9.0 – 10.0** | **1.525× → 1×** | → center |
| Full frame | 10.0 – 11.5 | 1× | Centered full page |

---

## ffmpeg filter shell

```text
[0:v]fps=60,format=yuv420p,
zoompan=z='<piecewise smoothstep on `on` @ 60 fps>':
     x='max(0,min(iw-iw/zoom,<piecewise px>))':
     y='max(0,min(ih-ih/zoom,<piecewise py>))':
     d=1:s=1920x1080:fps=60[v]
```

Encode example:

```bash
FILTER="$(grep '^FILTER=' /tmp/zoompan_filter_final.txt | sed 's/^FILTER=//')"
ffmpeg -y -i "public/assets/videos/Video Project.mp4" \
  -filter_complex "$FILTER" -map "[v]" -map "0:a" \
  -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -movflags +faststart \
  chat-docs-library-video-final.mp4
```

---

## Segment table (generator input)

Use `EASE = 1.0`:

```
(0, 2.5,        1, 1,       center → center)
(2.5, 3.5,      1, 2.2,     center → bottom)      # prompt zoom-in, 1.0 s
(3.5, 4.0,      2.2, 2.2,    hold prompt peak)     # 0.5 s steady
(4.0, 5.0,      2.2, 1,      bottom → top)         # prompt zoom-out, 1.0 s
(5.0, 6.0,      1, 1.525,    top → AI)             # AI zoom-in, 1.0 s
(6.0, 9.0,      1.525, 1.525, AI hold)
(9.0, 10.0,     1.525, 1,    AI → center)          # AI zoom-out, 1.0 s
(10.0, 11.5,    1, 1,        full frame)
```

---

*Last updated: **EASE = 1.0 s** on all four zoom transitions; sequential segment boundaries (see `/tmp/zoompan_filter_final.txt`).*