# Portfolio site: brief for Claude Code

This repo is Marcin Sobczak's personal portfolio, published with GitHub Pages at
https://martins9001.github.io (repo `MartinS9001/MartinS9001.github.io`, branch `main`,
served from the repo root). Every push to `main` goes live within a minute or two.

## Who it's for and what it must do
Marcin is a senior/AAA game sound designer (16 years) who also writes audio code:
JSFX and Lua tools for REAPER, VST plugins, modules for Cherry Audio Voltage Modular,
Pure Data / plugdata instruments, SuperCollider, ChucK, and neural audio (RAVE, diffusion models).

The site's job is to make a hiring manager at a creative-audio / AI-audio company
(e.g. Stability AI "Creative Technologist, Audio", ElevenLabs) think within 10 seconds:
"a professional sound designer who builds and ships tools". Positioning line:
**"AAA sound designer who turns experiments into products."**

Priorities, in order:
1. Every featured project should show something you can **see or hear** (video, audio, GIF).
2. Every featured project is **finished**: what it is, what Marcin built himself, stack, link.
3. Fewer, better projects. 3 to 6 featured; smaller things go to "Lab".
4. Fast, accessible, works on phones. No build step, no framework.

## Structure
- `index.html`: the whole page. Sections: hero, Featured work (`#work`), Lab (`#lab`),
  Shipped games (`#games`), Writing & talks (`#writing`), footer.
- `styles.css`: design tokens at the top (`:root`). Palette and fonts match Marcin's CV:
  dark ground, amber accent `#D98A2B`, Inter for text, JetBrains Mono for labels.
- `assets/`: media (video, audio, images) and the favicon.

## How to add or edit a project
Each featured project is one `<article class="card">` in `#work`. Copy an existing one.
Media goes right after the opening `<article>` tag (examples are in the HTML comment above the grid):
- Video: `<div class="media"><video src="assets/NAME.mp4" controls playsinline preload="metadata"></video></div>`
- Audio: `<div class="media"><audio src="assets/NAME.mp3" controls preload="none"></audio></div>`
- Image: `<div class="media"><img src="assets/NAME.jpg" alt="DESCRIPTION"></div>`

Media guidelines:
- Video: H.264 MP4, 1280 px wide or less, under ~15 MB per file (GitHub warns over 50 MB,
  hard limit 100 MB). Compress with ffmpeg, e.g.
  `ffmpeg -i in.mov -vf scale=1280:-2 -c:v libx264 -crf 26 -preset slow -c:a aac -b:a 128k -movflags +faststart out.mp4`.
  Longer videos: host on YouTube/Vimeo and embed or link instead.
- Audio: MP3 192 kbps or OGG is enough for web previews.
- Always write meaningful `alt` text for images.

## Facts: do not invent
Only state things Marcin has confirmed. When unsure, ask him instead of guessing.
Confirmed so far:
- Games: Metal Eden (Reikon; sound design + re-recording mix), Nobody Wants To Die (Critical Hit;
  Pixel Games Award for audio), Evil West (Flying Wild Hog), Outriders (People Can Fly),
  War Hospital (Brave Lamb; full audio ownership concept to release), Sniper: Ghost Warrior 3 (CI Games).
- Writing/talks: two Audiokinetic blog articles (weapons, mix), Wwise Up On Air speaker.
- Repos: ReaJSFX (incl. OnsetRRSampler), VSTs (SquashCompressor), DD2025_SurfingThruLatentSpaces, Processing_sketches.
- Voltage Modular modules (Java, custom DSP) sold in the Cherry Audio store under the "Weird Sh*t"
  manufacturer page: Dimensions, Perlin Noise, Rezon, Grinder. Code: VoltageModular repo.
- Touch Grain: granular PSOLA patch in plugdata with XY controls (repo `TouchGrain`).
- OnsetRRSampler is now presented as "I F* HATE SAMPLERS SAMPLER (IFHSS)".
- "Surfing Thru Latent Spaces" was a talk at Digital Dragons 2025 (RAVE + FluCoMa NMF mosaicing);
  the featured tile links to the slides on Google Drive.
- Haze: Csound / Cabbage VST (pitch shifting, reverb, distortion, two LFOs), repo `Csound/Haze`.
- Squash Compressor: C++ / JUCE feedforward compressor VST (repo `VSTs/MCompressor`).
- The RAVE tile was removed from Featured work at Marcin's request.
- Showreel embedded in the hero: YouTube `aQDyPoWvkX8`.
- CV is public at `assets/Marcin_Sobczak_CV.pdf` (Marcin chose to publish it, phone and email included).

## Open TODOs (ask Marcin for the material)
- [ ] Voltage Modular: screenshots.
- [ ] Touch Grain: 30–60 s video of playing it.
- [ ] "Surfing Thru Latent Spaces": add a talk recording if one exists.
- [ ] IFHSS: short screen capture of slicing + playing round robins.
- [ ] Stable Audio / diffusion project when ready (likely the strongest card for AI-audio roles: put it first).
- [ ] Optional: hero video loop (5–10 s, muted) or a showreel embed.
- [ ] Optional: CV as PDF in `assets/` (note: the CV contains phone and email; decide whether it should be public).
- [ ] Optional: custom domain (add a `CNAME` file + DNS records), e.g. a subdomain of glitchhackers.io.
- [ ] Optional: Open Graph image (`assets/og.png`, 1200×630) and `<meta property="og:image">`.

## Conventions
- Plain HTML + CSS. Keep it a single page unless a project clearly needs its own page
  (then create `projects/NAME.html` reusing `styles.css`).
- Keep copy short and concrete: what it is → what it does → what Marcin built → link.
- British/American spelling: keep consistent with the existing text.
- Check the page at 375 px width before pushing; no horizontal scrolling.
