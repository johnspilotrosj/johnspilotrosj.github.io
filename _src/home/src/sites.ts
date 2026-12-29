/**
 * Every site on spilo.xyz built for a business. The front page and the
 * client portal (/portal/) both read this list, so a new mockup goes live everywhere by adding one
 * entry here (plus its screenshot in /assets/work/) and rebuilding.
 *
 * status: 'concept' = free mockup made for the business to try out;
 * 'live' = running on the owner's own domain. Never call a concept a client.
 */
export type SitePage = { label: string; path: string };

export type Site = {
  slug: string;
  name: string;
  kind: string;
  town: string;
  /** Leave out for Idaho. '' for a business with no town to show (an online shop); the portal then prints `town` alone. */
  state?: string;
  status: 'concept' | 'live';
  /** For live sites: the owner's own domain, e.g. "thetriangletavern.com". */
  domain?: string;
  /** The site's other pages, in its own menu order (Home is added for you). `path` is
   *  relative to href: "menu/" for a page, "#section" for a one-page site. */
  pages?: SitePage[];
  href: string;
  shot: string;
};

export const SITES: Site[] = [
  { slug: 'wilburn-custom-shop', name: 'Wilburn Custom Shop', kind: 'Music store, repair & studio', town: 'Sandpoint', status: 'concept', href: '/wilburn-custom-shop/', shot: '/assets/work/wilburn-custom-shop.jpg',
    pages: [{ label: 'Custom & Repair', path: 'custom/' }, { label: 'Gear', path: 'gear/' }, { label: 'Studio', path: 'studio/' }, { label: 'Hours & Visit', path: 'visit/' }] },
  { slug: 'triangle-tavern', name: 'Triangle Tavern', kind: 'Tavern & pool hall', town: 'Grangeville', status: 'concept', href: '/triangle-tavern/', shot: '/assets/work/triangle-tavern.jpg',
    pages: [{ label: 'Events', path: 'events/' }, { label: 'Hours & Visit', path: 'visit/' }] },
  { slug: 'dirty-shame', name: 'The Dirty Shame Saloon', kind: 'Saloon & restaurant', town: 'Garden Valley', status: 'concept', href: '/dirty-shame/', shot: '/assets/work/dirty-shame.jpg',
    pages: [{ label: 'Menu', path: 'menu/' }, { label: 'Live Music', path: 'music/' }, { label: 'Visit', path: 'visit/' }] },
  { slug: 'faithroyrealty', name: 'Faith Roy · Real estate agent', kind: 'Real estate agent', town: 'Cottonwood', status: 'concept', href: '/faithroyrealty/', shot: '/assets/work/faithroyrealty.jpg',
    pages: [{ label: 'Buy & sell', path: '#help' }, { label: 'Home value', path: '#home-value' }, { label: 'The prairie', path: '#prairie' }, { label: 'Free guides', path: '#guides' }, { label: 'Contact', path: '#contact' }] },
  { slug: 'mccall-accounting', name: 'McCall Accounting & Tax', kind: 'Bookkeeping & tax prep', town: 'McCall', status: 'concept', href: '/mccall-accounting/', shot: '/assets/work/mccall-accounting.jpg',
    pages: [{ label: 'Bookkeeping', path: 'bookkeeping/' }, { label: 'Tax prep', path: 'tax/' }, { label: 'About', path: 'about/' }, { label: 'Contact', path: 'contact/' }] },  { slug: 'spread-the-buzz', name: 'Spread the Buzz', kind: 'Gourmet honey butter', town: 'Rexburg', status: 'concept', href: '/spread-the-buzz/', shot: '/assets/work/spread-the-buzz.jpg',
    pages: [{ label: 'Flavors', path: 'flavors/' }, { label: 'Find us', path: 'find-us/' }, { label: 'Order', path: 'order/' }] },
  { slug: 'mikes-tees', name: "Mike's Print on Demand T-Shirts", kind: 'Custom t-shirt printing', town: 'Online shop', state: '', status: 'concept', href: '/mikes-tees/', shot: '/assets/work/mikes-tees.jpg',
    pages: [{ label: 'Design app', path: 'design/' }, { label: 'Shirts', path: '#shirts' }, { label: 'Prices', path: '#prices' }, { label: 'Questions', path: '#questions' }] },
];
