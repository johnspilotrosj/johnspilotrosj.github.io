/**
 * Every site on spilo.xyz built for a business. The front page and the
 * client portal (/portal/) both read this list, so a new mockup goes live everywhere by adding one
 * entry here (plus its screenshot in /assets/work/) and rebuilding.
 *
 * status: 'concept' = free mockup made for the business to try out;
 * 'live' = running on the owner's own domain. Never call a concept a client.
 */
export type Site = {
  slug: string;
  name: string;
  kind: string;
  town: string;
  status: 'concept' | 'live';
  /** For live sites: the owner's own domain, e.g. "thetriangletavern.com". */
  domain?: string;
  href: string;
  shot: string;
};

export const SITES: Site[] = [
  { slug: 'wilburn-custom-shop', name: 'Wilburn Custom Shop', kind: 'Music store, repair & studio', town: 'Sandpoint', status: 'concept', href: '/wilburn-custom-shop/', shot: '/assets/work/wilburn-custom-shop.jpg' },
  { slug: 'triangle-tavern', name: 'Triangle Tavern', kind: 'Tavern & pool hall', town: 'Grangeville', status: 'concept', href: '/triangle-tavern/', shot: '/assets/work/triangle-tavern.jpg' },
  { slug: 'dirty-shame', name: 'The Dirty Shame Saloon', kind: 'Saloon & restaurant', town: 'Garden Valley', status: 'concept', href: '/dirty-shame/', shot: '/assets/work/dirty-shame.jpg' },
  { slug: 'faithroyrealty', name: 'Faith Roy · Real estate agent', kind: 'Real estate agent', town: 'Cottonwood', status: 'concept', href: '/faithroyrealty/', shot: '/assets/work/faithroyrealty.jpg' },
  { slug: 'mccall-accounting', name: 'McCall Accounting & Tax', kind: 'Bookkeeping & tax prep', town: 'McCall', status: 'concept', href: '/mccall-accounting/', shot: '/assets/work/mccall-accounting.jpg' },
];
