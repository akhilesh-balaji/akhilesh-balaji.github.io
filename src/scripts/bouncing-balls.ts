// Bouncing ball (canvas), purely functional.
//
//  * Every piece of state is an immutable value.
//  * Every state transition is a pure function.
//  * Control flow is expressed with recursion schemes: catamorphisms (folds /
//    eliminators over sum types and lists) to consume data, and an anamorphism
//    (unfold) to produce the stream of frames. No loops, no mutation.
//  * Two state machines: the drag machine (free | held) and the colour machine
//    (idle -> fadeIn -> hold -> fadeOut -> idle).
//  * The only impurity lives in the "edge" section at the bottom: DOM events,
//    timers, requestAnimationFrame and the canvas interpreter.
//
// The canvas lives in the layout (hidden below Tailwind's `sm`), so this only
// starts on viewports >= 640px.

type RGB = readonly [number, number, number];
type Palette = { readonly rgb: RGB; readonly orange: RGB; readonly stroke: string };

// ---------------------------------------------------------------------------
// Recursion schemes
// ---------------------------------------------------------------------------

type Tagged = { readonly tag: string };

/** One handler per constructor of the sum type `T`. */
type Algebra<T extends Tagged, R> = {
  readonly [K in T["tag"]]: (v: Extract<T, { tag: K }>) => R;
};

/** Catamorphism over a sum type: collapses a tagged value with an algebra. */
const cata =
  <T extends Tagged, R>(alg: Algebra<T, R>) =>
  (v: T): R =>
    (alg[v.tag as T["tag"]] as unknown as (v: T) => R)(v);

/** Catamorphism over a list (left fold), by structural recursion. */
const foldl = <A, B>(f: (acc: B, a: A) => B, z: B, xs: readonly A[], i = 0): B =>
  i >= xs.length ? z : foldl(f, f(z, xs[i]), xs, i + 1);

/** Thread a value through a list of endomorphisms. */
const pipe = <A>(a: A, ...fs: ReadonlyArray<(a: A) => A>): A =>
  foldl((acc: A, f: (a: A) => A) => f(acc), a, fs);

/**
 * A Moore machine: an observable output plus a way to feed it the next input.
 * It is the (lazy, infinite) greatest fixed point of  X = O x (I -> X).
 */
type Machine<I, O> = { readonly out: O; readonly next: (input: I) => Machine<I, O> };

/**
 * Anamorphism: unfold a seed state into a Machine.
 * `observe` is the output coalgebra, `step` is the transition coalgebra.
 */
const ana = <S, I, O>(observe: (s: S) => O, step: (s: S, i: I) => S) => {
  const unfold = (s: S): Machine<I, O> => ({ out: observe(s), next: (i) => unfold(step(s, i)) });
  return unfold;
};

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

// `rgb` is the normal color, `orange` is the long-press color (Catppuccin "peach").
const DEFAULT_THEME = "catppuccin-macchiato";
const palettes: Readonly<Record<string, Palette>> = {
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
const paletteFor = (theme: string): Palette => palettes[theme] ?? palettes[DEFAULT_THEME];

const HOLD_TO_TRIGGER_MS = 2500; // hold the ball this long to trigger
const FADE_IN_MS = 300; // blue -> orange transition
const ORANGE_HOLD_MS = 10000; // stay orange
const FADE_OUT_MS = 5000; // orange -> blue

const GRAVITY = 1.5;
const BOUNCE = 0.5;
const FRICTION = 0.999;
const FLOOR_FRICTION = 0.85;

// ---------------------------------------------------------------------------
// Colour state machine
//
//   idle --trigger--> fadeIn --(100ms)--> hold --(10s)--> fadeOut --(5s)--> idle
//   (trigger is accepted in every state and restarts fadeIn from the current mix)
//
// mix: 0 = fully blue, 1 = fully orange
// ---------------------------------------------------------------------------

type Phase =
  | { readonly tag: "idle" }
  | { readonly tag: "fadeIn"; readonly start: number; readonly from: number }
  | { readonly tag: "hold"; readonly start: number }
  | { readonly tag: "fadeOut"; readonly start: number; readonly from: number };

type Color = { readonly phase: Phase; readonly mix: number };

const initialColor: Color = { phase: { tag: "idle" }, mix: 0 };

const trigger = (c: Color, now: number): Color => ({
  phase: { tag: "fadeIn", start: now, from: c.mix },
  mix: c.mix,
});

/** One transition of the colour machine per frame. */
const advanceColor = (c: Color, now: number): Color =>
  cata<Phase, Color>({
    idle: () => c,
    fadeIn: ({ start, from }) => {
      const k = Math.min(1, (now - start) / FADE_IN_MS);
      const mix = from + (1 - from) * k;
      return { phase: k >= 1 ? { tag: "hold", start: now } : c.phase, mix };
    },
    hold: ({ start }) =>
      now - start >= ORANGE_HOLD_MS
        ? { phase: { tag: "fadeOut", start: now, from: 1 }, mix: 1 }
        : { phase: c.phase, mix: 1 },
    fadeOut: ({ start, from }) => {
      const k = Math.min(1, (now - start) / FADE_OUT_MS);
      return k >= 1
        ? { phase: { tag: "idle" }, mix: 0 }
        : { phase: c.phase, mix: from * (1 - k) };
    },
  })(c.phase);

const currentRgb = (p: Palette, mix: number): string =>
  p.rgb.map((c, i) => Math.round(c + (p.orange[i] - c) * mix)).join(", ");

// ---------------------------------------------------------------------------
// Ball physics (each stage is Ball -> Ball, composed with `pipe`)
// ---------------------------------------------------------------------------

type Ball = {
  readonly x: number;
  readonly y: number;
  readonly vx: number;
  readonly vy: number;
  readonly r: number;
  readonly op: number;
};

type Bounds = { readonly w: number; readonly h: number };

const applyForces =
  (floor: number, dragging: boolean) =>
  (b: Ball): Ball => {
    if (dragging) return b;
    const vx = b.vx * FRICTION;
    return { ...b, vy: b.vy + GRAVITY, vx: b.y + b.r >= floor ? vx * FLOOR_FRICTION : vx };
  };

const integrate = (b: Ball): Ball => ({ ...b, x: b.x + b.vx, y: b.y + b.vy });

const floorBounce =
  (h: number) =>
  (b: Ball): Ball =>
    b.y + b.r > h ? { ...b, y: h - b.r, vy: b.vy * -BOUNCE } : b;

const leftWall = (b: Ball): Ball =>
  b.x - b.r < 0 ? { ...b, x: b.r, vx: b.vx * -BOUNCE } : b;

const rightWall =
  (w: number) =>
  (b: Ball): Ball =>
    b.x + b.r > w ? { ...b, x: w - b.r, vx: b.vx * -BOUNCE } : b;

const stepBall = (bounds: Bounds, dragging: boolean): ((b: Ball) => Ball) => (b) =>
  pipe(
    b,
    applyForces(bounds.h, dragging),
    integrate,
    floorBounce(bounds.h),
    leftWall,
    rightWall(bounds.w),
  );

/** Hit test used both by the reducer and by the edge (to decide preventDefault). */
const hits = (b: Ball, x: number, y: number): boolean => {
  const dx = x - b.x;
  const dy = y - b.y;
  return dx * dx + dy * dy < 8 * b.r * b.r;
};

// ---------------------------------------------------------------------------
// Drag state machine:  free --down(hit)--> held --up--> free
// ---------------------------------------------------------------------------

type Drag =
  | { readonly tag: "free" }
  | {
      readonly tag: "held";
      readonly press: number; // timestamp of the press; identifies its long-press timer
      readonly last: { readonly x: number; readonly y: number; readonly t: number };
    };

// ---------------------------------------------------------------------------
// World + messages
// ---------------------------------------------------------------------------

type World = {
  readonly bounds: Bounds;
  readonly ball: Ball;
  readonly drag: Drag;
  readonly color: Color;
  readonly palette: Palette;
};

type Msg =
  | { readonly tag: "down"; readonly x: number; readonly y: number; readonly t: number }
  | { readonly tag: "move"; readonly x: number; readonly y: number; readonly t: number }
  | { readonly tag: "up" }
  | { readonly tag: "holdElapsed"; readonly press: number; readonly t: number }
  | { readonly tag: "theme"; readonly name: string }
  | { readonly tag: "tick"; readonly t: number };

const initialWorld = (bounds: Bounds, theme: string): World => ({
  bounds,
  ball: { x: 100, y: 200, vx: 0, vy: 0, r: 30, op: 0.95 },
  drag: { tag: "free" },
  color: initialColor,
  palette: paletteFor(theme),
});

/** The reducer: a catamorphism over `Msg`, with the drag machine folded inside. */
const update = (w: World): ((m: Msg) => World) =>
  cata<Msg, World>({
    down: ({ x, y, t }) =>
      hits(w.ball, x, y)
        ? {
            ...w,
            ball: { ...w.ball, vx: 0, vy: 0, r: w.ball.r * 0.85, op: w.ball.op * 0.8 },
            drag: { tag: "held", press: t, last: { x, y, t } },
          }
        : w,

    move: ({ x, y, t }) =>
      cata<Drag, World>({
        free: () => w,
        held: (h) => {
          const dt = (t - h.last.t) / (16 / 6); // normalize to ~60fps
          return {
            ...w,
            ball: {
              ...w.ball,
              vx: (0.95 * (x - h.last.x)) / dt,
              vy: (0.95 * (y - h.last.y)) / dt,
              x,
              y,
            },
            drag: { tag: "held", press: h.press, last: { x, y, t } },
          };
        },
      })(w.drag),

    up: () =>
      cata<Drag, World>({
        free: () => w,
        held: () => ({
          ...w,
          ball: { ...w.ball, r: w.ball.r / 0.85, op: w.ball.op / 0.8 },
          drag: { tag: "free" },
        }),
      })(w.drag),

    // A long-press timer only counts if the press that started it is still held.
    holdElapsed: ({ press, t }) =>
      cata<Drag, World>({
        free: () => w,
        held: (h) => (h.press === press ? { ...w, color: trigger(w.color, t) } : w),
      })(w.drag),

    theme: ({ name }) => ({ ...w, palette: paletteFor(name) }),

    tick: ({ t }) => ({
      ...w,
      color: advanceColor(w.color, t),
      ball: stepBall(w.bounds, w.drag.tag === "held")(w.ball),
    }),
  });

/** The world is the fold of its message history. */
const foldMsgs = (w: World, ms: readonly Msg[]): World =>
  foldl((acc: World, m: Msg) => update(acc)(m), w, ms);

// ---------------------------------------------------------------------------
// Rendering: World -> Cmd[] (pure), then interpreted at the edge
// ---------------------------------------------------------------------------

type Cmd =
  | { readonly tag: "clear"; readonly w: number; readonly h: number }
  | { readonly tag: "save" }
  | { readonly tag: "restore" }
  | { readonly tag: "filter"; readonly value: string }
  | { readonly tag: "circle"; readonly x: number; readonly y: number; readonly r: number }
  | { readonly tag: "fill"; readonly style: string }
  | { readonly tag: "stroke"; readonly width: number; readonly style: string };

const render = ({ bounds, ball, palette, color }: World): readonly Cmd[] => [
  { tag: "clear", w: bounds.w, h: bounds.h },
  { tag: "save" },
  // Crisp core (slightly smaller)
  { tag: "filter", value: "none" },
  { tag: "circle", x: ball.x, y: ball.y, r: ball.r - 1 },
  { tag: "fill", style: `rgba(${currentRgb(palette, color.mix)}, ${ball.op})` },
  // Stroke (perfectly aligned)
  { tag: "stroke", width: 2, style: palette.stroke },
  { tag: "restore" },
];

// ---------------------------------------------------------------------------
// The animation is an anamorphism: unfold a World into a stream of Frames.
// Each step consumes a batch of messages (catamorphism) and emits a Frame.
// ---------------------------------------------------------------------------

type Frame = { readonly world: World; readonly cmds: readonly Cmd[] };

const animation = ana<World, readonly Msg[], Frame>(
  (world) => ({ world, cmds: render(world) }),
  foldMsgs,
);

// ---------------------------------------------------------------------------
// Edge: the only impure code
// ---------------------------------------------------------------------------

function start(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  canvas.width = globalThis.innerWidth;
  canvas.height = globalThis.innerHeight;

  const themeNow = () => document.documentElement.dataset.theme ?? "";

  // Mailbox of messages from the outside world, and the latest world the
  // driver has shown. These two cells are the entire mutable state.
  const inbox: Msg[] = [];
  const post = (m: Msg): void => void inbox.push(m);
  let latest = initialWorld({ w: canvas.width, h: canvas.height }, themeNow());

  // Interpreter for draw commands: a catamorphism into effects.
  const exec = cata<Cmd, void>({
    clear: ({ w, h }) => ctx.clearRect(0, 0, w, h),
    save: () => ctx.save(),
    restore: () => ctx.restore(),
    filter: ({ value }) => {
      ctx.filter = value;
    },
    circle: ({ x, y, r }) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
    },
    fill: ({ style }) => {
      ctx.fillStyle = style;
      ctx.fill();
    },
    stroke: ({ width, style }) => {
      ctx.lineWidth = width;
      ctx.strokeStyle = style;
      ctx.stroke();
    },
  });
  const run = (cmds: readonly Cmd[]): void => foldl((_: void, c: Cmd) => exec(c), undefined, cmds);

  // The driver consumes the machine one frame per animation tick:
  // show the current frame, then recur on the machine fed with what arrived.
  const drive = (m: Machine<readonly Msg[], Frame>): void => {
    latest = m.out.world;
    run(m.out.cmds);
    requestAnimationFrame(() =>
      drive(m.next([...inbox.splice(0), { tag: "tick", t: performance.now() }])),
    );
  };

  const getMouse = (e: MouseEvent) => {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  globalThis.addEventListener("mousedown", (e: MouseEvent) => {
    const { x, y } = getMouse(e);
    const t = performance.now();
    // Ask the pure reducer's hit test against the world as it is right now.
    if (hits(foldMsgs(latest, inbox).ball, x, y)) {
      e.preventDefault();
      // Long-press timer. It is tagged with its press; if the ball has been
      // released (or re-grabbed) by then, the reducer ignores it.
      setTimeout(
        () => post({ tag: "holdElapsed", press: t, t: performance.now() }),
        HOLD_TO_TRIGGER_MS,
      );
    }
    post({ tag: "down", x, y, t });
  });

  globalThis.addEventListener("mousemove", (e: MouseEvent) => {
    const { x, y } = getMouse(e);
    post({ tag: "move", x, y, t: performance.now() });
  });

  globalThis.addEventListener("mouseup", () => post({ tag: "up" }));

  new MutationObserver(() => post({ tag: "theme", name: themeNow() })).observe(
    document.documentElement,
    { attributes: true, attributeFilter: ["data-theme"] },
  );

  drive(animation(latest).next([{ tag: "tick", t: performance.now() }]));
}

const canvas = document.getElementById('bouncing-balls') as HTMLCanvasElement | null;
const ctx = canvas?.getContext('2d');

if (canvas && ctx) {
  const mq = matchMedia('(min-width: 640px)');
  if (mq.matches) start(canvas, ctx);
  else mq.addEventListener('change', () => start(canvas, ctx), { once: true });
}
