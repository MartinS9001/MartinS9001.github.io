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
- `styles.css`: design tokens at the top (`:root`). The look is the Weird Sh*t identity
  (private repo `WEIRD_SH-T_Workflows`, `brand/`), shared with the `_WS` versions of Marcin's CV. See "Style" below.
- `fold.js`: the interactive line figure behind the showreel (small, no dependencies; the only script).
  On touch screens it draws once and CSS slides it (`.fold.drift`); never redraw it on scroll, phones stutter.
- `assets/`: media (video, audio, images) and the favicon.

## Style
- Colours: paper `#C2C0C2`, ink `#1A1A1E`, deep `#24323E`, signal blue `#346286`. Text is ink or deep only;
  signal is for lines. No second accent, glow, shadow, gradient or rounded corners.
- Three voices: Inter Light for names and headings, Times italic for ideas (tagline, asides, credits),
  JetBrains Mono for labels and links. Paragraphs stay upright Inter so they read easily.
- Zones are separated by one hairline, not boxes. Only things you can click get an ink border.
- One line figure: the ProcessA003 fold, drawn live by `fold.js` behind the hero, down to the
  "Featured work" divider, and bent by the mouse.
  The showreel is the spotlight: the figure stays quieter than the video, dims while the pointer is over it,
  and stands still for visitors who prefer reduced motion.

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
  winner, Pixel Awards Europe 2025, Best Audio), Evil West (Flying Wild Hog), Outriders (People Can Fly),
  War Hospital (Brave Lamb; full audio ownership concept to release), Sniper: Ghost Warrior 3 (CI Games),
  Valor Mortis (One More Level; senior sound designer, released 10.2026),
  Tainted Grail: The Fall of Avalon (Awaken Realms; contract, additional creatures and enemies, released 05.2025).
- Writing/talks: three Audiokinetic blog articles (Metal Eden weapons, Metal Eden mix, Valor Mortis firearms and creature vocals), Wwise Up On Air speaker.
- Repos: ReaJSFX (incl. OnsetRRSampler), VSTs (SquashCompressor), DD2025_SurfingThruLatentSpaces, SquaresInTheGarden.
- Voltage Modular modules (Java, custom DSP) sold in the Cherry Audio store under the "Weird Sh*t"
  manufacturer page: Dimensions, Perlin Noise, Rezon, Grinder. Code: VoltageModular repo.
- Touch Grain: granular PSOLA patch in plugdata with XY controls (repo `TouchGrain`).
- OnsetRRSampler is now presented as "I F* HATE SAMPLERS SAMPLER (IFHSS)".
- "Surfing Thru Latent Spaces" was a talk at Digital Dragons 2025 (RAVE + FluCoMa NMF mosaicing);
  the featured tile links to the slides on Google Drive.
- Haze: Csound / Cabbage VST (pitch shifting, reverb, distortion, two LFOs), repo `Csound/Haze`.
- Squash Compressor: C++ / JUCE feedforward compressor VST (repo `VSTs/MCompressor`).
- WS Cinematic Glitch LoRA: Stable Audio 3 (SA3-Medium) LoRA trained on Marcin's own data set with Underfit by Dadabots;
  the data set includes sounds from the Cinematic Glitch library (Gumroad: TR-505 through analog pedals and plugins).
  MIT, on Hugging Face; video `G2vadGpuzAg`. It is the lead project (`<article class="card lead">`, full width, video beside text).
- Squares in the Garden: live gallery of Marcin's Processing sketches (repo `SquaresInTheGarden`, own GitHub Pages site).
  Always the last featured project, full width like the lead. It replaced the Lab link to `Processing_sketches` (Marcin's request; do not link that repo).
- The RAVE tile was removed from Featured work at Marcin's request.
- Showreel embedded in the hero: YouTube `aQDyPoWvkX8`.
- CV is public at `assets/Marcin_Sobczak_CV.pdf` with the email but never the phone number (Marcin's decision).
  Built with `python build_ws.py --web` in the CV folder; do not copy another CV PDF here.

## Open TODOs (ask Marcin for the material)
- [ ] Voltage Modular: screenshots.
- [ ] Touch Grain: 30–60 s video of playing it.
- [ ] "Surfing Thru Latent Spaces": add a talk recording if one exists.
- [ ] IFHSS: short screen capture of slicing + playing round robins.
- [x] Stable Audio / diffusion project: added as the lead project.
- [ ] Optional: hero video loop (5–10 s, muted) or a showreel embed.
- [ ] Optional: CV as PDF in `assets/` (note: the CV contains phone and email; decide whether it should be public).
- [ ] Optional: custom domain (add a `CNAME` file + DNS records), e.g. a subdomain of glitchhackers.io.
- [ ] Optional: Open Graph image (`assets/og.png`, 1200×630) and `<meta property="og:image">`.

## Conventions
- Plain HTML + CSS, plus `fold.js`. Keep it a single page unless a project clearly needs its own page
  (then create `projects/NAME.html` reusing `styles.css`).
- Keep copy short and concrete: what it is → what it does → what Marcin built → link.
- British/American spelling: keep consistent with the existing text.
- Check the page at 375 px width before pushing; no horizontal scrolling.
