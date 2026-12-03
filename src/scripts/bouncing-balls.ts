// Bouncing ball (canvas). Ported from the Fresh island: same physics, no framework.
// The canvas lives in the layout (hidden below Tailwind's `sm`), so this only
// starts on viewports >= 640px.

type RGB = readonly [number, number, number];

function start(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  canvas.width = globalThis.innerWidth;
  canvas.height = globalThis.innerHeight;

  const ball = {
    x: 100, // canvas.width / 3,
    y: 200,
    vx: 0,
    vy: 0,
    r: 30,
    op: 0.95,
    dragging: false,
  };

  // `rgb` is the normal color, `orange` is the long-press color (Catppuccin "peach").
  const palettes: Record<string, { rgb: RGB; orange: RGB; stroke: string }> = {
    "catppuccin-macchiato": {
      rgb: [138, 173, 244], // #8aadf4 blue
      orange: [245, 169, 127], // #f5a97f peach
      stroke: "#181926",
    },
    "catppuccin-latte": {
      rgb: [30, 102, 245], // #1e66f5 blue
      orange: [254, 100, 11], // #fe640b peach
      stroke: "#eff1f5",
    },
  };

  let palette = palettes["catppuccin-macchiato"];

  function syncPalette() {
    const t = document.documentElement.dataset.theme ?? "";
    palette = palettes[t] ?? palettes["catppuccin-macchiato"];
  }

  syncPalette();
  new MutationObserver(syncPalette).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  // ---------- Long-press color effect ----------
  const HOLD_TO_TRIGGER_MS = 2500; // hold the ball this long to trigger
  const FADE_IN_MS = 100; // blue -> orange transition
  const ORANGE_HOLD_MS = 10000; // stay orange
  const FADE_OUT_MS = 5000; // orange -> blue

  // mix: 0 = fully blue, 1 = fully orange
  let mix = 0;
  let phase: "idle" | "in" | "hold" | "out" = "idle";
  let phaseStart = 0;
  let phaseStartMix = 0;
  let holdTimer: ReturnType<typeof setTimeout> | undefined;

  function setPhase(p: typeof phase) {
    phase = p;
    phaseStart = performance.now();
    phaseStartMix = mix;
  }

  function updateMix(now: number) {
    const elapsed = now - phaseStart;
    if (phase === "in") {
      const t = Math.min(1, elapsed / FADE_IN_MS);
      mix = phaseStartMix + (1 - phaseStartMix) * t;
      if (t >= 1) setPhase("hold");
    } else if (phase === "hold") {
      mix = 1;
      if (elapsed >= ORANGE_HOLD_MS) setPhase("out");
    } else if (phase === "out") {
      const t = Math.min(1, elapsed / FADE_OUT_MS);
      mix = phaseStartMix * (1 - t);
      if (t >= 1) {
        mix = 0;
        phase = "idle";
      }
    }
  }

  function currentRgb(): string {
    const [r1, g1, b1] = palette.rgb;
    const [r2, g2, b2] = palette.orange;
    const r = Math.round(r1 + (r2 - r1) * mix);
    const g = Math.round(g1 + (g2 - g1) * mix);
    const b = Math.round(b1 + (b2 - b1) * mix);
    return `${r}, ${g}, ${b}`;
  }

  const gravity = 1.5;
  const bounce = 0.5;
  const friction = 0.999;
  const floor_friction = 0.85;

  let lastMouse = { x: 0, y: 0 };
  let lastTime = 0;

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    updateMix(performance.now());

    if (!ball.dragging) {
      ball.vy += gravity;
      ball.vx *= friction;
      if (ball.y + ball.r >= canvas.height) {
        ball.vx *= floor_friction;
      }
    }

    ball.x += ball.vx;
    ball.y += ball.vy;

    // Floor
    if (ball.y + ball.r > canvas.height) {
      ball.y = canvas.height - ball.r;
      ball.vy *= -bounce;
    }

    // Walls
    if (ball.x - ball.r < 0) {
      ball.x = ball.r;
      ball.vx *= -bounce;
    }

    if (ball.x + ball.r > canvas.width) {
      ball.x = canvas.width - ball.r;
      ball.vx *= -bounce;
    }

    // Draw
    ctx.save();

    // ---------- Crisp Core (slightly smaller) ----------
    ctx.filter = "none";
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.r - 1, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${currentRgb()}, ${ball.op})`;
    ctx.fill();

    // ---------- Stroke (perfectly aligned) ----------
    ctx.lineWidth = 2;
    ctx.strokeStyle = palette.stroke;
    ctx.stroke();

    ctx.restore();

    requestAnimationFrame(animate);
  }

  function getMouse(e: MouseEvent) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }

  function onDown(e: MouseEvent) {
    const { x, y } = getMouse(e);
    const dx = x - ball.x;
    const dy = y - ball.y;

    if (dx * dx + dy * dy < 8 * ball.r * ball.r) {
      ball.dragging = true;
      e.preventDefault();
      ball.vx = 0;
      ball.vy = 0;
      ball.r *= 0.85;
      ball.op *= 0.8;
      lastMouse = { x, y };
      lastTime = performance.now();

      // Start the long-press timer. Releasing before it fires cancels it.
      clearTimeout(holdTimer);
      holdTimer = setTimeout(() => {
        if (ball.dragging) setPhase("in");
      }, HOLD_TO_TRIGGER_MS);
    }
  }

  function onMove(e: MouseEvent) {
    if (!ball.dragging) return;

    const { x, y } = getMouse(e);
    const now = performance.now();
    const dt = (now - lastTime) / (16 / 6); // normalize to ~60fps

    ball.vx = 0.95 * (x - lastMouse.x) / dt;
    ball.vy = 0.95 * (y - lastMouse.y) / dt;

    ball.x = x;
    ball.y = y;

    lastMouse = { x, y };
    lastTime = now;
  }

  function onUp() {
    if (ball.dragging) {
      ball.r /= 0.85;
      ball.op /= 0.8;
    }
    ball.dragging = false;
    clearTimeout(holdTimer);
  }

  globalThis.addEventListener("mousedown", onDown);
  globalThis.addEventListener("mousemove", onMove);
  globalThis.addEventListener("mouseup", onUp);

  animate();
}

const canvas = document.getElementById('bouncing-balls') as HTMLCanvasElement | null;
const ctx = canvas?.getContext('2d');

if (canvas && ctx) {
  const mq = matchMedia('(min-width: 640px)');
  if (mq.matches) start(canvas, ctx);
  else mq.addEventListener('change', () => start(canvas, ctx), { once: true });
}
