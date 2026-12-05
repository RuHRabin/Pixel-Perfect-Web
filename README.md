# 🏮 Lantern Keeper

**Catch falling light before the night takes it.**

Lantern Keeper is a quiet, atmospheric browser game. Walk the moonlit shallows, gather drifting fireflies, slip past shadow moths, and keep your lantern burning for as long as you can.

**[Play Lantern Keeper in your browser](https://ruhrbin.site/Pixel-Perfect-Web/)** · [License: Apache 2.0](LICENSE)

![Lantern Keeper title screen: a moonlit night scene with the game title and Calm, Nocturne and Tempest difficulty buttons](.github/preview.webp)

> **No backend. No account. No server-side game state.**
> Just a small world running entirely in your browser.

---

## About

Most browser games throw menus and mechanics at you. Lantern Keeper does the opposite: it stays calm and focused. You move through the dark, watch the lights fall, and make split-second choices about what to catch and what to avoid.

Everything is built straight for the browser. Canvas draws the world, JavaScript runs the game loop, and Web Audio generates the soundtrack in real time.

---

## Features

- **Canvas gameplay** with a custom 2D rendering loop
- **Three difficulty levels:** Calm, Nocturne, and Tempest
- **Combo system** that rewards consecutive catches
- **Moonrise events** that temporarily boost your gathering power
- **Shadow moths** that hunt your lantern and drain its light
- **Emberdrops** that restore lantern energy
- **Pale wisps** that grant protective shields
- **Dash mechanic** for quick escapes and collecting nearby light
- **Synthesized audio** for gameplay and UI feedback (Web Audio)
- **Chronicle** that keeps your six best runs, saved with `localStorage`
- **Mouse, touch, and keyboard controls**
- **Auto-pause** when the tab is hidden or the game scrolls out of view
- **Separate desktop and mobile backgrounds**

---

## How to play

Your lantern is your lifeline. Slide left and right beneath the falling lights to collect them, build your chain multiplier, and raise your score. Meanwhile, shadow moths are closing in. Keep moving, time your dash, and grab useful drops when your light runs low.

### Controls

| Action       | Keyboard    | Mouse / Touch                      |
| ------------ | ----------- | ---------------------------------- |
| Move left    | `←` / `A`   | Move pointer left / touch control  |
| Move right   | `→` / `D`   | Move pointer right / touch control |
| Dash         | `Space`     | Dash button                        |
| Pause        | `P` / `Esc` | Pause button                       |
| Restart      | `R`         | Restart button                     |
| Toggle sound | `M`         | Sound button                       |

---

## What falls from the sky

| Item | Name | Effect |
| ---- | ---- | ------ |
| ✦ | **Common Firefly** | **+10 points × current chain.** Catch them back to back to grow your multiplier. |
| ☾ | **Moonbloom** | A rare drop that triggers **Moonrise**: your glow expands, time slows slightly, and collected light is worth more. |
| 🔥 | **Emberdrop** | Restores lantern energy and adds to your score. Not the most valuable, but a lifesaver when you're running low. |
| ◇ | **Pale Wisp** | Grants a shield that absorbs one hit from a shadow moth. |
| ◼ | **Shadow Moth** | Not a collectible. It hunts your lantern. Dodge it, or dash through when you must. |

---

## Difficulty

| Mode | Feel |
| ---- | ---- |
| **Calm** | Slower pacing, gentler experience |
| **Nocturne** | The intended balance |
| **Tempest** | Faster drops, more danger, faster lantern drain |

Your chosen difficulty is remembered in your browser.

---

## The Chronicle

Every completed run is saved locally. The Chronicle keeps your best six runs and shows:

- Score and best score
- Phase reached
- Longest chain
- Difficulty
- Date of the run
- Total light gathered
- Total motes caught

Records live only on your device. Clearing the Chronicle deletes them.

---

## Tech stack

| Layer | Tools |
| ----- | ----- |
| Core | HTML5, CSS3, JavaScript (ES modules) |
| Graphics | Canvas 2D API, custom particles, Canvas-generated glow sprites |
| Audio | Web Audio API, procedurally generated sounds |
| Build | Vite, npm |
| Deployment | GitHub Actions, GitHub Pages |

---

## Project structure

```text
Pixel-Perfect-Web/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── src/
│   ├── assets/
│   │   ├── hero-desktop.jpg
│   │   └── hero-mobile.jpg
│   ├── audio.js
│   ├── game.js
│   ├── main.js
│   └── style.css
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── LICENSE
```

| File | Role |
| ---- | ---- |
| `src/game.js` | Game engine: movement, spawning, collisions, scoring, difficulty, particles, phases, lantern energy, shields, rendering |
| `src/audio.js` | Synthesized sound effects and music |
| `src/main.js` | Glue code: controls, HUD, local storage, difficulty selection, Chronicle, page interactions |
| `src/style.css` | Layout, typography, responsive behavior, overlays, HUD, transitions |
| `src/assets/` | Background images |
| `index.html` | Page structure: interface, overlays, HUD, navigation, guide, bestiary, Chronicle |

---

## Run it locally

```bash
# 1. Clone
git clone https://github.com/RuHRabin/Pixel-Perfect-Web.git
cd Pixel-Perfect-Web

# 2. Install dependencies
npm ci

# 3. Start the dev server
npm run dev
```

Vite prints the local URL in your terminal.

### Production build

```bash
npm run build     # outputs to dist/
npm run preview   # preview the build locally
```

---

## Deployment

A GitHub Actions workflow builds the project and deploys it to **GitHub Pages** on every push to `main`. You can also run it manually from the Actions tab.

```text
Push to main → Install dependencies → Build with Vite → Upload dist/ → Deploy to GitHub Pages
```

---

## Implementation notes

- **Responsive canvas:** the game resizes with its container and accounts for device pixel ratio, so it stays sharp on every screen.
- **Local-first progress:** scores, difficulty, and sound preferences are stored in `localStorage`. Nothing is sent to a server.
- **Automatic pause:** the game pauses when you scroll away or switch tabs, so it never runs unseen in the background.
- **Generated visuals:** glow sprites and light effects are drawn with Canvas instead of a large image library.
- **Lightweight audio:** sounds are synthesized in the browser, so there are no heavy audio files to download.

---

## Why this exists

*What can you build when the browser itself does most of the work?*

Canvas handles the world. JavaScript handles the game loop. Web Audio creates the atmosphere. The browser remembers your best nights. The result is small on purpose, but it feels complete.

---

## Contributors

Lantern Keeper is built by:

| Contributor | Role |
| ----------- | ---- |
| [**Rakib Ul Hasan Rabin**](https://ruhrbin.site) ([@RuHRabin](https://github.com/RuHRabin)) | Creator and maintainer |
| [**Claude**](https://claude.ai) (Anthropic) | AI assistant: README rewrite and documentation |

Want to help? Good contributions start with something concrete: a bug, a mechanic that could be better, a performance issue, a nicer mobile interaction, or an idea that fits the game's atmosphere.

Before opening a pull request, make sure the project still builds:

```bash
npm run build
```

---

## Author

Made by **Rakib Ul Hasan Rabin** ([ruhrbin.site](https://ruhrbin.site), [@RuHRabin](https://x.com/RuHRabin)). Want a small browser game or an interactive page like this? See the [services](https://ruhrbin.site/#services).

---

## License

Licensed under the **Apache License 2.0**. See [LICENSE](LICENSE) for details.

---

<p align="center">
  <em>A little game about falling light, quiet water, and keeping one small flame alive.</em><br><br>
  <strong>🏮 Keep the lantern lit.</strong>
</p>
