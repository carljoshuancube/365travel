import { useEffect, useMemo, useRef, useState } from 'react';
import { LuMapPin, LuSearch, LuX, LuExternalLink, LuImage, LuQuote, LuUtensils, LuBookOpen } from 'react-icons/lu';
import DINING from './dining.json';
import { StayImg, StayCarousel, TYPE_ICON, host } from './stays.jsx';

export { DINING };
export const DINE_CITIES = ['All', 'Harare', 'Bulawayo', 'Victoria Falls', 'Hwange', 'Gweru', 'Kwekwe', 'Kadoma', 'Kariba', 'Mutare / Vumba', 'Nyanga / Chimanimani', 'Masvingo'];
export const DINE_CATS = ['All', 'Restaurant', 'Bar', 'Cafe'];
const asStay = (v) => ({ name: v.name, type: v.category, city: v.city });
const anyGallery = (v) => v.galleries.find(Boolean) || v.menuUrl || v.src || '';

export function DineModal({ venue, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h); closeRef.current?.focus();
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', h); };
  }, [onClose]);
  const I = TYPE_ICON[venue.category] || LuUtensils;
  const st = asStay(venue);
  const gal = anyGallery(venue);
  const missing = venue.images.some((u) => !u);
  return (
    <div className="fade fixed inset-0 z-[70] flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm md:items-center md:p-6" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="dine-title" onClick={(e) => e.stopPropagation()} className="relative flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-line bg-card shadow-2xl md:rounded-3xl">
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close details" className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-ink/70 text-snow backdrop-blur transition hover:text-gold"><LuX size={20} /></button>
        <div className="overflow-y-auto">
          <div className="grid h-[340px] grid-cols-[1.5fr_1fr] grid-rows-2 gap-px bg-line" aria-label="Photo gallery">
            <div className="row-span-2 min-h-0 bg-card"><StayImg src={venue.images[0]} stay={st} label="Photo 1" galleryUrl={venue.galleries[0] || gal} big /></div>
            <div className="min-h-0 overflow-hidden bg-card"><StayImg src={venue.images[1]} stay={st} label="Photo 2" galleryUrl={venue.galleries[1] || gal} /></div>
            <div className="min-h-0 overflow-hidden bg-card"><StayImg src={venue.images[2]} stay={st} label="Photo 3" galleryUrl={venue.galleries[2] || gal} /></div>
          </div>
          <div className="p-6 md:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs"><span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 font-medium uppercase tracking-[0.14em] text-gold"><I size={13} />{venue.category}</span><span className="flex items-center gap-1 text-mute"><LuMapPin size={13} />{venue.city}</span></div>
            <h3 id="dine-title" className="mt-4 font-display text-3xl text-snow md:text-4xl">{venue.name}</h3>
            <p className="mt-4 max-w-2xl leading-relaxed text-mute">{venue.desc}</p>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <h4 className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-gold">Address</h4>
                <p className="flex items-start gap-2 text-sm text-snow"><LuMapPin size={16} className="mt-0.5 shrink-0 text-gold" />{venue.address}</p>
              </div>
              <div>
                <h4 className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-gold">Menu highlights</h4>
                <p className="text-sm leading-relaxed text-snow">{venue.menuText || 'Menu details not listed.'}</p>
                {venue.menuUrl && <a href={venue.menuUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm text-gold underline underline-offset-4"><LuBookOpen size={15} />View menu</a>}
              </div>
            </div>
            <h4 className="mb-3 mt-8 text-xs font-medium uppercase tracking-[0.2em] text-gold">Guest reviews</h4>
            <ul className="grid gap-3 md:grid-cols-2">
              {venue.reviews.map((r, i) => (
                <li key={i} className="rounded-2xl border border-line bg-ink/40 p-4 text-sm">
                  <LuQuote size={14} className="mb-2 text-gold/70" />
                  <p className="leading-relaxed text-snow/90">{r.text}</p>
                  {r.by && <p className="mt-2 text-xs text-mute">{r.by}</p>}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <a href={venue.src} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-mute transition hover:text-gold"><LuExternalLink size={15} />Source: {host(venue.src) || 'listing'}</a>
              {missing && gal && <a href={gal} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-snow/25 px-5 py-3 text-sm font-medium text-snow transition hover:border-gold hover:text-gold"><LuImage size={15} />View Gallery</a>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DineCard({ s, onOpen }) {
  const I = TYPE_ICON[s.category] || LuUtensils;
  const st = asStay(s);
  return (
    <article data-dine={s.id} className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-card transition hover:border-gold/40">
      <button type="button" onClick={() => onOpen(s)} className="relative block aspect-[4/3] overflow-hidden text-left" aria-label={`View details for ${s.name}`}>
        <StayImg src={s.images[0]} stay={st} label="Photo" galleryUrl={s.galleries[0] || undefined} className="transition duration-700 group-hover:scale-105" />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink/75 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-gold backdrop-blur"><I size={12} />{s.category}</span>
      </button>
      <div className="flex flex-1 flex-col p-6">
        <span className="flex items-center gap-1 text-xs text-mute"><LuMapPin size={13} className="text-gold" />{s.city}</span>
        <h3 className="mt-2 font-display text-2xl leading-tight text-snow">{s.name}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-mute">{s.desc}</p>
        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <span className="text-xs text-mute">{s.reviews.length} review{s.reviews.length === 1 ? '' : 's'}</span>
          <button type="button" onClick={() => onOpen(s)} className="rounded-full border border-snow/25 px-5 py-2.5 text-sm font-medium text-snow transition hover:border-gold hover:bg-gold hover:text-ink">View Details</button>
        </div>
      </div>
    </article>
  );
}

export function DiningBrowser({ onOpen }) {
  const [city, setCity] = useState('All');
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return DINING.filter((v) => (city === 'All' || v.city === city) && (cat === 'All' || v.category === cat) && (!t || v.name.toLowerCase().includes(t) || v.desc.toLowerCase().includes(t) || v.menuText.toLowerCase().includes(t)));
  }, [city, cat, q]);
  const pill = (on) => `rounded-full border px-4 py-2 text-sm font-medium transition ${on ? 'border-gold bg-gold text-ink' : 'border-line bg-card text-snow/80 hover:border-gold/60 hover:text-snow'}`;
  const count = (c) => DINING.filter((v) => (c === 'All' || v.city === c) && (cat === 'All' || v.category === cat)).length;
  return (
    <>
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center">
        <label className="relative block md:w-[420px]">
          <span className="sr-only">Search venues by name, description or menu</span>
          <LuSearch size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mute" />
          <input id="dine-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, description or menu item" className="w-full rounded-full border border-line bg-card py-3 pl-11 pr-4 text-sm text-snow placeholder:text-mute focus:border-gold focus:outline-none" />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {DINE_CATS.map((t) => <button key={t} type="button" aria-pressed={cat === t} onClick={() => setCat(t)} className={pill(cat === t)}>{t === 'All' ? 'All categories' : t === 'Cafe' ? 'Cafes' : t + 's'}</button>)}
        </div>
      </div>
      <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label="Filter venues by city or town">
        {DINE_CITIES.map((c) => <button key={c} type="button" aria-pressed={city === c} onClick={() => setCity(c)} className={pill(city === c)}>{c === 'All' ? 'All towns' : c}<span className="ml-1.5 text-[11px] opacity-60 tabular-nums">{count(c)}</span></button>)}
      </div>
      <p className="mb-8 min-h-6 text-sm text-mute" aria-live="polite">{list.length} {list.length === 1 ? 'venue' : 'venues'}{city !== 'All' ? ` in ${city}` : ''}{cat !== 'All' ? ` · ${cat}` : ''}{q ? ` matching “${q}”` : ''}</p>
      {list.length === 0 ? (
        <div className="rounded-3xl border border-line bg-card p-10 text-center text-mute">No venues match these filters. <button type="button" onClick={() => { setCity('All'); setCat('All'); setQ(''); }} className="text-gold underline underline-offset-4">Clear filters</button></div>
      ) : (
        <StayCarousel key={`${city}|${cat}|${q}`} list={list} onOpen={onOpen} Card={DineCard} label="Restaurants, bars and cafes" noun="venues" />
      )}
    </>
  );
}
