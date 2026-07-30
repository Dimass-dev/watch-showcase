# VÉRONIQUE Cal. 01 — 3D Luxury Product & Exploded-View Configurator

> **Interactive Concept Demo** — A high-conversion 3D product showcase and exploded-view configurator template engineered for luxury watches, fine jewelry, wearables, audio hardware, and precision consumer electronics.

- **Live Demo:** `[Live Demo URL — Coming Soon]`
- **Preview:** `[15–30s Preview Video / GIF — Coming Soon]`

---

## Business Value & Adaptability

Static product photography struggles to communicate mechanical depth, surface craftsmanship, and multi-variant finishes. This showcase demonstrates how real-time WebGL elevates product launches and high-ticket e-commerce:

- **Exploded-View Engineering Story:** Smooth scroll-driven separation of internal assemblies lets buyers inspect build quality and layered architecture without leaving the page.
- **Instant Variant & Finish Configuration:** Live PBR material and studio lighting switching (`904L Brushed Steel`, `Grade 5 Titanium`, `18K Noir Gold`) replaces dozens of costly studio photoshoots with a single 3D asset.
- **Fast First Load & Offline-Safe Delivery:** The 3D model is compressed from **7.45 MB down to 1.06 MB** (−85.7%) using 1024px WebP textures and Draco geometry compression, paired with a self-hosted Draco decoder (`/draco/`) and procedural studio lighting—**zero external HDRI or CDN dependencies**.
- **Consistent 60 FPS Scroll Choreography:** Camera trajectories, exploded-view offsets, and pointer parallax mutate a shared frame state directly inside `useFrame`, eliminating React re-renders during scroll.
- **Drop-In Product Architecture:** Swap the `.glb` asset, pose keyframes, and material presets in `src/data/watchData.ts` to rebrand for headphones, eyewear, espresso machines, smartphones, or industrial hardware.

---

## Interactive Experience Flow

1. **Hero Stage** — Full-viewport studio chronograph with sculpted rim lighting, edition reference telemetry, and quick navigation.
2. **Macro Inspection (Pinned ScrollTrigger)** — Three synchronized macro camera angles (multi-tiered dial → tachymeter bezel → crown & pushers) with optical reticle and animated callout cards.
3. **Calibre & Architecture (Exploded View)** — Scroll-linked axial node separation revealing sapphire crystal, bezel, live 1/8-second chronograph hand, dial, machined calibre core rings, and caseback with a live millimeter separation readout.
4. **Editions & Finishes** — Interactive Framer Motion finish switcher updating PBR roughness/metalness, metallic color tints, studio lights, and UI accent tokens in real time.
5. **Technical Dossier & Private Viewing CTA** — Structured 8-cell specification grid, interactive boutique viewing inquiry state, and licensing footer.

---

## Technology Stack

- **Core:** Vite 5, React 18, TypeScript (strict), Tailwind CSS 3
- **3D / WebGL:** Three.js, `@react-three/fiber`, `@react-three/drei`
  - Procedural `<Environment>` + `<Lightformer>` studio rig (no external HDRI network calls)
  - Self-hosted Draco decoder in [`public/draco/`](./public/draco/) for 100% offline-capable GLB decoding
  - Allocation-free `useFrame` pose damping, baked `<ContactShadows frames={1}>`, and live 28,800 vph (8 ticks/sec) chronograph sweep
- **Scroll & Choreography:** `lenis` smooth scrolling synced with `gsap.ticker` and `ScrollTrigger`
- **UI Motion:** `framer-motion` (`AnimatePresence`, `layoutId`) & `lucide-react`

---

## Concept Demo Notice & 3D Asset Attribution

- **Concept Demo Notice:** *VÉRONIQUE Cal. 01* is a fictional luxury watch brand created solely as an interactive portfolio concept demo to illustrate 3D product storytelling and material configuration workflows.
- **3D Model:** `ChronographWatch` — stored locally and optimized in [`public/models/watch.glb`](./public/models/watch.glb) (1.06 MB; resized 1024px WebP textures + Draco mesh compression while preserving every named assembly node and material).
- **Source:** [Khronos Group glTF Sample Assets — ChronographWatch](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/ChronographWatch) (Khronos Group / DGG)
- **License:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/) — adapted from the original asset via texture resizing and Draco compression.

---

## Local Development & Build

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Type-check with TypeScript
npx tsc --noEmit

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

> On Windows PowerShell with restricted execution policies, use `npm.cmd` and `npx.cmd`.
