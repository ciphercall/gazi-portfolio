import type { ReactNode } from "react";

/**
 * Decorative backdrop for the designed CV.
 *
 * Inlines the site's real industry icons — the Lucide outline SVGs vendored at
 * `public/icons/field` (database, code, monitor, chip, cloud, shield, document,
 * phone; ISC licence, see the LICENSE beside them) — as crisp vector artwork.
 * The strokes inherit the pale pastel colours and low opacity set by
 * `print.css`, so the page keeps a lightly visible watermark that costs almost
 * no toner and turns into faint gray hairlines on a black-and-white printer.
 *
 * The paginator clones this single template node into every `.cv-page` sheet,
 * so the icons repeat across pages without affecting block measurement.
 */

const ICONS: { label: string; className: string; artwork: ReactNode }[] = [
  {
    label: "database",
    className: "cv-shape cv-shape-1",
    artwork: (
      <>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5V19A9 3 0 0 0 21 19V5" />
        <path d="M3 12A9 3 0 0 0 21 12" />
      </>
    ),
  },
  {
    label: "code-xml",
    className: "cv-shape cv-shape-2",
    artwork: (
      <>
        <path d="m18 16 4-4-4-4" />
        <path d="m6 8-4 4 4 4" />
        <path d="m14.5 4-5 16" />
      </>
    ),
  },
  {
    label: "monitor",
    className: "cv-shape cv-shape-3",
    artwork: (
      <>
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <line x1="8" x2="16" y1="21" y2="21" />
        <line x1="12" x2="12" y1="17" y2="21" />
      </>
    ),
  },
  {
    label: "cpu",
    className: "cv-shape cv-shape-4",
    artwork: (
      <>
        <path d="M12 20v2" />
        <path d="M12 2v2" />
        <path d="M17 20v2" />
        <path d="M17 2v2" />
        <path d="M2 12h2" />
        <path d="M2 17h2" />
        <path d="M2 7h2" />
        <path d="M20 12h2" />
        <path d="M20 17h2" />
        <path d="M20 7h2" />
        <path d="M7 20v2" />
        <path d="M7 2v2" />
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="8" y="8" width="8" height="8" rx="1" />
      </>
    ),
  },
  {
    label: "cloud",
    className: "cv-shape cv-shape-5",
    artwork: (
      <>
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      </>
    ),
  },
  {
    label: "shield",
    className: "cv-shape cv-shape-6",
    artwork: (
      <>
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      </>
    ),
  },
  {
    label: "file-text",
    className: "cv-shape cv-shape-7",
    artwork: (
      <>
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path d="M10 9H8" />
        <path d="M16 13H8" />
        <path d="M16 17H8" />
      </>
    ),
  },
  {
    label: "smartphone",
    className: "cv-shape cv-shape-8",
    artwork: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="2" ry="2" />
        <path d="M12 18h.01" />
      </>
    ),
  },
];

export function CvBackdrop() {
  return (
    <div className="cv-backdrop" data-cv-backdrop="" aria-hidden="true">
      {ICONS.map((icon) => (
        <svg
          key={icon.label}
          className={icon.className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={0.36}
          strokeLinecap="round"
          strokeLinejoin="round"
          focusable="false"
          aria-hidden="true"
        >
          {icon.artwork}
        </svg>
      ))}
    </div>
  );
}
