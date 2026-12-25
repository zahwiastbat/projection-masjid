# projection-masjid-web
Interactive web-based projection mapping experience for Masjid At Thohir — built with GSAP, responsive gesture controls, and adaptive ambient lighting.

# Masjid At Thohir — Interactive Projection Mapping

An interactive web-based projection mapping experience showcasing 11 synchronized visual chapters mapped onto the facade of Masjid At Thohir. Built for a seamless, cinematic presentation across desktop, tablet, and mobile devices.

### Link Websites
**[Click Here to open Interactive Experience →](https://at-tohir-projection.netlify.app)**

---

## Features
- **Interactive Hero / Gate Page** — Clickable facade entry with smooth GSAP-driven transitions.
- **11 Synchronized Chapters** — Full projection mapping sequence (`mapping-full.mp4`) aligned 1:1 with the master facade (`masjid_master.png`).
- **Adaptive Ambient Lighting** — Dynamic radial glow that responds to each chapter's visual palette while keeping the video frame seamless against a deep `#000000` background.
- **Responsive Experience**
  - **Desktop:** 3-column cinematic layout with chapter information and timeline controls.
  - **Mobile (`<= 1024px`):** Distraction-free centered stage with Instagram Stories-style 3-zone tap navigation and a subtle bottom ambient glow.

## Tech Stack
- **HTML5 / CSS3 / Vanilla JavaScript**
- **GSAP** (GreenSock Animation Platform) for transitions
- **Responsive CSS** (`clamp()`, `aspect-ratio: 1 / 1`, `100svh`)

## Project Structure
```text
├── index.html
├── style.css
├── app.js
└── assets/
    ├── masjid_master.png
    └── mapping-full.mp4
```
## Notes on Optimization
- The video (`mapping-full.mp4`) and master facade (`masjid_master.png`) are locked inside a shared `1:1` container using `object-fit: cover` so both assets stay aligned across any screen size without double-silhouette artifacts.
- Feathered edges and corner/bottom radial glows are tuned to blend the black video background seamlessly into the viewport.

## Credits
- **Concept, UI/UX Design & Frontend Development:** [afdaismoon / Zahwi Astbat Af Idata](https://github.com/zahwiastbat)
- **Projection Mapping Asset:** Masjid At Thohir
- **Visual Artist:** Ahmad Mirza

