import type { Site } from '../sites';

export function Frame({ site, eager = false }: { site: Site; eager?: boolean }) {
  return (
    <div className="frame">
      <div className="frame-bar" aria-hidden="true"><i /><i /><i /><span>spilo.xyz{site.href}</span></div>
      <img src={site.shot} alt={`${site.name} website, home page`} width={1200} height={750} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </div>
  );
}

export default function SiteCard({ site, big = false }: { site: Site; big?: boolean }) {
  return (
    <a href={site.href} className="group block rounded-[14px] focus-visible:outline-offset-4">
      <div className="transition-transform duration-500 ease-(--ease-soft) group-hover:-translate-y-1">
        <Frame site={site} />
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className={`font-[680] leading-tight [font-stretch:108%] ${big ? 'text-[21px]' : 'text-[18px]'}`}>{site.name}</h3>
          <p className="mt-1 text-[15px] text-mute">{site.kind} · {site.town}</p>
        </div>
        <span className={`tag shrink-0 ${site.status === 'live' ? 'tag-live' : 'tag-violet'}`}>{site.status === 'live' ? 'Live' : 'Concept'}</span>
      </div>
      {big && <p className="mt-3 text-[15px] font-[600] text-lilac">Open the site <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">→</span></p>}
    </a>
  );
}
