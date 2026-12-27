type Props = {
  current?: "work" | "blog" | "art" | "other";
};

const links = [
  { id: "work", href: "/work", label: "Work", color: "text-success" },
  { id: "blog", href: "/blog", label: "Blog", color: "text-secondary" },
  { id: "other", href: "/other", label: "More", color: "text-primary" },
  { id: "art", href: "/art", label: "Music", color: "text-warning" },
];

export default function Menu({ current }: Props) {
  const music = current === "art";
  const text = music ? "text-warning" : "text-primary";
  const ghost = music ? "text-warning/30" : "text-primary/30";
  const gradient = music ? "bright-yellow-gradient" : "bright-accent-gradient";

  return (
    <nav
      aria-label="Main"
      class="relative flex w-full flex-wrap items-center gap-x-2 sm:gap-x-5 px-2 pb-4"
    >
      {/* Drives the mobile menu without JS. Must come before its `peer` siblings. */}
      <input
        id="menu-toggle"
        type="checkbox"
        class="peer sr-only sm:hidden"
        aria-label="Toggle navigation menu"
      />

      {/* Logo, then name */}
      <a href="/" class="flex items-center gap-2">
        <img
          class="h-8"
          src="/logo.png"
          alt="the logo of Akhilesh Balaji: a right triangle adjacent to the letter B"
        />
        {/*<div class="flex flex-col items-start">*/}
          {/*  <div class="relative isolate inline-block">*/}
            {/*    <h1*/}
              {/*      aria-hidden="true"*/}
                {/*      class={`text-xl sm:text-xl font-bold my-0 absolute inset-0 ${ghost} pointer-events-none ${music ? "z-10" : "-z-10"} whitespace-nowrap [font-variant-caps:small-caps]`}*/}
                  {/*    >*/}
                    {/*      akhilēśh bālāji*/}
                      {/*    </h1>*/}
                        {/*    <h1*/}
                          {/*      class={`text-xl sm:text-xl font-bold my-0 ${text} ${gradient} whitespace-nowrap [font-variant-caps:small-caps]`}*/}
                            {/*    >*/}
                              {/*      akhilesh balaji*/}
                                {/*    </h1>*/}
                                  {/*  </div>*/}
                                    {/*  <h1 lang="ta" class={`text-xs sm:text-sm my-0 ${text} font-serif whitespace-nowrap`}>*/}
                                      {/*    அகி²லேஶ் பா³லாஜீ*/}
                                        {/*  </h1>*/}
          {/*</div>*/}
      </a>

      {/* Hamburger / close, small screens only */}
      <label
        for="menu-toggle"
        aria-hidden="true"
        class="btn btn-circle btn-ghost btn-sm cursor-pointer sm:hidden peer-focus-visible:outline peer-focus-visible:outline-2 peer-checked:[&_.icon-open]:hidden peer-checked:[&_.icon-close]:block"
      >
        <svg
          class="icon-open h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg
          class="icon-close hidden h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </label>

      {/* Mobile: vertical list on its own row. sm+: inline. */}
      <ul class="order-last m-0 hidden w-full list-none flex-col gap-1 p-0 pt-3 pl-2 font-serif peer-checked:flex sm:order-none sm:flex sm:w-auto sm:flex-row sm:items-center sm:gap-3 sm:p-0">
        {links.map(({ id, href, label, color }, i) => (
          <li class="m-0 flex flex-col items-start gap-1 p-0 sm:flex-row sm:items-center sm:gap-3">
            {i > 0 && (
              <span aria-hidden="true" class="hidden text-base text-base-content/40 sm:inline">
                ⊔
              </span>
            )}

            <a
              href={href}
              aria-current={current === id ? "page" : undefined}
              class={`font-bold text-sm sm:text-base no-underline hover:no-underline ${
                current === id
                  ? color
                  : "text-base-content/80"
              }`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      <button
        type="button"
        data-theme-toggle
        aria-label="Toggle light or dark theme"
        class="btn btn-circle btn-ghost btn-sm ml-auto cursor-pointer"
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
    </nav>
  );
}
