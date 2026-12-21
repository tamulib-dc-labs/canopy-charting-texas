// Exhibit content carried over from the Spotlight site that the IIIF manifests
// do not include: full titles, curator abstracts, theme groupings, and which
// page image represents each item. Items are keyed by the UUID in their
// digitalcollections.library.tamu.edu/do/<uuid> manifest id.
import data from "../data/exhibit.json";
// eslint-disable-next-line @typescript-eslint/no-var-requires
import referenced from "@canopy-iiif/app/lib/components/referenced.js";

export type ExhibitItem = {
  title: string;
  issued: string;
  /** IIIF Image API base URI of the page that represents the item. */
  image: string;
  abstract: string[];
  /** Item id on spotlight.library.tamu.edu, kept for writing redirects. */
  spotlightId: string;
};

export type ExhibitCard = { slug: string; title: string; image: string; href: string; count?: number };

const items = data.items as Record<string, ExhibitItem>;

const manifestId = (uuid: string) =>
  `https://digitalcollections.library.tamu.edu/do/${uuid}/metadata/iiifmanifest/default.jsonld`;

export function getItem(uuid: string): ExhibitItem & { href: string } {
  const item = items[uuid];
  const [work] = referenced.buildReferencedItems([manifestId(uuid)]);
  // Fail the build rather than publish a page with a silently missing item.
  if (!item || !work) throw new Error(`[exhibit] No item in the collection for "${uuid}"`);
  return { ...item, href: work.href };
}

export function getItemByManifestId(id?: string): (ExhibitItem & { uuid: string }) | null {
  const uuid = /\/do\/([0-9a-f-]{36})/.exec(id || "")?.[1];
  return uuid && items[uuid] ? { ...items[uuid], uuid } : null;
}

const find = <T extends { slug: string }>(list: T[], slug: string): T => {
  const match = list.find((entry) => entry.slug === slug);
  if (!match) throw new Error(`[exhibit] Unknown section "${slug}"`);
  return match;
};

export const getBrowse = (slug: string) => find(data.browse, slug);

export const browseCard = (slug: string): ExhibitCard => {
  const { title, image, items: members } = getBrowse(slug);
  return { slug, title, image, href: `/browse/${slug}`, count: members.length };
};

export const featureCard = (slug: string): ExhibitCard => {
  const { title, image } = find(data.features, slug);
  return { slug, title, image, href: slug === "preface" ? "/" : `/feature/${slug}` };
};

/** Browse categories an item belongs to, leaving out the all-items list. */
export const getThemes = (uuid: string) =>
  data.browse.filter((entry) => entry.slug !== "all-exhibit-items" && entry.items.includes(uuid));
