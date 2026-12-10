# Nurkalam Abdurrahman — UI/UX Designer & Game Programmer Portfolio

A minimalist, mobile-first, single-page interactive portfolio showcasing **UI/UX design in Figma**, **Godot Engine implementation**, and **2D pixel-art game collaborations** by **Nurkalam Abdurrahman** (Bandung, Indonesia).

---

## Overview

Built with pure **HTML5**, **Tailwind CSS**, and **Vanilla JavaScript**, this portfolio uses an unconventional **10-screen full-viewport rising deck** architecture. Instead of traditional vertical scrolling that can skip sections, each scroll gesture smoothly transitions one screen at a time with depth scaling, multi-layer seamless pixel-art parallax in the hero, and optional procedural Web Audio sound effects & ambient music.

---

## Key Features

- **10-Screen Rising Deck Architecture:** Discrete one-gesture-per-screen navigation across Hero, About, Skill (Figma & Godot), 3 Featured Game Projects, National Achievement, Game Jam Experience, Education, and Contact.
- **Seamless Multi-Layer Pixel Art Parallax:** Tileable `repeat-x` SVG landscape layers (`mountains-far`, `forest-mid`, `terrace-near`, `cliff-foreground`) over a Bayer-dithered nocturnal twilight sky, adapting seamlessly to any screen width (mobile, tablet, Full HD, and ultrawide).
- **Dedicated Audio Assets (`assets/audio/`):**
  - **Scroll SFX (`scroll-slash.wav`):** Crisp air-slash transition sound effect on every screen scroll.
  - **Ambient BGM (`ambient-calm.wav`):** Quiet, serene, relaxing nocturnal synth loop controlled by the `♪ Musik: OFF / ON` toggle in the navbar.
- **Mobile-First & Accessible:** Responsive layouts from `360px` upward, keyboard navigation (`ArrowUp`, `ArrowDown`, `PageUp`, `PageDown`), and full `prefers-reduced-motion: reduce` fallback support.

---

## Featured Projects & Achievements

### Game Projects
1. **The 7th RTRW** — [Play on Itch.io](https://rafli1127.itch.io/the7th-rtrw) | [GitHub](https://github.com/Sndivrgwn/gameseed-2026)
2. **Respell: The Art of Magician** — [Play on Itch.io](https://rafli1127.itch.io/respell-the-art-of-magician) | [GitHub](https://github.com/Sndivrgwn/gimersia-2026)
3. **Echoes of the Lost Dungeon** — [Play on Itch.io](https://rafli1127.itch.io/echoes-of-the-lost-dungeon) | [GitHub](https://github.com/nurkalamabdurrahman/echoes-of-the-lost-dungeon)

### Achievement & Background
- **Top 40 National Finalist — Gimersia Inspire 2025 (Game Jam):** Organized by the Indonesian Ministry of Creative Economy (KemenKraf) and Indonesian Game Association (AGI), competing among **799 participants** across **192 teams** from **67 universities** nationwide (**115 game submissions**).
- **Game Jam Experience:** Gimersia Inspire 2025, Gameseed 2026, and Gimersia Inspire 2026.
- **Education:** Active Undergraduate Student in **Informatics Engineering (S1 Teknik Informatika)** at **Institut Digital Ekonomi (IDE) LPKIA**, Bandung, Indonesia.

---

## Project Structure

```text
rtrw-portofolio/
├── index.html
├── app.js
├── README.md
└── assets/
    ├── audio/
    │   ├── ambient-calm.wav
    │   └── scroll-slash.wav
    ├── certificates/
    │   └── TOP 40 Sertifikat_Nurkalam Abdurrahman.pdf
    ├── hero/
    │   ├── sky-backdrop.jpg
    │   ├── mountains-far.svg
    │   ├── forest-mid.svg
    │   ├── terrace-near.svg
    │   └── cliff-foreground.svg
    └── projects/
        ├── the-7th-rtrw.png
        ├── respell-magician.png
        └── echoes-lost-dungeon.jpg
```

---

## Free Resources & Attributions

All external tools, fonts, and audio/visual references used or supported in this project are **100% free and open-source / public domain**:

| Resource | Purpose | License / Terms | Source |
| :--- | :--- | :--- | :--- |
| **Tailwind CSS (CDN)** | Utility-first responsive styling | MIT License | [tailwindcss.com](https://tailwindcss.com/) |
| **Pixelify Sans** | Pixel-art display typography | SIL Open Font License 1.1 | [Google Fonts](https://fonts.google.com/specimen/Pixelify+Sans) |
| **Space Grotesk** | Clean modern body typography | SIL Open Font License 1.1 | [Google Fonts](https://fonts.google.com/specimen/Space+Grotesk) |
| **JetBrains Mono** | Monospace technical labels & indices | SIL Open Font License 1.1 | [Google Fonts](https://fonts.google.com/specimen/JetBrains+Mono) |
| **Scroll Slash SFX (`scroll-slash.wav`)** | Crisp air-slash scroll transition sound effect | CC0 1.0 Universal (Public Domain) | Custom Synthesized (`assets/audio/scroll-slash.wav`) |
| **Calm Ambient BGM (`ambient-calm.wav`)** | Quiet, relaxing nocturnal background loop | CC0 1.0 Universal (Public Domain) | Custom Synthesized (`assets/audio/ambient-calm.wav`) |
| **Kenney Interface Sounds** *(Reference)* | Recommended CC0 UI sound packs for optional audio swaps | CC0 1.0 Universal (Public Domain) | [kenney.nl](https://kenney.nl/) |
| **OpenGameArt / Freesound** *(Reference)* | Recommended CC0 ambient & retro game audio libraries | CC0 1.0 Universal (Public Domain) | [opengameart.org](https://opengameart.org/) / [freesound.org](https://freesound.org/) |

---

## Running Locally

Simply open `index.html` in any modern web browser, or serve the root folder with any static file server (e.g., VS Code Live Server). Click `♪ OFF` in the top navigation bar to enable the ambient background music and scroll sound effects.

---

**Nurkalam Abdurrahman** — [GitHub](https://github.com/nurkalamabdurrahman)
