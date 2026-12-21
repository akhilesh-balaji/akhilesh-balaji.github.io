import type { LinkCardItem } from "../components/LinkCard.tsx";

/**
 * Blog posts, shown as bullet points on /blog (newest first = put it first).
 * Put each PDF in public/blog/ and add an entry here:
 *   { title: "My post", href: "/blog/my-post.pdf", date: "Mar 2026" },
 */
export const posts: LinkCardItem[] = [
  // { title: "Title of the post", href: "/blog/title-of-the-post.pdf", date: "Mar 2026" },
  // { title: "Catamorphisms, Anamorphisms, and the Ball on My Home Page", href: "/blog/simulation_anamorphisms_dec_2026.pdf", date: "Dec 2026" },
  { title: "Formalizing The Myhill-Nerode Theorem in Lean 4", href: "/blog/myhill_nerode_dec_2026.pdf", date: "Dec 2026" },
];
