const LINKS = [
  { label: 'Client portal', href: '/portal/' },
  { label: 'How it works', href: '/#how' },
  { label: 'Prices', href: '/#prices' },
  /* wide screens only: with five links the row wraps between 768 and about 880 pixels */
  { label: 'Reels and social', href: '/#social', wide: true },
  { label: 'About', href: '/about/' },
];

export function Wordmark() {
  return (
    <a href="/" className="group inline-flex min-h-11 items-baseline gap-2.5" aria-label="spilo.xyz home">
      <span className="text-[22px] font-[800] tracking-[-0.03em] [font-stretch:125%]">spilo<span className="text-violet">.</span></span>
      <span className="hidden text-[13px] text-mute sm:inline">John Spilotros · web design</span>
    </a>
  );
}

export default function Nav() {
  return (
    <header className="on-forest sticky top-0 z-40 border-b border-line/70 shadow-[0_12px_30px_-20px_rgb(31_61_43/0.6)]">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <Wordmark />
        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center md:flex">
            {LINKS.map((l) => (
              <li key={l.href} className={'wide' in l && l.wide ? 'hidden lg:block' : undefined}>
                <a href={l.href} className="inline-flex min-h-11 items-center px-3 text-[15px] text-mute transition-colors hover:text-chalk">{l.label}</a>
              </li>
            ))}
          </ul>
          <a href="/portal/" className="inline-flex min-h-11 items-center px-3 text-[15px] text-mute transition-colors hover:text-chalk md:hidden">Portal</a>
          <a href="/#contact" className="btn btn-main !min-h-10 !px-4 !text-[15px]">Free mockup</a>
        </div>
      </nav>
    </header>
  );
}
