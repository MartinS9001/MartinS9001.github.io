/* The ProcessA003 fold, drawn live behind the showreel and intro.
   One triangle, 116 copies, each turned, drifted and faded a little: only straight lines.
   The pointer bends the recipe itself, not the finished picture:
     left / right  rotation per copy, which opens and closes the fold
     up / down     drift per copy, which stretches it
     movement      a little more ink, which settles again
   Near and over the reel the lines dim, so the video keeps the spotlight.
   Touch screens get one still drawing that CSS slides on scroll (.fold.drift in styles.css).
   Never redraw on scroll: it makes phones stutter. Nothing runs while nothing changes. */
(() => {
  const box = document.querySelector(".fold");
  const canvas = box && box.querySelector("canvas");
  const reel = document.querySelector(".reel");
  const ctx = canvas && canvas.getContext("2d");
  if (!ctx) return;

  // some touch phones claim to hover, so ask for a precise pointer too
  const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!mouse) box.classList.add("drift");

  const COPIES = 116;
  const EASE_MS = 420;            // higher = slower, more patient
  const DIM = 0.4;                // ink left while the pointer is on the reel
  const UNDER_TEXT = 0.58;        // line strength behind the intro; higher than 0.6 hurts readability
  const now = { x: 0, y: 0, energy: 0, light: 1 };
  const goal = { x: 0, y: 0, energy: 0, light: 1 };
  let w = 0, h = 0, stage = 0, frame = 0, last = 0, px = null, py = null;

  function draw() {
    const phone = w < 720;
    const scale = Math.max(phone ? stage / 620 : w / 760, stage / 560, h / 690);   // h: long enough to reach the divider
    const left = w * (phone ? 0.8 : 0.7), top = stage * 0.03;      // where the tip of the fold sits
    const step = (Math.PI / 1376) * (1 + 0.5 * now.x);
    const dx = 2 + 1.5 * now.x, dy = -6 * (1 + 0.55 * now.y);
    const start = Math.PI / 2 + 0.03 * now.x;
    const ink = (0.8 + 0.5 * now.energy) * now.light * (phone ? 0.6 : 1);   // phones: lines pass behind the name

    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#346286";
    for (let i = 0; i < COPIES; i++) {
      const c = Math.cos(start + i * step), s = Math.sin(start + i * step);
      const x = 600 + i * dx, y = 600 + i * dy;
      const at = (a, b) => [left + (674 + a * c - b * s) * scale, top + (-260 + a * s + b * c) * scale];
      ctx.globalAlpha = Math.min(1, ((127 - i) / 255) * ink);
      ctx.beginPath();
      ctx.moveTo(...at(x, y));
      ctx.lineTo(...at(425, 584));
      ctx.lineTo(...at(x + 425, y + 584));
      ctx.closePath();
      ctx.stroke();
    }

    // thin the lines out between the reel and the intro, so the dark crease never fights the text
    const thin = ctx.createLinearGradient(0, stage - 56, 0, stage + 4);
    thin.addColorStop(0, "rgba(0,0,0,0)");
    thin.addColorStop(1, `rgba(0,0,0,${1 - UNDER_TEXT})`);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = thin;
    ctx.fillRect(0, stage - 56, w, h);
    ctx.globalCompositeOperation = "source-over";
  }

  function tick(t) {
    const dt = Math.min(50, t - last || 16);
    last = t;
    goal.energy *= Math.exp(-dt / 500);
    const k = 1 - Math.exp(-dt / EASE_MS);
    let moving = goal.energy > 0.01;
    for (const key in now) {
      now[key] += (goal[key] - now[key]) * k;
      if (Math.abs(goal[key] - now[key]) > 0.002) moving = true;
    }
    draw();
    frame = moving ? requestAnimationFrame(tick) : 0;
  }
  function wake() {
    if (!frame) { last = 0; frame = requestAnimationFrame(tick); }
  }

  function resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    stage = reel.getBoundingClientRect().bottom - box.getBoundingClientRect().top + 56;   // size the fold to the reel
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;   // still figure

  if (mouse) {
    addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch" || scrollY > canvas.offsetHeight) return;   // a finger, or off screen
      goal.x = (e.clientX / innerWidth) * 2 - 1;
      goal.y = (e.clientY / innerHeight) * 2 - 1;
      if (px !== null) goal.energy = Math.min(1, goal.energy + Math.hypot(e.clientX - px, e.clientY - py) / 500);
      px = e.clientX;
      py = e.clientY;
      // the embedded player swallows pointer events, so dim on the way in, over the last 90 px
      const r = reel.getBoundingClientRect();
      const gap = Math.hypot(Math.max(r.left - px, 0, px - r.right), Math.max(r.top - py, 0, py - r.bottom));
      goal.light = DIM + (1 - DIM) * Math.min(1, gap / 90);
      wake();
    }, { passive: true });
    const dim = () => { goal.light = DIM; goal.energy = 0; wake(); };
    reel.addEventListener("pointerenter", dim);
    document.documentElement.addEventListener("pointerleave", dim);     // a fast jump straight into the player
  }
})();
