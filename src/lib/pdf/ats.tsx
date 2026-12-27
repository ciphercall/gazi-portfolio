import {
  Document,
  Font,
  Image,
  Page,
  StyleSheet,
  Text,
  View,
  renderToBuffer,
} from "@react-pdf/renderer";

import { buildAtsDocument } from "./content";
import type { CvTextLine } from "./content";
import type { CvSource } from "@/lib/queries";

/**
 * The ATS-friendly CV: a single-column, text-only PDF built with
 * `@react-pdf/renderer`, refined for people while staying machine-readable.
 *
 * The parser rules are non-negotiable — every one of them is preserved here:
 *
 *   - One column, no tables, no images, no icons by default. A two-column CV
 *     is the single most common reason a résumé parses as gibberish.
 *   - Base-14 Helvetica, never embedded and never registered from a file.
 *   - Real text with real spaces. No letter-spacing tricks, no text inside
 *     shapes, no outlined glyphs: the extracted text layer is the document.
 *   - Section headings in the conventional order and wording (see
 *     `ATS_SECTION_ORDER`), because those strings are what section detection
 *     keys on.
 *   - Dates as `Month YYYY`, one fact per line, plain hyphen bullets.
 *
 * What changed is the visual hierarchy, not the grammar: a larger name with an
 * accent rule, coloured section headings with thin underlines, a light callout
 * panel highlighting the portfolio, GitHub and LinkedIn links (and the live-demo
 * note), and a clearer title/meta/link rhythm. The pale panel and rules are
 * vector rectangles, not images, so the extracted text layer is untouched and
 * the document stays ATS-safe.
 *
 * One exception is opt-in rather than assumed: a profile photo. Most parsers
 * ignore images and several markets treat a photo as noise, so the document is
 * image-free by default. When the admin panel turns the photo on, it is a single
 * image placed beside the header block — the reading order of the text is
 * unchanged, and the test asserts both variants.
 */

export interface AtsRenderOptions {
  /** Print the portrait. Off unless the admin panel enables it. */
  includePhoto?: boolean;
  /** Square JPEG data URI, already re-encoded by `loadAvatarDataUri`. */
  photoDataUri?: string | null;
  /** Print the Portfolio & Live Demos highlight panel (default on). */
  showHighlights?: boolean;
}

const styles = StyleSheet.create({
  page: {
    // 38pt ≈ 13.4mm on every side: a normal CV margin, and enough white space
    // that a page-breaking heuristic never splits a line in half.
    padding: 38,
    fontFamily: "Helvetica",
    fontSize: 10,
    lineHeight: 1.42,
    color: "#1e293b",
  },
  name: {
    fontFamily: "Helvetica",
    fontWeight: "bold",
    fontSize: 21,
    lineHeight: 1.1,
    color: "#0f172a",
  },
  nameRule: {
    width: 48,
    height: 2.4,
    marginTop: 6,
    marginBottom: 6,
    borderRadius: 1.2,
    backgroundColor: "#0f766e",
  },
  headline: {
    fontSize: 10.8,
    lineHeight: 1.32,
    color: "#334155",
  },
  contact: {
    marginTop: 1.2,
    fontSize: 9.4,
    color: "#475569",
  },
  highlights: {
    marginTop: 8,
    paddingTop: 6,
    paddingBottom: 6,
    paddingLeft: 8,
    paddingRight: 8,
    backgroundColor: "#f0fdf9",
    borderLeftWidth: 3,
    borderLeftColor: "#0f766e",
    borderRadius: 2,
  },
  highlightsTitle: {
    fontSize: 8.4,
    fontWeight: "bold",
    color: "#0f766e",
  },
  highlightLine: {
    marginTop: 2.6,
    fontSize: 9.4,
    color: "#0f172a",
  },
  highlightNote: {
    marginTop: 2.6,
    fontSize: 8.7,
    color: "#475569",
  },
  section: {
    marginTop: 14,
  },
  sectionHeading: {
    fontFamily: "Helvetica",
    fontWeight: "bold",
    fontSize: 11.2,
    color: "#0f766e",
  },
  sectionRule: {
    height: 0.8,
    marginTop: 2.6,
    marginBottom: 5,
    backgroundColor: "#99f6e4",
  },
  title: {
    fontWeight: "bold",
    fontSize: 10.4,
    marginTop: 3,
    color: "#0f172a",
  },
  meta: {
    marginTop: 0.6,
    fontSize: 9.4,
    color: "#475569",
  },
  body: {
    marginTop: 1.4,
  },
  bullet: {
    marginLeft: 10,
    marginTop: 1.2,
  },
  link: {
    marginTop: 1.4,
    fontSize: 9.4,
    color: "#0f766e",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
  },
  headerId: {
    flexGrow: 1,
    flexShrink: 1,
  },
  // 72pt ≈ 25mm — a portrait that prints legibly without competing with the text.
  photo: {
    width: 72,
    height: 72,
    borderRadius: 36,
    objectFit: "cover",
  },
});

const LINE_STYLE = {
  title: styles.title,
  meta: styles.meta,
  body: styles.body,
  bullet: styles.bullet,
  link: styles.link,
} as const;

/**
 * No hyphenation, ever.
 *
 * react-pdf hyphenates by default, which turned "inventory" into "in-" /
 * "ventory" across a line break — the extracted text then reads "in- ventory"
 * and a keyword match on "inventory" quietly fails. Every word in this document
 * is short enough to wrap whole, so the safest hyphenation is none.
 */
Font.registerHyphenationCallback((word) => [word]);

function lineText(line: CvTextLine): string {
  // One fact per line, introduced by a plain hyphen — the bullet character a
  // parser strips most reliably.
  return line.kind === "bullet" ? `- ${line.text}` : line.text;
}

export function AtsResumeDocument({
  source,
  options,
}: {
  source: CvSource;
  options?: AtsRenderOptions;
}) {
  const doc = buildAtsDocument(source);
  const keywords = source.skills.flatMap((group) => group.items).join(", ");
  const photo = options?.includePhoto ? (options.photoDataUri ?? null) : null;
  const showHighlights = options?.showHighlights ?? true;
  const highlights = doc.highlights;
  const hasHighlightLinks = Boolean(highlights.portfolio || highlights.github || highlights.linkedin);

  const identity = (
    <>
      <Text style={styles.name}>{doc.name}</Text>
      <View style={styles.nameRule} />
      <Text style={styles.headline}>{doc.headline}</Text>
      {doc.contacts.map((contact) => (
        <Text key={contact} style={styles.contact}>
          {contact}
        </Text>
      ))}
    </>
  );

  return (
    <Document
      title={`${doc.name} — Curriculum Vitae (ATS)`}
      author={doc.name}
      subject="ATS-friendly curriculum vitae"
      creator="gazi-portfolio"
      keywords={keywords}
    >
      <Page size="A4" style={styles.page} wrap>
        {photo ? (
          /* Portrait beside the identity block, never inside the text flow. */
          <View style={styles.headerRow}>
            <View style={styles.headerId}>{identity}</View>
            {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf's Image is not an HTML img and has no alt prop */}
            <Image src={photo} style={styles.photo} />
          </View>
        ) : (
          identity
        )}

        {showHighlights && hasHighlightLinks ? (
          <View style={styles.highlights}>
            <Text style={styles.highlightsTitle}>PORTFOLIO & LIVE DEMOS</Text>
            <Text style={styles.highlightLine}>
              Portfolio: {highlights.portfolio ?? "—"}  ·  GitHub: {highlights.github ?? "—"}
            </Text>
            <Text style={styles.highlightLine}>
              LinkedIn: {highlights.linkedin ?? "—"}  ·  {highlights.liveDemoCount} selected live
              demos with super-admin demo credentials on the case-study pages
            </Text>
            <Text style={styles.highlightNote}>
              {highlights.projectCount} documented projects — case studies and live demos at{" "}
              {highlights.portfolio ?? "the portfolio"}.
            </Text>
          </View>
        ) : null}

        {doc.sections.map((section) => (
          <View key={section.heading} style={styles.section}>
            <Text style={styles.sectionHeading}>{section.heading}</Text>
            <View style={styles.sectionRule} />
            {section.lines.map((line, index) => (
              <Text key={`${section.heading}-${index}`} style={LINE_STYLE[line.kind]}>
                {lineText(line)}
              </Text>
            ))}
          </View>
        ))}
      </Page>
    </Document>
  );
}

/** Render the ATS variant to PDF bytes. Pure — no filesystem, no database. */
export async function renderAtsCv(
  source: CvSource,
  options?: AtsRenderOptions,
): Promise<Buffer> {
  return renderToBuffer(<AtsResumeDocument source={source} options={options} />);
}
