# What the Freight - 3D Warehouse Prototype v0.2

This is a static website game prototype for **What the Freight**, set at the fictional retail/logistics company **Stuff, Inc.**

This version changes the game direction from the earlier top-down 2D prototype to a more immersive 3D warehouse/forklift experience.

## What is playable now

- 3D warehouse scene using browser WebGL and Three.js
- Third-person forklift driving
- Driver/near-first-person and wide camera modes
- Pallet pickup and drop-off objectives
- Glowing destination zones
- Timed levels
- Damage meter and fail results
- Coins, XP, level unlocks, and garage upgrades
- Human-style NPC coworkers
- Dialogue choices for mission advice, lore, jokes, and coworker chatter
- Random coworker walk-up events
- Procedural warehouse ambience, forklift motor sound, reverse beeps, horn, bumps, pickups, drops, and UI sounds
- Touch controls for phones/tablets
- Local browser save

## Controls

Keyboard:

- W / Arrow Up: accelerate
- S / Arrow Down: reverse/brake
- A / Arrow Left: steer left
- D / Arrow Right: steer right
- Space or E: pick up / drop pallet
- F: talk to nearby NPC
- C: switch camera
- H: horn
- Escape: pause / close dialogue

Touch controls appear automatically on touch devices.

## Important local testing note

Because this version uses ES modules and loads Three.js from a CDN, it is best tested from a local web server instead of simply double-clicking `index.html`.

From inside this folder, run one of these:

```bash
python3 -m http.server 8000
```

Then open this in your browser:

```text
http://localhost:8000
```

On Windows, if `python3` is not recognized, try:

```bash
py -m http.server 8000
```

You can also deploy the folder to GitHub Pages, Netlify, Vercel, or another static hosting service.

## Website hosting

This project is a static site. That means it does not need a paid server for the game itself.

Recommended beginner hosting path:

1. Create a GitHub account.
2. Create a new public repository.
3. Upload these files.
4. Turn on GitHub Pages for the repository.
5. Share the public Pages link.

See `DEPLOY_GITHUB_PAGES.md` for step-by-step notes.

## Saving progress

This version saves progress locally in the browser using `localStorage`.

That means:

- The same browser/device keeps the save.
- A different device will not automatically have the save.
- Clearing browser data may remove the save.

Cloud accounts can be added later with Supabase or Firebase once the game direction is locked.

## Current limitation

This is still a prototype. It does not use professional 3D art assets, rigged character animations, real recorded warehouse audio, or a backend account system yet.

The goal of this v0.2 build is to prove the immersive 3D direction: driving feel, warehouse camera, NPC dialogue, and warehouse sound atmosphere.

## File overview

```text
index.html          Main website shell
styles.css          Website and game UI styling
game3d.mjs          Three.js game logic
manifest.json       PWA metadata
sw.js               Basic service worker for hosted version
assets/icon.svg     App/site icon
```
