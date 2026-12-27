import { GLYPH_NAMES, SHAPE_RINGS, type GlyphName } from "@/lib/background/glyph-shapes";

/**
 * Decorative backdrop for the designed CV.
 *
 * Reuses the site's living-background vocabulary — eight industry silhouettes
 * (database, document, monitor, phone, cloud, shield, chip, code) — as thin
 * outline polylines drawn in very pale accent ink. Outline-only and low
 * opacity, so the shapes read as a watermark on screen and become faint gray
 * hairlines on a black-and-white printer instead of a dark slab.
 *
 * The paginator clones this single template node into every `.cv-page` sheet,
 * so decorations repeat across pages without affecting block measurement.
 */

const SHAPES: { name: GlyphName; className: string }[] = [
  { name: "database", className: "cv-shape cv-shape-1" },
  { name: "code", className: "cv-shape cv-shape-2" },
  { name: "monitor", className: "cv-shape cv-shape-3" },
  { name: "chip", className: "cv-shape cv-shape-4" },
  { name: "cloud", className: "cv-shape cv-shape-5" },
  { name: "shield", className: "cv-shape cv-shape-6" },
  { name: "document", className: "cv-shape cv-shape-7" },
  { name: "phone", className: "cv-shape cv-shape-8" },
];

function ringPoints(name: GlyphName): string {
  const index = GLYPH_NAMES.indexOf(name);
  const ring = SHAPE_RINGS[index] ?? [];
  return ring
    .map((point) => `${(point.x * 100).toFixed(1)},${(point.y * 100).toFixed(1)}`)
    .join(" ");
}

export function CvBackdrop() {
  return (
    <div className="cv-backdrop" data-cv-backdrop="" aria-hidden="true">
      {SHAPES.map((shape) => (
        <svg
          key={shape.name}
          className={shape.className}
          viewBox="-80 -80 160 160"
          focusable="false"
          aria-hidden="true"
        >
          <polyline points={ringPoints(shape.name)} />
        </svg>
      ))}
    </div>
  );
}
