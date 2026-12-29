# Jujutsu Kaisen // Culling Archive (v3)

> **A dark crimson & obsidian Jujutsu Kaisen archive updated through Season 3 (The Culling Game Part 1)** — featuring a real-time **3D Page Flythrough** scroll engine, interactive **Culling Game Colony & Rule Tracker**, **Shibuya 285-minute schematic**, and **Reddit-style spoiler blurring** for Season 4 / Culling Game Part 2 and manga-only characters.

Based on **Gege Akutami**'s *Jujutsu Kaisen* and **Studio MAPPA**'s anime adaptation. Zero build step, zero frameworks, zero CORS headaches.

<!-- Uncomment after capturing a screenshot -->
<!-- ![Culling Archive Preview](./assets/preview.png) -->

## Highlights

- **3D Page Flythrough Engine (`TILT` / `REEL` / `FLAT`)**:
  - Inspired by CSS 3D perspective & HTML-in-Canvas flythrough demos, every archive section tilts smoothly back into a dark 3D corridor as you scroll (`perspective` + damped `rotateX` / `translateZ` / depth opacity) while settling razor-sharp when centered for reading.
  - Toggle **`3D: REEL`** in the top bar for the full continuous tilted-plane showcase mode, **`3D: TILT`** (default) for interactive browsing, or **`FLAT`** for classic reading (also respects `prefers-reduced-motion`).
  - Backed by a 60fps HTML5 `<canvas>` cursed-energy field with receding crimson grid lines, floating kanji talismans, and scroll-velocity ember streaks.
- **3-Tier Reddit-Style Spoiler Shield**:
  - **`Pre-S3 (Ep 47)`** — Locks cleanly at Season 2 Episode 23 (original *Archive 047* ceiling).
  - **`S3 Part 1` *(Default · Anime Safe)*** — Unlocks *Itadori's Extermination*, *Perfect Preparation*, *Gachinko Fight Club*, and *Tokyo Colony No. 1*, while keeping **Season 4 (Culling Game Part 2) & Manga** characters heavily blurred.
  - **`Reveal All`** — Unblurs the full registry with explicit `[S4 / MANGA]` source tags.
  - Click any blurred portrait or redacted bio block to reveal just that item individually—just like Reddit spoiler images.
- **68-Plate Character & Threat Registry (Dual-Layer Artwork)**:
  - Every dossier ships with a unique bespoke **sumi-ink woodblock SVG plate** (zero broken images, instant load).
  - Hydrates live official portraits via **AniList GraphQL** (anime entries first, manga fallback only when needed and auto-blurred under the spoiler shield) with a **Jikan / MyAnimeList** fallback and persistent **7-day `localStorage` cache**.
  - Interactive 3D tilt-sheen cards, morphing glass search pill (`Ctrl+K` or `/`), faction/tier tabs, and a slide-over Dossier Drawer with local image attachment & custom spoiler unblurring.
- **Updated Interactive Lore Modules**:
  1. **Six Eras Chronicle** — 2006 *Hidden Inventory* through *Culling Game Part 1*.
  2. **Shibuya Incident (285-Min Schematic)** — Interactive 20-beat tactical scrubber with orbital reticle and 140m *Malevolent Shrine* expansion.
  3. **Culling Game Console** — Live **Rules 1–10** ledger + stylized crimson **Japan Colony Map** (*Tokyo No. 1* live; *Sendai*, *Tokyo No. 2*, *Sakurajima* spoiler-gated).
  4. **16-Node Causality Domino Web** — Upstream/downstream lineage from Toji's 2006 assassination to Kenjaku, Tengen, Maki's awakening, and Rule 10.
  5. **Relics & 20-Finger Ledger** — Sukuna's Episode 47 count (15 / 20 consumed) + Special Grade Cursed Tools (*Prison Realm Front & Back*, *Split Soul Katana*, *Inverted Spear of Heaven*, *Playful Cloud*, *Black Rope*).
  6. **Grades & Threat Hierarchy** — Animated conventional military equivalency bars + Heavenly Restriction notes.
  7. **68-Plate Character Registry** — Dual-layer art, Reddit-style blur shields, and slide-over dossiers.
  8. **Decree 047 & Post-Shibuya Verdict** — Aged *washi* official headquarters edict with updated S3 execution status annotations.
- **Object Click Momentum**: Crisp spring-recoil feedback + expanding crimson cursed-energy ripple rings on interactive controls.

## Tech Stack

- **HTML5 / CSS3** — Custom tokens, CSS 3D transforms, `backdrop-filter` blur shields, responsive CSS Grid.
- **Vanilla JavaScript** — Cleanly namespaced modular `<script defer>` files (works seamlessly on `file://`, Live Server, `npx serve .`, and GitHub Pages without bundlers).
- **Canvas 2D API** — Depth-scaled cursed-energy embers, receding perspective horizon grid, and parallax kanji glyphs.
- **Public Metadata APIs** — AniList GraphQL API (primary) + Jikan/MAL REST API (fallback) for official character portraits, cached locally.

## Project Structure

```text
jjk-culling-archive/
├── .github/workflows/pages.yml   # One-click GitHub Pages deployment
├── assets/
│   └── README.md                 # Optional local artwork override guide
├── css/
│   ├── tokens.css                # Obsidian-black & blood-vermilion palette
│   ├── animations.css            # 3D flythrough, cleave slashes, spoiler blur, ripples
│   └── styles.css                # Responsive layout, maps, drawer, cards
├── js/
│   ├── data/
│   │   ├── eras.js               # 6 chronological eras (2006 -> CG Part 1)
│   │   ├── shibuya.js            # 20-beat Shibuya timeline & zone coordinates
│   │   ├── cullingGame.js        # Rules 1-10 + colony barrier schematic
│   │   ├── causality.js          # 16-node directed lineage graph
│   │   ├── relics.js             # 20 fingers + Special Grade cursed objects
│   │   └── characters.js         # 68 character dossiers & spoiler tiers
│   ├── modules/
│   │   ├── portraits.js          # Woodblock SVG composer + AniList/Jikan cache
│   │   ├── flythrough.js         # 3D scroll perspective engine + Canvas field
│   │   ├── sections.js           # Chronicle, Shibuya, CG, Causality, Relics, Grades
│   │   └── registry.js           # Filterable grid, spoiler shields, dossier drawer
│   └── app.js                    # Bootloader, morphing search, keyboard shortcuts
├── index.html
├── package.json
├── .gitignore
├── LICENSE
└── README.md
```

## Run Locally

No build step required! Pick whichever you prefer:

```bash
# Option 1: Open directly
# Double-click index.html in your browser

# Option 2: Local server (recommended for API caching & clean URLs)
npx serve .
# or VS Code "Live Server" extension
```

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository (`main` branch).
2. Open **Settings → Pages → Build and deployment → Source** and pick **GitHub Actions**.
3. The included `.github/workflows/pages.yml` automatically deploys every push to `main`.

## Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `/` or `Ctrl+K` | Expand & focus morphing search pill |
| `Escape` | Close search / close dossier drawer |
| `←` / `→` | Cycle previous / next dossier inside drawer |
| `1` – `8` | Jump directly to sections 01 – 08 |
| `3` (with `Shift`) | Cycle 3D Flythrough mode (`TILT` → `REEL` → `FLAT`) |

## Spoiler Accuracy & Note

Season 3 (*The Culling Game Part 1*) coverage ends cleanly with the core **Extermination**, **Perfect Preparation**, **Gachinko Fight Club**, and **Tokyo Colony No. 1** events. Characters and transformations belonging to **Culling Game Part 2 (Season 4)** and beyond are explicitly tagged `S4 / MANGA` and blurred by default behind Reddit-style spoiler shields so anime-only fans can browse safely.

*Note on browser APIs:* Chrome's experimental HTML-in-Canvas API (`layoutsubtree`) is not yet universally shipped across browsers. This repo achieves the same full-page 3D flythrough effect cross-browser at 60fps by pairing CSS `perspective` + `transform-style: preserve-3d` with a synchronized HTML5 `<canvas>` horizon layer—keeping all text sharp, accessible, and clickable.

## Credits

- Original manga: **Gege Akutami** (*Jujutsu Kaisen*)
- Anime adaptation: **Studio MAPPA**
- Portrait metadata hydration: **AniList GraphQL** / **Jikan (MyAnimeList)**

This is an unofficial fan archival showcase built for educational and portfolio purposes.
