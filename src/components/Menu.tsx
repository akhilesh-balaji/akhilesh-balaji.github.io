type Props = {
  /** Which page you are on: its button is filled instead of outlined. */
  current?: "work" | "blog" | "art" | "other";
};

export default function Menu({ current }: Props) {
  // outlined normally, filled (no `btn-outline`) for the current page
  const style = (page: string) => (current === page ? "" : "btn-outline");
  const here = (page: string) => (current === page ? "page" : undefined);

  // shared by the hamburger and close buttons so they sit in the exact same spot
  const toggleBase =
    "btn btn-circle btn-ghost cursor-pointer peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 sm:hidden";

  return (
    <nav
      aria-label="Main"
      class="flex flex-wrap items-center justify-center sm:flex-nowrap sm:justify-start gap-x-2 gap-y-0 sm:gap-2 py-4 w-44 sm:w-auto backdrop-blur-lg bg-accent-content/60 px-4 rounded-2xl sm:rounded-3xl fixed top-2 border-2 border-neutral/50 z-50 font-serif [[data-theme=catppuccin-latte]_&]:bg-accent-content/90"
    >
      {/* Hidden checkbox drives the open/closed state with no JS needed.
          Everything that reacts to it must come AFTER it as a sibling (Tailwind `peer`). */}
      <input
        id="menu-toggle"
        type="checkbox"
        class="peer sr-only"
        aria-label="Toggle navigation menu"
      />

      {/* Mobile logo: sits to the left of the hamburger / close button */}
      <a href="/" class="flex sm:hidden">
        <img
          class="h-8"
          src="/logo.png"
          alt="the logo of Akhilesh Balaji: a right triangle adjacent to the letter B"
        />
      </a>

      {/* Hamburger: visible when closed, small screens only */}
      <label
        for="menu-toggle"
        class={`${toggleBase} flex peer-checked:hidden`}
        aria-hidden="true"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </label>

      {/* Close: same size and same spot as the hamburger, visible when open */}
      <label
        for="menu-toggle"
        class={`${toggleBase} hidden peer-checked:flex`}
        aria-hidden="true"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </label>

      {/* Slide-down panel.
          Mobile: a grid whose row animates 0fr -> 1fr (smooth height, no fixed px needed).
          sm+: plain horizontal flex row, exactly like before. */}
      <div
        class="grid grid-rows-[0fr] peer-checked:grid-rows-[1fr] invisible peer-checked:visible sm:visible w-full transition-[grid-template-rows,visibility] duration-300 ease-out motion-reduce:transition-none sm:flex sm:items-center sm:gap-2 sm:w-auto"
      >
        <div class="min-h-0 overflow-hidden sm:overflow-visible">
          <div class="flex flex-col sm:flex-row sm:items-center gap-2 pt-3 sm:pt-0">
            <a href="/" class="hidden sm:block">
              <img
                class="h-10"
                // src="/path119_full.png"
                src="/logo.png"
                alt="the logo of Akhilesh Balaji: a right triangle adjacent to the letter B"
              />
            </a>

            <a href="/work" aria-current={here("work")} class="block">
              <button
                class={`btn btn-success rounded-full w-full sm:w-auto ${style("work")}`}
                type="button"
              >
                <p class="text-sm">Work</p>
              </button>
            </a>

            <a href="/blog" aria-current={here("blog")} class="block">
              <button
                class={`btn btn-secondary rounded-full w-full sm:w-auto ${style("blog")}`}
                type="button"
              >
                <p class="text-sm">Blog</p>
              </button>
            </a>

            <a href="/art" aria-current={here("art")} class="block">
              <button
                class={`btn btn-warning rounded-full w-full sm:w-auto ${style("art")}`}
                type="button"
              >
                <p class="text-sm">Music</p>
              </button>
            </a>

            <a href="/other" aria-current={here("other")} class="block">
              <button
                class={`btn btn-primary rounded-full w-full sm:w-auto ${style("other")}`}
                type="button"
              >
                <p class="text-sm">Other</p>
              </button>
            </a>
            <button
              type="button"
              data-theme-toggle
              aria-label="Toggle light or dark theme"
              class="btn btn-circle btn-ghost cursor-pointer self-center sm:self-auto"
            >
              {/* sun: shown in dark mode */}
              <svg
                class="h-5 w-5 [[data-theme=catppuccin-latte]_&]:hidden"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
              {/* moon: shown in light mode */}
              <svg
                class="hidden h-5 w-5 [[data-theme=catppuccin-latte]_&]:block"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
