import { useEffect, useMemo, useRef, useState } from 'react';
import { LuChevronLeft, LuChevronRight, LuMapPin, LuSearch, LuX, LuStar, LuPhone, LuMail, LuGlobe, LuExternalLink, LuImage, LuBedDouble, LuHouse, LuHotel, LuQuote, LuChevronDown, LuUtensils, LuWine, LuCoffee } from 'react-icons/lu';
import STAYS from './listings.json';

export const STAY_CITIES = ['All', 'Harare', 'Bulawayo', 'Victoria Falls', 'Hwange', 'Gweru', 'Kadoma', 'Kwekwe', 'Mutare', 'Nyanga', 'Chimanimani', 'Masvingo', 'Kariba', 'Beitbridge'];
export const STAY_TYPES = ['All', 'Hotel', 'Lodge', 'Airbnb'];
export { STAYS };
export const TYPE_ICON = { Hotel: LuHotel, Lodge: LuBedDouble, Airbnb: LuHouse, Restaurant: LuUtensils, Bar: LuWine, Cafe: LuCoffee };
export const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
const telHref = (p) => 'tel:' + (p.match(/\+?[\d][\d\s()-]*/)?.[0] || p).replace(/[^\d+]/g, '');

/* Image with graceful fallback. A page link (not an image file) or a failed load shows a placeholder. */
export function StayImg({ src, stay, label, galleryUrl, big = false, className = '' }) {
  const [bad, setBad] = useState(!src);
  useEffect(() => setBad(!src), [src]);
  if (!bad) return <img src={src} alt={`${stay.name}: ${label}`} loading="lazy" decoding="async" referrerPolicy="no-referrer" draggable="false" onError={() => setBad(true)} className={`h-full w-full object-cover ${className}`} />;
  const I = TYPE_ICON[stay.type] || LuBedDouble;
  return (
    <div role="img" aria-label={`${stay.name}: ${label} not available`} className="relative flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden bg-[radial-gradient(120%_120%_at_30%_20%,#23232b_0%,#141418_60%,#0c0c0f_100%)] px-4 text-center">
      <I size={big ? 40 : 28} className="text-gold/70" />
      <p className={`font-display text-snow/80 ${big ? 'text-xl' : 'text-sm'}`}>{stay.city}</p>
      <p className="text-[10px] uppercase tracking-[0.18em] text-mute">{label} unavailable</p>
      {galleryUrl && (
        <a href={galleryUrl} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-gold/50 px-3 py-1 text-[11px] font-medium text-gold transition hover:bg-gold hover:text-ink">
          <LuImage size={12} />View Gallery
        </a>
      )}
    </div>
  );
}

const galleryFor = (s) => s.extGallery || s.roomGallery || s.src || s.web || '';

export function StayModal({ stay, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h); closeRef.current?.focus();
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', h); };
  }, [onClose]);
  const I = TYPE_ICON[stay.type] || LuBedDouble;
  const gal = galleryFor(stay);
  return (
    <div className="fade fixed inset-0 z-[70] flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm md:items-center md:p-6" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="stay-title" onClick={(e) => e.stopPropagation()} className="relative flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-line bg-card shadow-2xl md:rounded-3xl">
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close details" className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-ink/70 text-snow backdrop-blur transition hover:text-gold"><LuX size={20} /></button>
        <div className="overflow-y-auto">
          <div className="grid gap-px bg-line md:grid-cols-[1.4fr_1fr]">
            <div className="aspect-[16/10] bg-card"><StayImg src={stay.ext} stay={stay} label="Exterior photo" galleryUrl={stay.extGallery || gal} big /></div>
            <div className="aspect-[16/10] bg-card md:aspect-auto"><StayImg src={stay.room} stay={stay} label="Room photo" galleryUrl={stay.roomGallery || gal} big /></div>
          </div>
          <div className="p-6 md:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs"><span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 font-medium uppercase tracking-[0.14em] text-gold"><I size={13} />{stay.type}</span><span className="flex items-center gap-1 text-mute"><LuMapPin size={13} />{stay.city}</span></div>
            <h3 id="stay-title" className="mt-4 font-display text-3xl text-snow md:text-4xl">{stay.name}</h3>
            <p className="mt-4 max-w-2xl leading-relaxed text-mute">{stay.desc}</p>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <h4 className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-gold">Address</h4>
                <p className="flex items-start gap-2 text-sm text-snow"><LuMapPin size={16} className="mt-0.5 shrink-0 text-gold" />{stay.address}</p>
              </div>
              <div>
                <h4 className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-gold">Contact and booking</h4>
                <ul className="space-y-2 text-sm text-snow">
                  {stay.host && <li className="text-mute">{stay.host} on Airbnb</li>}
                  {stay.phones.map((p) => <li key={p} className="flex items-start gap-2"><LuPhone size={15} className="mt-0.5 shrink-0 text-gold" /><a href={telHref(p)} className="break-words underline decoration-line underline-offset-4 hover:text-gold">{p}</a></li>)}
                  {stay.emails.map((e) => <li key={e} className="flex items-start gap-2"><LuMail size={15} className="mt-0.5 shrink-0 text-gold" /><a href={`mailto:${e}`} className="break-all underline decoration-line underline-offset-4 hover:text-gold">{e}</a></li>)}
                  {stay.web && <li className="flex items-start gap-2"><LuGlobe size={15} className="mt-0.5 shrink-0 text-gold" /><a href={stay.web} target="_blank" rel="noopener noreferrer" className="break-all underline decoration-line underline-offset-4 hover:text-gold">{stay.type === 'Airbnb' ? 'Book on Airbnb' : host(stay.web)}</a></li>}
                </ul>
              </div>
            </div>

            <h4 className="mb-3 mt-8 text-xs font-medium uppercase tracking-[0.2em] text-gold">Guest reviews</h4>
            <ul className="grid gap-3 md:grid-cols-2">
              {stay.reviews.map((r, i) => (
                <li key={i} className="rounded-2xl border border-line bg-ink/40 p-4 text-sm">
                  <LuQuote size={14} className="mb-2 text-gold/70" />
                  <p className="leading-relaxed text-snow/90">{r.text}</p>
                  {r.by && <p className="mt-2 text-xs text-mute">{r.by}</p>}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <a href={stay.src} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-mute transition hover:text-gold"><LuExternalLink size={15} />Source: {host(stay.src) || 'listing'}</a>
              <div className="flex flex-wrap gap-3">
                {gal && (!stay.ext || !stay.room) && <a href={gal} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-snow/25 px-5 py-3 text-sm font-medium text-snow transition hover:border-gold hover:text-gold"><LuImage size={15} />View Gallery</a>}
                {stay.web && <a href={stay.web} target="_blank" rel="noopener noreferrer" className="rounded-full bg-gold px-7 py-3 text-sm font-bold uppercase tracking-[0.12em] text-ink transition hover:bg-amber">{stay.type === 'Airbnb' ? 'Book on Airbnb' : 'Visit website'}</a>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const PAGE = 9;
function StayCard({ s, onOpen }) {
  const I = TYPE_ICON[s.type] || LuBedDouble;
  return (
    <article data-stay={s.id} className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-card transition hover:border-gold/40">
      <button type="button" onClick={() => onOpen(s)} className="relative block aspect-[4/3] overflow-hidden text-left" aria-label={`View details for ${s.name}`}>
        <StayImg src={s.ext} stay={s} label="Exterior photo" galleryUrl={s.extGallery || undefined} className="transition duration-700 group-hover:scale-105" />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink/75 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-gold backdrop-blur"><I size={12} />{s.type}</span>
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

export function StayCarousel({ list, onOpen, Card = StayCard, label = 'Stays', noun = 'stays' }) {
  const ref = useRef(null);
  const [page, setPage] = useState(0);
  const pages = Math.ceil(list.length / PAGE);
  const slides = Array.from({ length: pages }, (_, i) => list.slice(i * PAGE, i * PAGE + PAGE));
  const goTo = (i) => {
    const el = ref.current; if (!el) return;
    const n = Math.max(0, Math.min(pages - 1, i));
    el.scrollTo({ left: n * el.clientWidth, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const onScroll = () => { const el = ref.current; if (el) setPage(Math.round(el.scrollLeft / el.clientWidth)); };
  const arrow = 'grid size-12 place-items-center rounded-full border border-line bg-card text-snow transition hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-30';
  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={(e) => { if (e.key === 'ArrowLeft') goTo(page - 1); if (e.key === 'ArrowRight') goTo(page + 1); }}>
      <div ref={ref} onScroll={onScroll} className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {slides.map((grp, i) => (
          <div key={i} role="group" aria-roledescription="slide" aria-label={`Slide ${i + 1} of ${pages}`} className="min-w-0 shrink-0 basis-full snap-start px-px">
            <div className="grid grid-cols-3 gap-6">{grp.map((s) => <Card key={s.id} s={s} onOpen={onOpen} />)}</div>
          </div>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-between gap-4">
        <p className="text-sm tabular-nums text-mute">Showing {page * PAGE + 1}–{Math.min(list.length, page * PAGE + PAGE)} of {list.length}</p>
        <div className="flex items-center gap-2" role="group" aria-label="Choose slide">
          {slides.map((_, i) => <button key={i} type="button" onClick={() => goTo(i)} aria-label={`Go to slide ${i + 1}`} aria-current={i === page} className={`h-2 rounded-full transition-all ${i === page ? 'w-8 bg-gold' : 'w-2 bg-line hover:bg-gold/50'}`} />)}
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={() => goTo(page - 1)} disabled={page === 0} aria-label={`Previous 9 ${noun}`} className={arrow}><LuChevronLeft size={20} /></button>
          <button type="button" onClick={() => goTo(page + 1)} disabled={page >= pages - 1} aria-label={`Next 9 ${noun}`} className={arrow}><LuChevronRight size={20} /></button>
        </div>
      </div>
    </div>
  );
}

export function Sleep({ city, setCity, onOpen, Section }) {
  const [type, setType] = useState('All');
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return STAYS.filter((s) => (city === 'All' || s.city === city) && (type === 'All' || s.type === type) && (!t || s.name.toLowerCase().includes(t) || s.desc.toLowerCase().includes(t)));
  }, [city, type, q]);
  const pill = (on) => `rounded-full border px-4 py-2 text-sm font-medium transition ${on ? 'border-gold bg-gold text-ink' : 'border-line bg-card text-snow/80 hover:border-gold/60 hover:text-snow'}`;
  const count = (c) => STAYS.filter((s) => (c === 'All' || s.city === c) && (type === 'All' || s.type === type)).length;
  return (
    <>
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center">
        <label className="relative block md:w-[420px]">
          <span className="sr-only">Search stays by name or description</span>
          <LuSearch size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mute" />
          <input id="stay-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or description" className="w-full rounded-full border border-line bg-card py-3 pl-11 pr-4 text-sm text-snow placeholder:text-mute focus:border-gold focus:outline-none" />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
          {STAY_TYPES.map((t) => <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className={pill(type === t)}>{t === 'All' ? 'All types' : t}</button>)}
        </div>
      </div>
      <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by city or town">
        {STAY_CITIES.map((c) => <button key={c} type="button" aria-pressed={city === c} onClick={() => setCity(c)} className={pill(city === c)}>{c === 'All' ? 'All towns' : c}<span className="ml-1.5 text-[11px] opacity-60 tabular-nums">{count(c)}</span></button>)}
      </div>
      <p className="mb-8 min-h-6 text-sm text-mute" aria-live="polite">{list.length} {list.length === 1 ? 'stay' : 'stays'}{city !== 'All' ? ` in ${city}` : ''}{type !== 'All' ? ` · ${type}` : ''}{q ? ` matching “${q}”` : ''}</p>
      {list.length === 0 ? (
        <div className="rounded-3xl border border-line bg-card p-10 text-center text-mute">No stays match these filters. <button type="button" onClick={() => { setCity('All'); setType('All'); setQ(''); }} className="text-gold underline underline-offset-4">Clear filters</button></div>
      ) : (
        <StayCarousel key={`${city}|${type}|${q}`} list={list} onOpen={onOpen} />
      )}
    </>
  );
}
