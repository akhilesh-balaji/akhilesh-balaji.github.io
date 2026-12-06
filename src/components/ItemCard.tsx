export type ItemCardItem = {
  institution: string;

  sideInfo?: string;
  location?: string;
  important?: boolean;

  start?: string;
  end?: string;

  details?: string;
  highlights?: string[];
};

type Props = {
  items: ItemCardItem[];
  title?: string;
  /** Optional blurb shown under the title (HTML allowed, e.g. links). */
  description?: string;
};

export default function ItemCard({ items, title, description }: Props) {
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

        {description && (
          <p
            class="text-sm opacity-70 mb-4 italic"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        )}

        <div class="space-y-5">
          {items.map((item) => (
            <div class="flex flex-col md:flex-row md:justify-between gap-2">
              {/* Left column */}
              <div>
                <h3
                  class={`font-serif font-bold  text-lg ${
                    item.important ? "text-secondary" : ""
                  }`}
                  dangerouslySetInnerHTML={{ __html: item.institution }}
                >
                  {/*item.institution*/}
                  {item.sideInfo && (
                    <span class="opacity-70 text-sm">
                      {" "}★ {item.sideInfo}
                    </span>
                  )}
                </h3>

                {item.details && (
                  <p
                    class="text-md opacity-80 mt-1"
                    dangerouslySetInnerHTML={{ __html: item.details }}
                  >
                    {/* {item.details} */}
                  </p>
                )}

                {item.highlights?.length && (
                  <ul class="text-sm opacity-70 mt-2 list-disc ml-5 space-y-1">
                    {item.highlights.map((h) => <li>{h}</li>)}
                  </ul>
                )}
              </div>

              {/* Right column (only if something exists) */}
              {(item.location || item.start || item.end) && (
                <div class="text-sm opacity-60 md:text-right whitespace-nowrap">
                  {item.location && <p>{item.location}</p>}
                  {(item.start || item.end) && (
                    <p>
                      {item.start ?? ""}
                      {item.start && item.end && " — "}
                      {item.end ?? ""}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
