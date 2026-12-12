# Design Contract — New Visual World (Data Visualization Sphere & 3D Interactive Auth)

## World Definition
- **Name**: Neo-Matrix Dark Mint 3D (`neo-mint-3d`)
- **Aesthetic**: Cutting-edge next-generation web (2026 standard). Deep space `#050A09` backdrop, glowing mint green `#1FD1A5` interactive data spheres, floating glassmorphic panels with backdrop-blur, smooth inertia-based camera movement, and kinetic typography powered by GSAP & Framer Motion.
- **Tone**: Immersive, futuristic, highly technical, yet lightning-fast and readable.

## Technology Stack
- **3D Engine**: Three.js / @react-three/fiber / @react-three/drei
- **Animation**: GSAP (ScrollTrigger, Flip, Timeline) + Framer Motion
- **Styling**: Tailwind CSS v4 + custom CSS custom properties
- **Components**: Glassmorphism cards, interactive particle spheres, responsive grid layouts

## Color Palette (Tokens)
- `--bg-deep`: `#050A09`
- `--surface-glass`: `rgba(255, 255, 255, 0.03)`
- `--border-glass`: `rgba(31, 209, 165, 0.2)`
- `--accent`: `#1FD1A5`
- `--accent-glow`: `rgba(31, 209, 165, 0.4)`
- `--text-primary`: `#F3F4F6`
- `--text-muted`: `#9CA3AF`

## Typography
- **Headings**: Geist Sans (Extra Bold, tight letter-spacing)
- **Body / Code**: Geist Mono / Geist Sans (Medium / Regular)

## Surface Adaptations
1. **Landing (`/`)**: Full 3D interactive data sphere hero, scroll-driven storytelling via GSAP ScrollTrigger, animated code terminals, glowing feature grids.
2. **Auth Pages (`/login`, `/register`, etc.)**: Floating 3D auth cards over ambient particle fields, smooth transition morphs, magnetic button interactions.
3. **Dashboard & Admin (`/dashboard`, `/admin`)**: High-performance Operate-mode data views wrapped in subtle 3D depth, kinetic metric counters, glassmorphic analytics cards.
