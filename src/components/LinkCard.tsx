export type LinkCardItem = {
  /** Text shown for the link. */
  title: string;
  /** e.g. "/blog/my-post.pdf" (a file in public/blog/) or any full URL. */
  href: string;
  /** Optional, shown after the link, e.g. "Mar 2026". */
  date?: string;
};

type Props = {
  title: string;
  items: LinkCardItem[];
  /** Shown while `items` is empty. */
  empty?: string;
};

/** Same card frame as ItemCard, but a plain bulleted list of links. */
export default function LinkCard({ title, items, empty }: Props) {
  const headingId = title
    ? title
        .toLowerCase()
        .replace(/<[^>]*>/g, "")
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-+|-+$/g, "")
    : undefined;
  return (
    <div class="max-w rounded-3xl border-2 items-center justify-center flex flex-col mx-auto px-6 py-4 my-3 border-neutral w-full">
      <div class="w-full">
      {/*<h2 class="text-xl font-semibold  border-b-2 border-neutral pb-2 mb-4 text-primary [font-variant-caps:small-caps]">
          {title}
        </h2>*/}
        <h2
          id={headingId}
          class="group relative text-xl font-semibold  border-b-2 border-neutral pb-2 mb-4 text-primary [font-variant-caps:small-caps]"
        >
          {headingId && (
            <a
              href={`#${headingId}`}
              data-copy-heading-link={headingId}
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
          )}
          {title}
        </h2>

        {items.length > 0 ? (
          <ul class="list-disc px-4 space-y-1 my-0">
            {items.map((item) => (
              <li>
                <a class="link text-lg" href={item.href} target="_blank" rel="noopener"
                dangerouslySetInnerHTML={{ __html: item.title }}>
                  {/*item.title*/}
                </a>
                {item.date && (
                  <span class="opacity-60 text-sm"> ({item.date})</span>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p class="italic opacity-70 my-0">
            {empty ?? "Nothing here yet. Please check back later."}
          </p>
        )}
      </div>
    </div>
  );
}
