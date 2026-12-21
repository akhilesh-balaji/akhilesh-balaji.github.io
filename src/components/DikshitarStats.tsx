import { charts, kritis, type Chart, type Segment } from "../data/dikshitar.ts";

/*
 * Dīkṣitar statistics: a grid of outline rings (donut charts).
 *
 * Everything is rendered to static SVG/HTML; hover, tap and keyboard behaviour
 * is added by src/scripts/kstat.ts, and the look lives in styles.css (.kstat*).
 * Data comes from src/data/dikshitar.ts (see scripts/build-dikshitar-data.py).
 */

/** Sanskrit written without diacritics (diacritics are detected automatically). */
const SANSKRIT_PLAIN = new Set([
  "mudra", "guruguha", "nayana", "mama", "gandha", "candana", "kulattha", "kapittha", "panasa", "caitra",
  "makha", "kumbha", "campaka", "parimala", "vasanta", "utsava", "vratam", "advaita",
]);
/** Words that carry diacritics but are names or not Sanskrit. */
const NOT_SANSKRIT = new Set([
  "dīkṣitar", "dīkṣitar’s", "tiruvārūr", "mannārguḍi", "māsi", "magham", "vaikāsi", "viśākam", "paṅguni",
  "uttiram", "mahāmaham", "ayyappan",
]);
const DIACRITICS = /[āīūṛṝḷēōṅñṭḍṇśṣṁḥ]/;

const isSanskrit = (w: string) => {
  const k = w.toLowerCase();
  return !NOT_SANSKRIT.has(k) && (DIACRITICS.test(k) || SANSKRIT_PLAIN.has(k));
};

/** Italicises the Sanskrit words in a string; an English plural s stays upright (kṛtis, rāgamālikās). */
function Iast({ text }: { text: string }) {
  return (
    <>
      {text.split(/([\p{L}’]+)/u).map((part, i) => {
        if (i % 2 === 0) return part;
        const plural = part.match(/^(.*[aāiīuūṛēō])s$/);
        if (plural && isSanskrit(plural[1])) return <><i>{plural[1]}</i>s</>;
        return isSanskrit(part) ? <i>{part}</i> : part;
      })}
    </>
  );
}

const HEADING_ID = "muttusvami-dikshitar-statistics";

/** The nottusvara kṛtis are in the Western major scale, not a rāga: shown upright. */
const WESTERN = "Western Major Scale";

const SIZE = 200; // SVG viewBox
const R = 86; // ring radius
const GAP = 2.5; // degrees between neighbouring arcs
const MIN_ARC = 6; // so one-kṛti segments stay hoverable

const PALETTE = [
  "var(--color-warning)",
  "var(--color-error)",
  "var(--color-secondary)",
  "var(--color-primary)",
  "var(--color-accent)",
  "var(--color-success)",
];
/** Catppuccin accents (--ctp-* in styles.css, switching with the theme), spread around the hue wheel. */
const ACCENTS = ["red", "peach", "yellow", "green", "teal", "sky", "blue", "mauve", "pink", "lavender", "sapphire", "flamingo", "rosewater", "maroon"];
const MUTED = "color-mix(in oklab, var(--color-base-content) 40%, transparent)";
const MUTED_LABELS = new Set(["No mudra", "Without"]);

/** The "Colors" chart is drawn in the colors it counts, taken from the Catppuccin palette. */
const NAMED_COLORS: Record<string, string> = {
  White: "var(--ctp-white)",
  Red: "var(--ctp-red)",
  Pink: "var(--ctp-pink)",
  "Vermilion / saffron": "var(--ctp-peach)",
  "Ruby-red": "color-mix(in oklab, var(--ctp-red) 70%, var(--ctp-dusky))",
  Yellow: "var(--ctp-yellow)",
  Gold: "color-mix(in oklab, var(--ctp-yellow) 50%, var(--ctp-peach))",
  "Green / emerald": "var(--ctp-green)",
  Blue: "var(--ctp-blue)",
  Sapphire: "var(--ctp-sapphire)",
  "Dark / dusky": "var(--ctp-dusky)",
  Tawny: "color-mix(in oklab, var(--ctp-peach) 55%, var(--ctp-dusky))",
  "Red-white mixed": "var(--ctp-flamingo)",
};

function colorFor(chart: Chart, seg: Segment, i: number): string {
  if (chart.id === "colors" && NAMED_COLORS[seg.label]) return NAMED_COLORS[seg.label];
  if (seg.rest || MUTED_LABELS.has(seg.label)) return MUTED;
  if (chart.segments.length <= PALETTE.length) return PALETTE[i];
  return `var(--ctp-${ACCENTS[i % ACCENTS.length]})`;
}

const point = (deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(SIZE / 2 + R * Math.cos(a)).toFixed(2)} ${(SIZE / 2 + R * Math.sin(a)).toFixed(2)}`;
};

/** SVG path for the arc between two angles (degrees clockwise from 12 o'clock). */
function arc(from: number, to: number): string {
  if (to - from >= 359.9) {
    return `M${point(0)}A${R} ${R} 0 1 1 ${point(180)}A${R} ${R} 0 1 1 ${point(0)}`;
  }
  return `M${point(from)}A${R} ${R} 0 ${to - from > 180 ? 1 : 0} 1 ${point(to)}`;
}

/** Angular size of each arc; tiny ones are widened to MIN_ARC, the rest shrink to compensate. */
function spans(counts: number[], whole: number): number[] {
  const raw = counts.map((c) => (c / whole) * 360);
  const small = raw.filter((a) => a < MIN_ARC).length;
  const bigSum = raw.filter((a) => a >= MIN_ARC).reduce((s, a) => s + a, 0);
  const scale = bigSum > 0 ? (360 - small * MIN_ARC) / bigSum : 1;
  return raw.map((a) => (a < MIN_ARC ? MIN_ARC : a * scale));
}

type Arc = { from: number; to: number; segment: Segment; index: number };

function layout(chart: Chart): Arc[] {
  const segs = chart.segments;
  // One group of kṛtis: a single undivided ring.
  if (segs.length === 1) return [{ from: 0, to: 360, segment: segs[0], index: 0 }];
  let at = 0;
  return spans(
    segs.map((s) => s.ids.length),
    segs.reduce((n, s) => n + s.ids.length, 0),
  ).map((span, i) => {
    const out = { from: at + GAP / 2, to: at + span - GAP / 2, segment: segs[i], index: i };
    at += span;
    return out;
  });
}

function Ring({ chart, unique }: { chart: Chart; unique: number }) {
  const arcs = layout(chart);
  return (
    <div class="kstat-ring">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="group" aria-label={`${chart.title}: ${unique} kṛtis`}>
        {arcs.map((a) => (
          <g
            class="kstat-seg"
            data-i={a.index}
            style={`--c:${colorFor(chart, a.segment, a.index)}`}
            tabindex={0}
            role="button"
            aria-label={`${a.segment.label}: ${a.segment.ids.length} kṛtis`}
          >
            <path class="kstat-under" d={arc(a.from, a.to)} />
            <path class="kstat-band" d={arc(a.from, a.to)} />
            <path class="kstat-hit" d={arc(a.from - GAP / 2, a.to + GAP / 2)} />
          </g>
        ))}
      </svg>
      <div class="kstat-center">
        <span class="kstat-num">{unique}</span>
        <span class="kstat-unit"><i>kṛti</i>s</span>
      </div>
    </div>
  );
}

function Legend({ chart, unique }: { chart: Chart; unique: number }) {
  const share = Math.round((unique / chart.total) * 100);
  return (
    <ul class={`kstat-legend${chart.segments.length > 6 ? " kstat-legend--cols" : ""}`}>
      {chart.segments.map((s, i) => (
        <li>
          <span class="kstat-dot" style={`--c:${colorFor(chart, s, i)}`} />
          <span class="kstat-lbl"><Iast text={s.label} /></span>
          <span class="kstat-cnt">{s.ids.length}</span>
        </li>
      ))}
      {unique < chart.total && (
        <li class="kstat-cap">
          {unique} of {chart.total} <i>kṛti</i>s ({share}%)
        </li>
      )}
      {!chart.wide && <li class="kstat-hint">Hover or tap a segment to view specific <i>kṛti</i>s.</li>}
    </ul>
  );
}

function Panel({ chart, seg, index }: { chart: Chart; seg: Segment; index: number }) {
  return (
    <div class="kstat-panel" data-i={index} role="region" aria-label={`${chart.title}: ${seg.label}`}>
      <div class="kstat-ph">
        <span class="kstat-dot" style={`--c:${colorFor(chart, seg, index)}`} />
        <span class="kstat-lbl"><Iast text={seg.label} /></span>
        <span class="kstat-cnt">{seg.ids.length} <i>kṛti</i>s</span>
      </div>
      <ol class="kstat-list">
        {seg.ids.map((id) => {
          const [, title, raga, tala] = kritis[id];
          const note = seg.notes?.[id];
          return (
            <li>
              <span class="kstat-t">{title}</span>
              <span class="kstat-m">
              {/*<i class="kstat-k">Rāga</i>*/} {raga === WESTERN ? raga : <span>{raga}</span>} / {/*<i class="kstat-k">Tāla</i>{" "}*/}
                <span>{tala}</span>
                {note && (
                  <>
                    {" "}· <span class="kstat-k"><Iast text={seg.noteLabel ?? ""} /></span> <Iast text={note} />
                  </>
                )}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Card({ chart }: { chart: Chart }) {
  const unique = new Set(chart.segments.filter((s) => !s.rest).flatMap((s) => s.ids)).size;
  return (
    <figure class={`kstat${chart.wide ? " kstat--wide" : ""}`} data-kstat={chart.id}>
      <figcaption>
        <h3><Iast text={chart.title} /></h3>
        <p class={chart.wide ? "kstat-sub-wide" : "kstat-sub"}><Iast text={chart.subtitle} /></p>
      </figcaption>
      <div class="kstat-body">
        <Ring chart={chart} unique={unique} />
        <div class="kstat-info">
          <Legend chart={chart} unique={unique} />
          {chart.segments.map((s, i) => (
            <Panel chart={chart} seg={s} index={i} />
          ))}
        </div>
      </div>
    </figure>
  );
}

export default function DikshitarStats() {
  return (
    <div class="max-w rounded-3xl border-2 flex flex-col mx-auto px-6 py-4 my-3 border-neutral w-full">
      <h2
        id={HEADING_ID}
        class="group relative text-xl font-semibold border-b-2 border-neutral pb-2 mb-4 text-warning [font-variant-caps:small-caps]"
      >
        {/* copy-link icon on hover, same markup as ItemCard (handled in Base.astro) */}
        <a
          href={`#${HEADING_ID}`}
          data-copy-heading-link={HEADING_ID}
          aria-label="Copy link to this section"
          class="absolute right-full mr-1 top-2 opacity-0 group-hover:opacity-70 hover:!opacity-100 focus-visible:opacity-100 transition-opacity text-base-content"
        >
          <svg
            class="h-3 w-3"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5" />
            <path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5" />
          </svg>
        </a>
        muttusvāmi dīkṣitar composition statistics
      </h2>
      <div class="kstat-grid">
        {charts.map((chart) => (
          <Card chart={chart} />
        ))}
      </div>
      <p class="kstat-note">
        These are LLM-assisted statistics obtained from the 484 <i>kṛti</i>s in P. P. Narayanaswami’s compilation of Dīkṣitar compositions. I was inspired to do this after reading <a class="link" href="https://vishnuvasudev-63314.medium.com/sun-moon-and-fire-as-eyes-in-the-songs-of-muthuswami-dikshitar-5e910314a9f6">some of Vishnu Vasudev’s work</a> and P.P.N.’s own statistical analysis of Dīkṣitar compositions. If I have made an error or overlooked something, please contact me.
      </p>
    </div>
  );
}
