# Lantern Keeper

A small, atmospheric browser game about catching falling light before the night takes it away.

**Lantern Keeper** is a hand-built web experience where you walk the moonlit shallows, gather falling fireflies, dodge shadow moths, and keep your lantern alive for as long as you can.

[![Live Demo](https://img.shields.io/badge/Play-Live%20Demo-F6D77A?style=for-the-badge)](https://ruhrabin.github.io/Pixel-Perfect-Web/)
[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg?style=for-the-badge)](LICENSE)

---

## The idea

I wanted this to feel a little different from the usual browser game.

Instead of filling the screen with menus and mechanics, **Lantern Keeper** keeps the experience quiet and focused. You move through the darkness, watch the falling lights, and make split-second decisions about what to catch and what to avoid.

The game is built directly for the browser, with the visuals rendered through Canvas and the soundtrack generated in real time through Web Audio.

No backend. No account. No server-side game state.

Just a small interactive world running in your browser.

---

## Features

* **Canvas-based gameplay** with a custom 2D rendering loop
* **Three difficulty levels:** Calm, Nocturne, and Tempest
* **Combo system** that rewards consecutive catches
* **Moonrise events** that temporarily increase your gathering power
* **Shadow moths** that chase the lantern and drain its light
* **Emberdrops** that restore lantern energy
* **Pale wisps** that provide protective shields
* **Dash mechanic** for quick movement and collecting nearby light
* **Synthesized Web Audio** for gameplay and interface feedback
* **Persistent local scores** using `localStorage`
* **Chronicle system** that keeps your six best runs
* **Responsive controls** for mouse, touch, and keyboard
* **Automatic pause behavior** when the page is hidden or the game leaves the viewport
* **Responsive visual treatment** with separate desktop and mobile backgrounds

---

## How to play

Your lantern is your lifeline.

Move left and right and position yourself beneath the falling lights. Catching them increases your score and can build your chain multiplier.

At the same time, shadow moths are looking for the lantern.

Keep moving, use your dash wisely, and collect useful drops when you need them.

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

## Gameplay elements

### ✦ Common Firefly

The most common source of light.

**+10 points × current chain**

Catch fireflies consistently to increase your multiplier.

### ☾ Moonbloom

A rare drop that triggers **Moonrise**.

During Moonrise, your glow expands, the game slows slightly, and collected light is worth more.

### 🔥 Emberdrop

Not the most valuable collectible, but extremely useful when your lantern is running low.

It restores lantern energy while adding to your score.

### ◇ Pale Wisp

Collecting a wisp gives you a shield.

A shield can absorb a hit from a shadow moth.

### ◼ Shadow Moth

Moths are not worth collecting. They are hunting your lantern.

Avoid them, dash through danger when necessary, and protect your remaining light.

---

## Difficulty

The game has three different moods:

| Mode         | Description                                                   |
| ------------ | ------------------------------------------------------------- |
| **Calm**     | Slower pacing and a gentler experience                        |
| **Nocturne** | The intended balance                                          |
| **Tempest**  | Faster falling objects, more danger, and faster lantern drain |

Your selected difficulty is remembered locally in the browser.

---

## Your runs

Every completed run records its result in the browser.

The Chronicle keeps track of your best six runs, including:

* Score
* Phase reached
* Longest chain
* Difficulty
* Date of the run
* Total light gathered
* Total motes caught
* Best score

Your records stay on your device using `localStorage`.

Clearing the Chronicle removes those locally stored results.

---

## Tech stack

This project intentionally keeps the runtime simple.

**Core**

* HTML5
* CSS3
* JavaScript (ES modules)

**Graphics**

* HTML Canvas 2D API
* Custom particle effects
* Canvas-generated glow sprites
* Responsive desktop/mobile backgrounds

**Audio**

* Web Audio API
* Procedurally generated gameplay and UI sounds

**Build**

* Vite
* npm

**Deployment**

* GitHub Actions
* GitHub Pages

---

## Project structure

```text
Pixel-Perfect-Web/
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── src/
│   ├── assets/
│   │   ├── hero-desktop.jpg
│   │   └── hero-mobile.jpg
│   │
│   ├── audio.js
│   ├── game.js
│   ├── main.js
│   └── style.css
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── LICENSE
```

### What each file does

**`src/game.js`**
Contains the actual game engine: player movement, spawning, collisions, scoring, difficulty, particles, phases, lantern energy, shields, and rendering.

**`src/audio.js`**
Handles the game's synthesized audio and sound effects.

**`src/main.js`**
Connects the game engine to the interface, controls, HUD, local storage, difficulty selection, Chronicle, and page interactions.

**`src/style.css`**
Controls the visual language of the experience, including layout, typography, responsive behavior, overlays, HUD elements, and transitions.

**`src/assets/`**
Contains the visual background assets used by the game.

**`index.html`**
Defines the game's page structure, interface, overlays, HUD, navigation, guide, bestiary, and Chronicle sections.

---

## Run it locally

### 1. Clone the repository

```bash
git clone https://github.com/RuHRabin/Pixel-Perfect-Web.git
cd Pixel-Perfect-Web
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Start the development server

```bash
npm run dev
```

Vite will start a local development server and provide the URL in your terminal.

---

## Production build

Create an optimized production build with:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

The generated files are placed in the `dist/` directory.

---

## Deployment

The repository includes a GitHub Actions workflow that builds the project and deploys it to **GitHub Pages** whenever changes are pushed to the `main` branch.

You can also trigger the workflow manually from the GitHub Actions tab.

The deployment flow is:

```text
Push to main
     ↓
Install dependencies
     ↓
Build with Vite
     ↓
Upload dist/
     ↓
Deploy to GitHub Pages
```

---

## A few implementation details

There are a couple of small choices in the code that are worth pointing out.

### Responsive canvas

The game resizes with its container and takes device pixel ratio into account so the canvas remains sharp across different screens.

### Local-first progress

Scores, difficulty, and sound preferences are stored locally. There is no server keeping track of your runs.

### Automatic pause

The game pauses when the player scrolls away from the game area or when the browser tab becomes hidden. That keeps a running game from silently continuing in the background.

### Generated visual effects

Several light effects and sprites are created directly with Canvas rather than relying on a large image library.

### Lightweight audio

The sound layer is generated in the browser instead of depending on a collection of large audio files.

---

## Why this project exists

This project started from a simple idea:

**What can you build when the browser itself does most of the work?**

Canvas handles the world.
JavaScript handles the game loop.
Web Audio creates the atmosphere.
The browser remembers the player's best nights.

The result is deliberately small, but it still feels like a complete experience.

---

## Contributing

Suggestions, fixes, and improvements are welcome.

A good contribution starts with something concrete: a bug you found, a mechanic that could be improved, a performance issue, a better mobile interaction, or an idea that genuinely fits the game's atmosphere.

Before opening a pull request, please make sure the project still builds successfully with:

```bash
npm run build
```

---

## License

This project is licensed under the **Apache License 2.0**.

See the [LICENSE](LICENSE) file for the full license text.

---

## Author

Built by **[RuHRabin](https://github.com/RuHRabin)**.

> A little game about falling light, quiet water, and keeping one small flame alive.

---

<p align="center">
  <strong>🏮 Keep the lantern lit.</strong>
</p>
