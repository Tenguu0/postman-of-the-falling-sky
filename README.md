# POSTMAN OF THE FALLING SKY

A tiny courier truck drives a ring road in the sky. Flip gravity, drive the
ceiling, dodge crates, collect stars, carry the warm package, and deliver the
little sun home.

Built 1 Jan 2027 on Zulfan's order (concept chosen from the "di luar nalar"
blueprint). Live preview: https://tenguu0.github.io/postman-of-the-falling-sky/
(GitHub Pages, repo Tenguu0/postman-of-the-falling-sky). Not submitted to any
jam until Zulfan says gas.

## Play (local preview)

```bash
cd ~/workspace/games/postman-of-the-falling-sky
python3 -m http.server 8931
# open http://127.0.0.1:8931/  (landscape; phone: turn sideways)
```

## Style

Cartoon 3D (chosen by Zulfan 1 Jan 2027 23:35 WIB from
`~/workspace/games/model-3d-preview/cartoon-3d.png`): cel-shaded
MeshToonMaterial with a 4-band gradient map, indigo inverted-hull outline,
cool rim light, chibi cream/orange truck. Dense sky world (floating islands,
trees, houses, clouds, fences, lamps, balloons, NPC postmen, particles)
built with InstancedMesh props for phone FPS. Skills: `game-3d-style-router`
+ `reel-skills-cartoon-3d`. QC: `qc/cartoon-qc-side-by-side.png`.

Or open `index.html` directly in a browser — everything is local
(Three.js r128 vendored in `assets/`, MIT).

## How to play

- **◀ ▶ / A D / arrow keys** — steer
- **FLIP button / Space** — flip gravity between floor road and ceiling road
- Gaps end one road: flip before you fall. Crates cost a heart.
- Pick up the glowing package mid-route, reach the 🏁 gate.
- Seals per route: 🏅 finish · ⏱ fast · 💛 no damage (arriving without the
  package loses one). Stars buy upgrades, seals unlock paint, each route
  drops a biome material and one mystery letter (8 total).

## What's inside

- Logo → loading → prologue (tap-through, skippable by tapping) → minimal
  lobby (DELIVER / GARAGE / SETTINGS) → gameplay, fullscreen landscape.
- 8 routes: Snow Ring, Neon City, Whale Desert, Undersea Road, Mushroom
  Forest, Skyline City, Volcano Ring, Moon Ring — each with its own
  sky/fog/road palette, material, letter, and more gaps/obstacles.
- Resources: ⭐ stars, 🏅 seals, 🎒 8 biome materials, 💌 8 mystery letters,
  6 upgrades × 3 levels (engine/magnet/armor/tires/tank/horn), 5 paints.
  Lobby always shows the next target ("X more ⭐ for …").
- One character: the courier truck (headlight eyes, antenna, smile, package
  that grows when carried). No humans.
- Procedural WebAudio SFX + lo-fi music + engine loop (`audio.js`), no
  external audio files. Save in localStorage.

## Files

- `index.html` — engine + gameplay + UI (Three.js)
- `routes.js` — routes/upgrades/letters/paints data
- `audio.js` — procedural SFX/music/engine
- `assets/three.min.js` — Three.js r128 (MIT, vendored)
- `assets/cover.png` 1200×630, `assets/icon.png` 512×512

## QC done / honest gaps

- `node --check` passes for main script, `routes.js`, `audio.js`.
- Local server smoke test: index/three/routes/audio/cover all HTTP 200.
- Cover visually checked (title readable, city below + sky above).
- Headless Chromium screenshots verified: `qc/lobby.png`,
  `qc/gameplay.png` (Neon City), `qc/gameplay-snow.png` (Snow Ring) —
  lobby/HUD/FLIP button/truck/ceiling road all render, no console errors
  beyond a SwiftShader ReadPixels performance note.
- NOT yet verified on a real phone: handling feel, FPS on realme C53, and
  ceiling-camera comfort still need Zulfan's hands.
- Route length ~35–100 s each (full run ≈ 8–12 min), shorter than the
  30-minute game-jam target in the blueprint; expand route length/events
  before any jam submit. Asmongold jam eligibility for Indonesia still
  unconfirmed — do not submit until verified + Zulfan gas.

## Polish pass 2 Jan 2027 (Zulfan: aset dibagusin + bug nembus pembatas)

- **Barrier collision fixed**: old clamp `ROAD_W/2-1.3 = 4.2` let the truck
  body (half-width ~1.7 + yaw swing) sink ~0.8 into the fence. Centre now
  clamps to `maxTruckX(steer)` = barrier inner face (4.89) minus the
  yaw-aware body extent, max |x| ≈ 2.92 at full lock, body edge 4.85 < 4.89.
  Scraping gives a bounce + one warning toast + slight speed loss, no damage.
  The barrier is now readable: red/white curb blocks along both edges of
  floor and ceiling roads, plus edge lines and lane dashes.
- **Truck detail**: driver arm on wheel, passenger waving arm, window shine,
  side stripe/door outlines/handles, license plate, mudflaps, roof rack,
  headlight glow cones, tail glow, exhaust puffs, whitewall rings + spokes.
- **World detail**: start arch, ringed planet + moon, 6 flapping birds,
  house chimneys, hanging vines under the ceiling road, grass tufts,
  star glow rings, obstacle warning lights + striped bases, package light
  beam, finish-gate confetti, vignette overlay, speedometer pill.
- **Bug fixes**: mid-flip re-flip no longer teleports (flipFrom), star/sun
  bob no longer accumulates drift, and instanced props are chunked by z
  with manual distance toggling — Three r128 culls InstancedMesh by the
  origin sphere, so whole-route instanced props would have vanished once
  the camera passed z=0; chunking also cuts drawn triangles on phones.
- QC: `qc/lobby-cartoon-v2.png`, `qc/gameplay-barrier-right.png`,
  `qc/gameplay-barrier-left.png`, `qc/gameplay-cartoon-v2.png`,
  `qc/preview-gameplay-cartoon-v2.mp4` + contact sheet. Headless capture is
  frame-stepped (SwiftShader, low quality, silent); real-phone FPS on the
  realme C53 still unverified. Not deployed/submitted.

## Layout + poster pass 2 Jan 2027 (Zulfan: bawah kota, atas langit; font premium)

- **City below, sky above — always.** The floor road is an elevated city
  road: upright buildings with lit windows, houses, park trees, sidewalks
  and support pillars spread out below it. The ceiling road is a sky road:
  cloud-white slab, cloud puffs, balloons, birds, sun/planet and stars
  above; nothing hangs down from it. Inverted islands/houses/vines removed.
- **Camera never rolls.** On the sky road the truck drives upside-down at
  the top of the screen with the city far below, so the bottom of the
  screen is always city and the top is always sky (also keeps steering
  left/right consistent on both roads).
- Route 6 renamed Upside-Down City -> **Skyline City** (save id unchanged).
- **Premium fonts**: Luckiest Guy (Apache-2.0) for the super-premium title,
  buttons and headings; Fredoka (OFL) for body/HUD. Both vendored in
  `assets/fonts/`, loaded via @font-face. Title uses a gold gradient with
  bevel/drop-shadow layers in-game.
- **Poster** `assets/cover.png` rebuilt from a real 3D gameplay frame
  (`?poster=1` hook, Neon City): city below, sky above, custom arced
  Luckiest Guy title with gold gradient, purple bevel outline, gloss and
  sparkles — not a template. Icon rebuilt from the same frame.
- QC: `qc/gameplay-city-below.png`, `qc/gameplay-sky-above.png`,
  `qc/lobby-city-sky.png`, `qc/poster-cover.png`. Headless SwiftShader
  screenshots, no console errors beyond the ReadPixels performance note;
  real-phone FPS on the realme C53 still unverified.

## Polish pass 2 Jan 2027 siang (Zulfan: jalan ketutupan truck, flip, obstacle, nitro, kamera)

Research allocated from endless/gravity runners (Subway Surfers, Temple Run,
Gravity Runner): coin/star lines, magnet, shield (hoverboard-style one-crash
save), x2 multiplier, boost, near-miss combo, patterned obstacle rows that
always leave a free lane, and power-ups that change how you move.

- **Road readable**: camera higher + further back (z+15), truck scaled 0.86,
  gold lane dashes, wider centre stripe/edge lines, direction arrows on both
  roads, red warning rings under every obstacle, blue sky-road slab.
- **Flip turns the world over**: camera rolls with the flip (up vector
  rotates 180), so after flipping the sky road is BELOW the truck on screen,
  the city is above, and the truck stays upright — top becomes bottom,
  bottom becomes top. Steering is inverted internally on the sky road so
  screen-left/right stay honest. Gravity pill HUD: CITY ROAD / SKY ROAD.
- **Cinematic camera, clamped readable**: opening crane swoop (1.5 s),
  FOV widens with speed + nitro, gentle sway, steer look-ahead, crash /
  near-miss shake. No roll except the flip itself.
- **Obstacles 8 kinds, ~2x counts** (routes.js 20-66): barrel, crate, cone,
  striped barrier, rolling barrel (crosses lanes), oil slick (steering
  slides, no heart loss), roadblock, scaffold. Patterned rows of 1-2 with
  a guaranteed free lane, on floor and sky roads.
- **Nitro + support elements**: nitro meter (stars/boost pads refill, hold
  SHIFT/N or NITRO button, exhaust flames, FOV kick), boost pads, and
  pickups — nitro canister, star magnet, shield bubble, x2 stars, +1 heart.
  Near-miss combo fills nitro, +5 stars every x5. Star lines/arcs of 5.
- Premium fonts unchanged (Luckiest Guy title/buttons, Fredoka HUD),
  Cartoon 3D toon shading + outlines unchanged.
- QC: node --check OK; headless Chromium screenshots
  `qc/polish-lobby.png`, `qc/polish-gameplay-floor.png`,
  `qc/polish-gameplay-flipped.png`, `qc/polish-gameplay-route6.png`
  (nitro verified: speed/FOV up, meter drains), no console/page errors.
  Real-phone FPS/feel on realme C53 still unverified.
