// Hover / tap / keyboard behaviour for the Dīkṣitar statistics rings
// (markup: src/components/DikshitarStats.tsx, styles: .kstat* in styles.css).
//
//  * Pointer over a segment shows that segment's kriti list; moving onto the list
//    keeps it open, so it can be scrolled.
//  * Click, tap or Enter/Space pins a segment (touch screens have no hover);
//    click it again, click elsewhere, or press Escape to release.
//  * Tab to a segment to show its list too.

const HIDE_DELAY_MS = 200;

function setup(card: HTMLElement): void {
  const segs = Array.from(card.querySelectorAll<SVGGElement>(".kstat-seg"));
  const panels = Array.from(card.querySelectorAll<HTMLElement>(".kstat-panel"));
  let shown = -1;
  let pinned = -1;
  let timer = 0;

  const show = (i: number): void => {
    window.clearTimeout(timer);
    if (i !== shown) panels[i]?.querySelector(".kstat-list")?.scrollTo(0, 0);
    shown = i;
    card.classList.add("is-active");
    segs.forEach((s, k) => s.classList.toggle("is-active", k === i));
    panels.forEach((p, k) => p.classList.toggle("is-active", k === i));
  };
  const hide = (): void => {
    if (pinned >= 0) return;
    window.clearTimeout(timer);
    shown = -1;
    card.classList.remove("is-active");
    segs.forEach((s) => s.classList.remove("is-active"));
    panels.forEach((p) => p.classList.remove("is-active"));
  };
  const hideSoon = (): void => {
    window.clearTimeout(timer);
    timer = window.setTimeout(hide, HIDE_DELAY_MS);
  };
  const togglePin = (i: number): void => {
    pinned = pinned === i ? -1 : i;
    if (pinned >= 0) show(i);
    else hide();
  };
  const mouseLike = (e: PointerEvent): boolean => e.pointerType !== "touch";

  segs.forEach((seg, i) => {
    seg.addEventListener("pointerenter", (e) => {
      if (mouseLike(e) && pinned < 0) show(i);
    });
    seg.addEventListener("pointerleave", (e) => {
      if (mouseLike(e)) hideSoon();
    });
    seg.addEventListener("click", () => togglePin(i));
    seg.addEventListener("focus", () => {
      if (pinned < 0) show(i);
    });
    seg.addEventListener("blur", hideSoon);
    seg.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        togglePin(i);
      }
    });
  });

  panels.forEach((panel) => {
    panel.addEventListener("pointerenter", (e) => {
      if (mouseLike(e)) window.clearTimeout(timer);
    });
    panel.addEventListener("pointerleave", (e) => {
      if (mouseLike(e)) hideSoon();
    });
  });

  document.addEventListener("pointerdown", (e) => {
    const t = e.target as Element;
    if (t.closest(".kstat-seg, .kstat-panel") && card.contains(t)) return;
    pinned = -1;
    hide();
  });
  card.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    pinned = -1;
    hide();
  });
}

document.querySelectorAll<HTMLElement>("[data-kstat]").forEach(setup);
