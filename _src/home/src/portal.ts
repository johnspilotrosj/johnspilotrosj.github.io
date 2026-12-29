import type { Site, SitePage } from './sites';

const norm = (s: string) => s.toLowerCase().replace(/\s+/g, ' ').trim();

/** Businesses whose name, town or kind contains the search text. Empty search = all. */
export function matchSites(sites: Site[], q: string): Site[] {
  const n = norm(q);
  if (!n) return sites;
  return sites.filter((s) => norm(`${s.name} ${s.town} ${s.kind}`).includes(n));
}

/** The business a link like spilo.xyz/portal/#triangle-tavern points at; otherwise the first one. */
export function slugFromHash(hash: string, sites: Site[]): string {
  const want = hash.replace(/^#/, '');
  return sites.some((s) => s.slug === want) ? want : sites[0]?.slug ?? '';
}

/** The words next to the Concept/Live chip (so they don't repeat it). */
export function statusLine(s: Site): string {
  if (s.status === 'live') return s.domain ? `On ${s.domain}` : 'On your own domain';
  return 'Ready for your review';
}

/** Home first, then the site's own pages in its menu order. */
export function sitePages(s: Site): SitePage[] {
  return [{ label: 'Home', path: '' }, ...(s.pages ?? [])];
}

/** The address of one page of a business's site, e.g. "/dirty-shame/menu/". */
export function pageUrl(s: Site, p: SitePage): string {
  return s.href + p.path;
}

/** Where a business is, for the line under its name: "Grangeville, Idaho", or the town alone when the site names no state. */
export function placeOf(s: Site): string {
  return s.state === '' ? s.town : `${s.town}, ${s.state ?? 'Idaho'}`;
}
