# Hyperframes Composition Brief: SuperCalcee

## Objective
Create a 20-second polished launch video for **SuperCalcee** showcasing its real OLED desktop UI, live SymPy CAS differentiation result, grounded formula/constant/API metrics, and new obsidian-amber brand mark.

## Output
- Composition directory: `brag-output/composition/`
- Rendered video: `brag-output/brag.mp4`
- Format: landscape — `1920x1080`, 30 fps
- Duration: `20` seconds

## Source Material
- Project root: `e:\Github\GitProjects\SuperCalcee`
- Assets copied to `brag-output/composition/assets/img/`:
  - `logo.png` (1024×1024 obsidian + amber integral emblem)
  - `favicon.svg` (vector mark)
  - `scientific-mode.png` (real 1280×800 capture of fixed 7-column keypad + 14 tabs)
  - `cas-studio.png` (real 1280×800 capture of SymPy differentiating `x**3 * sin(x)` in `75ms`)
- Grounded copy verbatim / derived directly from repository:
  - Product name: `SuperCalcee`
  - Stack: `React 19 · Electron · FastAPI · SymPy`
  - Real CAS output: `x**3 * sin(x)` → `x**3*cos(x) + 3*x**2*sin(x)` (`75ms`)
  - Verified counts: `368` formulas (`71` built-in + `297` across `14` offline packs), `85+` CODATA constants, `40` FastAPI endpoints
  - License & repo: `MIT License · github.com/MasterZ1311/SuperCalcee`

## Creative Direction
- Tone preset: `polished`
- Creative direction: precision OLED instrument launch
- Avoid: generic SaaS filler, abstract particle washes, breathing/pulsing text loops, `oklch()` colors.

## Visual Identity
- Background: `#09090B` (cards `#1C1C1E`, inner panes `#000000`)
- Text: `#FFFFFF` primary, `#D1D1D6` secondary, `#A1A1AA` muted
- Accent: `#FF9500` / `#FFB340`
- Display font: `Inter`
- Code / math font: `JetBrains Mono`

## Storyboard
1. `scene-hook` (`0.0s – 3.5s`) — Logo mark + `"Beyond buttons."` / `"Exact math on your desktop."` + monospace ribbon.
2. `scene-ui` (`3.5s – 8.7s`) — Real `scientific-mode.png` framed desktop view + stack & 3 capability rows.
3. `scene-cas` (`8.7s – 13.1s`) — Real `cas-studio.png` + grounded SymPy result bar (`// beat-locked: 8.74s`).
4. `scene-stats` (`13.1s – 17.4s`) — 3 sequential stat cards (`368`, `85+`, `40`) + 7 domains bar (`// beat-locked: 13.11s`, `// beat-grid: 13.11s, 13.64s, 14.20s`).
5. `scene-outro` (`17.4s – 20.0s`) — Centered `logo.png` + `SuperCalcee` + `MIT License · github.com/MasterZ1311/SuperCalcee` (`// beat-locked: 17.47s`).

## Audio
- Music: `assets/music/happy-beats-business-moves-vol-12-by-ende-dot-app.mp3` (track 10, vol `0.28`, fade-in `0.6s`, fade-out `1.4s`).
- SFX (low/medium HF risk only, ascending track indices `11`–`15`):
  - `assets/sfx/impact/impactSoft_medium_001.ogg` at `0.15s` (vol `0.50`)
  - `assets/sfx/interface/switch_007.ogg` at `3.50s` (vol `0.45`)
  - `assets/sfx/impact/impactSoft_medium_002.ogg` at `8.70s` (vol `0.55`)
  - `assets/sfx/interface/click_003.ogg` at `13.11s` (vol `0.45`)
  - `assets/sfx/impact/impactBell_heavy_000.ogg` at `17.45s` (vol `0.55`)
- Audio-reactive extraction: skipped (optional ambient warmth rendered cleanly via static soft radial glow + smooth timeline interpolation).

## Hyperframes Requirements
- `npx hyperframes check --json` passes with zero errors and real text contrast coverage.
- Local render to `brag-output/brag.mp4`, best settled poster frame extracted to `brag-output/brag.jpg` and baked as frame 0.
