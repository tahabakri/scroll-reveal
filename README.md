# scroll-reveal

> A scroll-driven **SVG logo-mask reveal**: the hero zooms out, your wordmark becomes a
> window cut into a dark field that opens onto the artwork behind it, a neon wash sweeps in,
> and a gradient headline reveals. Vanilla JS + GSAP ScrollTrigger, ~a couple hundred lines.

**[▶ Live demo](https://tahabakri.github.io/scroll-reveal/)** · Vanilla JS + **GSAP ScrollTrigger**, bundled with **Vite**. Synthwave/Miami theme.

> Best experienced by scrolling slowly — the whole sequence is scrubbed to scroll position.

<!-- To add a preview, record a short screen capture of the scroll sequence (a GIF shows the
     mask opening best), drop it in docs/, and uncomment: ![scroll-reveal](docs/preview.gif) -->

---

## Credits & IP

The **technique** — an SVG mask (an overfilled white rectangle minus a logo-shaped text
hole) scaled down on scroll so the logo becomes a window onto the background — was
popularised by community recreations of the **GTA VI** site. **This is an original rebuild**,
not a copy of any site's code.

**No third-party brand assets are used.** There is no Take-Two/Rockstar logo, key art, or
characters. The wordmark is a generic placeholder (**"REVEAL"**), and the demo background is
an **AI-generated** synthwave Miami scene with made-up signage — IP-distinct from GTA, and
free to redistribute. **Swap in your own image** (or a CC0 one from
[Unsplash](https://unsplash.com/)/[Pexels](https://www.pexels.com/)) for anything real —
see *Make it yours* below.

## Features

- **SVG text-mask reveal** — the cutout is a live `<text>` element; change one string to reveal your own word or logo. No path-tracing.
- **Scroll-scrubbed timeline** — every frame is tied to scroll position via ScrollTrigger, so the motion stays locked to the visitor's pace.
- **Gradient clip-path headline** — the closing headline reveals bottom-to-top with a `clip-path` wipe over a gradient-clipped text fill.
- **Reduced-motion support** — with `prefers-reduced-motion: reduce`, the sequence is shown in its formed state with no scroll animation.
- **Synthwave theme** — neon pink/cyan on deep purple, recolourable from a handful of CSS variables.

## How it works

The signature trick is the **mask geometry**. Inside a fixed `viewBox="0 0 1200 1200"` SVG:

1. A `<mask>` is an **overfilled white rect** (`-1200,-1200` to `2400,2400`) **minus** a
   black `<text>` of your wordmark — so the mask is "show everything except the letters."
2. That mask is applied to an equally **overfilled dark rectangle**. The result: a solid
   dark field covering the entire screen, with the wordmark punched out as a transparent
   window onto the photo beneath.

Crucially, the dark field itself is **never scaled or moved** — it's a fixed full-screen
layer, so it can't expose an edge on any device or viewport size. The zoom instead comes
from scaling **only the cutout letters** (the `<text>`, wrapped in `.mask-letters`) from
large down to their final size, so the window appears to shrink into place while the dark
field stays locked to the screen.

The scroll timeline (one `ScrollTrigger`, `scrub`-bound, pinned over `400%` of scroll) runs
four overlapping phases against `self.progress`:

1. **Crossfade** the solid wordmark out and the dark cutout field in.
2. **Zoom** the background out (`1.15 → 1`) while **shrinking the cutout letters** (`INITIAL_SCALE → 1`).
3. **Wash** a neon gradient over the top once the reveal is fully formed.
4. **Reveal** the gradient headline bottom-to-top with `clip-path`.

## Make it yours

- **Change the word:** edit `REVEAL` in **both** the `.hero-logo` div *and* the SVG `<text class="mask-text">` in `index.html` (they must match).
- **Change the image:** drop your own picture at **`public/hero.jpg`** (or remove the `<img class="hero-photo">` src to fall back to the built-in CSS gradient art).
- **Tune the motion:** adjust `INITIAL_SCALE` and the phase constants (`FADE_END`, `SCALE_END`, `WASH_START/END`, `TEXT_START/END`) at the top of `src/scroll-reveal.js`.
- **Recolour:** edit the `:root` variables (`--accent`, `--cyan`, `--night`, …) in `src/style.css`.

## Run locally

```bash
git clone https://github.com/tahabakri/scroll-reveal.git
cd scroll-reveal
npm install
npm run dev        # http://localhost:5173
```

Build and preview the production bundle:

```bash
npm run build
npm run preview    # http://localhost:4173/scroll-reveal/
```

## License & credits

[MIT](LICENSE) © Taha Bakri.

Built with [GSAP](https://gsap.com/) + ScrollTrigger. The reveal technique was popularised by
community recreations of the GTA VI site; this is an independent rebuild with an original
wordmark and an AI-generated background — no third-party brand assets.
