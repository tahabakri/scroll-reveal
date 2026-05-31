/* =======================================================================
   scroll-reveal

   The TECHNIQUE — an SVG mask (full white rect minus a logo-shaped hole)
   applied over a dark rectangle so the logo becomes a window onto the
   background, scaled down on scroll while the hero zooms out and a gradient
   headline reveals — was popularised by community recreations of the GTA VI
   site. This is an original rebuild: the wordmark is the author's own, the
   demo art is an AI-generated synthwave scene (no third-party assets), and
   NO Take-Two / Rockstar logo, key art, or characters are used.
======================================================================= */

import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const bg = document.querySelector(".hero-bg-container");
const logo = document.querySelector(".hero-logo");
const prompt = document.querySelector(".scroll-prompt");
const fade = document.querySelector(".fade-overlay");
const overlay = document.querySelector(".overlay");
const maskLetters = document.querySelector(".mask-letters");
const heading = document.querySelector(".overlay-copy h1");

// On landscape the square viewBox is sliced to cover; on portrait that crops the
// wordmark (you'd only see the middle letters). Switch to "meet" on portrait so the
// whole word fits the screen width — the overfilled dark rect still covers the viewport.
const svg = document.querySelector(".overlay svg");
const portraitMQ = window.matchMedia("(max-aspect-ratio: 1 / 1)");
const applyAspect = () => svg.setAttribute("preserveAspectRatio", portraitMQ.matches ? "xMidYMid meet" : "xMidYMid slice");
applyAspect();
portraitMQ.addEventListener("change", applyAspect);

const INITIAL_SCALE = 8;      // how zoomed-in the cutout letters start (big = full reveal)
const FADE_END = 0.12;        // crossfade: solid wordmark out, dark cutout field in
const SCALE_END = 0.70;       // cutout fully formed by here (kept clear before the wash)
const WASH_START = 0.74, WASH_END = 0.90;   // light wash, after the reveal is visible
const TEXT_START = 0.82, TEXT_END = 1.0;     // headline reveal

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduce) {
  // static, no motion: show the formed cutout (the signature visual)
  gsap.set(bg, { scale: 1 });
  gsap.set(overlay, { opacity: 1 });
  gsap.set(maskLetters, { scale: 1, svgOrigin: "600 600" });
  gsap.set([logo, prompt], { opacity: 0 });
  gsap.set(fade, { opacity: 0 });
  heading.style.opacity = "0";
} else {
  ScrollTrigger.create({
    trigger: ".hero",
    start: "top top",
    end: "+=400%",      // scroll distance for a slow, cinematic move
    pin: true,
    pinSpacing: true,
    scrub: 1,
    onUpdate: (self) => {
      const p = self.progress;
      const clamp = (v) => Math.max(0, Math.min(1, v));

      // 1 — crossfade: solid wordmark out, dark cutout field in (clean, legible top)
      const f = clamp(p / FADE_END);
      gsap.set([logo, prompt], { opacity: 1 - f });
      gsap.set(overlay, { opacity: f });

      // 2 — zoom bg out (1.5→1) + shrink the cutout (big→1); finishes before the wash
      const n = clamp(p / SCALE_END);
      gsap.set(bg, { scale: 1.15 - 0.15 * n });
      gsap.set(maskLetters, { scale: INITIAL_SCALE * Math.pow(1 - n, 4) + 1, svgOrigin: "600 600" });

      // 3 — wash to light, only AFTER the cutout reveal is fully visible
      gsap.set(fade, { opacity: clamp((p - WASH_START) / (WASH_END - WASH_START)) });

      // 4 — reveal the gradient headline bottom-to-top
      const t = clamp((p - TEXT_START) / (TEXT_END - TEXT_START));
      heading.style.opacity = String(t);
      heading.style.clipPath = `inset(${(1 - t) * 100}% 0 0 0)`;
      heading.style.transform = `scale(${1.25 - 0.25 * t})`;
    }
  });
}
