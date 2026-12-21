import type { LinkCardItem } from "../components/LinkCard.tsx";

/**
 * Expository notes and miscellaneous material, shown on /other.
 * Put each file in public/notes/ and add an entry here:
 *   { title: "Notes on X", href: "/notes/notes-on-x.pdf" },
 * (href can also be any full URL.)
 */
export const notes: LinkCardItem[] = [
  // { title: "Title of the notes", href: "/notes/title-of-the-notes.pdf" },
  {
    title: "The poster I presented at RHPL 2026",
    href: "/notes/diagonalean_matmort_poster_third_place_rhpl_dec_2026.pdf",
    date: "Dec 2026",
  },
  {
    title: "Slides for <code>[CS-3621]</code> semester project on lattices in cryptography",
    href: "/notes/lattices_in_cryptography_semester_project_monsoon_2026.pdf",
    date: "Dec 2026",
  },
  {
    title: "Slides for talk on <i>rāga</i>s as data structures (iteration 1)",
    href: "/notes/melakarta_as_data_structure_1_monsoon_2026_dsa.pdf",
    date: "Nov 2026",
  },
  {
    title: "Notes and problems on functional programming",
    href: "/notes/functional_programming_notes_and_problems_monsoon_2026_dm.pdf",
    date: "Nov 2026",
  },
  {
    title: "A write-up on Penrose diagrams under the guidance of Prof. Vikram Vyas",
    href: "/notes/penrose_diagrams_writeup_monsoon_2025_pos.pdf",
    date: "Feb 2026",
  },
  {
    title: "A write-up containing proof sketches of the undecidability of string rewriting as I worked on formalizing it",
    href: "/notes/undecidability_of_string_rewriting_summer_2026.pdf",
    date: "May 2026",
  },
  {
    title: "Slides from a presentation I gave after my initial reading of <code>arXiv:0905.2794</code>",
    href: "/notes/qec_prelim_slides_sep_2024.pdf",
    date: "Sep 2024",
  },
  {
    title: "Slides from a presentation I gave on possible avenues of further reading about open quantum systems' use in QEC",
    href: "/notes/quantum_master_equations_oqs_sep_2024.pdf",
    date: "Sep 2024",
  },
];
