import { useCallback, useEffect, useRef, useState } from 'react';
import {
  LuHouse, LuUtensils, LuBedDouble, LuCompass, LuSparkles, LuWifi, LuWaves, LuBinoculars, LuFlower2, LuWine,
  LuSnowflake, LuMapPin, LuCalendarDays, LuUsers, LuSearch, LuChevronLeft, LuChevronRight, LuX, LuStar, LuPlane,
  LuPlay, LuArrowUpRight, LuMinus, LuPlus, LuChevronDown, LuCheck, LuLuggage, LuSettings2, LuArrowRight, LuMusic2, LuArrowUp, LuFuel, LuGauge, LuCarFront, LuMessageCircle,
} from 'react-icons/lu';
import { Logo, Scene, Vehicle } from './art.jsx';
import { DESTINATIONS, DEST_TO_CITY, AIRLINES, PLACES, ACTIVITIES, CARS, WORLD, TIKS, NAV } from './data.js';
import { Sleep as StaysBrowser, StayModal, STAYS } from './stays.jsx';
import { Advert } from './advert.jsx';
import { sendWhatsApp, lines, WA_DISPLAY } from './whatsapp.js';
import { DiningBrowser, DineModal, DineCard, DINING } from './dining.jsx';

const TIKTOK = 'https://www.tiktok.com/@zim365travel';
const NAV_ICON = { home: LuHouse, eat: LuUtensils, sleep: LuBedDouble, do: LuCompass, experience: LuSparkles };
const AMEN_ICON = { wifi: LuWifi, pool: LuWaves, safari: LuBinoculars, spa: LuFlower2, dining: LuUtensils, bar: LuWine, ac: LuSnowflake };

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const iso = (d) => d.toISOString().slice(0, 10);
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const fmt = (s) => new Date(s + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const nightsBetween = (a, b) => Math.max(0, Math.round((new Date(b) - new Date(a)) / 86400000));

/* ---------------- brand mark (the plane) ---------------- */
function PlaneImgs() {
  return (<><img className="w" src="media/plane-white.png" alt="" draggable="false" /><img className="g" src="media/plane-gold.png" alt="" draggable="false" /></>);
}
function PlaneMark({ onClick, className = '' }) {
  return (
    <button type="button" onClick={onClick} aria-label="Zim365 Travel, back to home" className={`mark ${className}`}><PlaneImgs /></button>
  );
}

/* ---------------- reveal on scroll ---------------- */
function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setSeen(true); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${seen ? 'in' : ''} ${className}`}>{children}</Tag>;
}

/* ---------------- media ---------------- */
function Photo({ item, className = '', hover = true }) {
  if (item.scene) return <Scene kind={item.scene} className={`h-full w-full ${hover ? 'transition duration-700 group-hover:scale-105' : ''} ${className}`} />;
  return (
    <img
      src={`media/${item.img}`}
      alt=""
      loading="lazy"
      draggable="false"
      style={{ objectPosition: item.pos || '50% 50%' }}
      className={`h-full w-full object-cover ${hover ? 'transition duration-700 group-hover:scale-105' : ''} ${className}`}
    />
  );
}

/* ---------------- section header ---------------- */
function SectionHead({ eyebrow, title, em, children }) {
  return (
    <Reveal className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.28em] text-gold">{eyebrow}</p>
        <h2 className="font-display text-4xl leading-[1.05] text-snow text-balance md:text-6xl">
          {title} {em && <em className="font-normal italic text-gold">{em}</em>}
        </h2>
      </div>
      {children}
    </Reveal>
  );
}

/* ---------------- carousel (arrows, drag, touch, snap) ---------------- */
function Carousel({ label, children, itemWidth = 'w-[80%] sm:w-[340px]' }) {
  const ref = useRef(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: 0 });
  const [dragging, setDragging] = useState(false);
  const [state, setState] = useState({ prev: false, next: true, p: 0 });

  const update = useCallback(() => {
    const el = ref.current; if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setState({ prev: el.scrollLeft > 4, next: el.scrollLeft < max - 4, p: max > 0 ? el.scrollLeft / max : 0 });
  }, []);
  useEffect(() => {
    update();
    const el = ref.current;
    const ro = new ResizeObserver(update); ro.observe(el);
    return () => ro.disconnect();
  }, [update]);

  const go = (dir) => { const el = ref.current; el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.8), behavior: reduceMotion() ? 'auto' : 'smooth' }); };
  const down = (e) => { if (e.pointerType !== 'mouse') return; const el = ref.current; drag.current = { down: true, x: e.clientX, left: el.scrollLeft, moved: 0 }; };
  const move = (e) => {
    const d = drag.current; if (!d.down) return;
    const dx = e.clientX - d.x; d.moved = Math.max(d.moved, Math.abs(dx));
    if (d.moved > 6 && !dragging) { setDragging(true); ref.current.setPointerCapture?.(e.pointerId); }
    if (d.moved > 6) ref.current.scrollLeft = d.left - dx / (window.__fitScale || 1);
  };
  const up = (e) => { const d = drag.current; if (!d.down) return; d.down = false; setDragging(false); try { ref.current.releasePointerCapture?.(e.pointerId); } catch (_) {} };
  const clickCapture = (e) => { if (drag.current.moved > 6) { e.preventDefault(); e.stopPropagation(); drag.current.moved = 0; } };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="mb-5 flex items-center justify-between gap-6">
        <div className="h-px flex-1 bg-line" aria-hidden="true"><div className="h-px bg-gold transition-[width] duration-200" style={{ width: `${Math.max(8, state.p * 100)}%` }} /></div>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} disabled={!state.prev} aria-label={`Previous ${label}`} className="grid size-11 place-items-center rounded-full border border-line bg-card text-snow transition hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-30"><LuChevronLeft size={20} /></button>
          <button type="button" onClick={() => go(1)} disabled={!state.next} aria-label={`Next ${label}`} className="grid size-11 place-items-center rounded-full border border-line bg-card text-snow transition hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-30"><LuChevronRight size={20} /></button>
        </div>
      </div>
      <div
        ref={ref}
        onScroll={update}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up}
        onClickCapture={clickCapture}
        className={`no-scrollbar -mx-4 flex gap-5 overflow-x-auto px-4 pb-2 md:-mx-10 md:px-10 ${dragging ? 'cursor-grabbing select-none' : 'cursor-grab snap-x snap-mandatory'}`}
        style={{ scrollPaddingLeft: '1rem' }}
      >
        {Array.isArray(children) ? children.map((c, i) => <div key={i} className={`${itemWidth} shrink-0 snap-start [&>*]:h-full`}>{c}</div>) : children}
      </div>
    </div>
  );
}

/* ---------------- adaptive dock ---------------- */
function Dock({ active, onGo }) {
  const items = [NAV[1], NAV[2], { id: 'logo' }, NAV[3], NAV[4]];
  return (
    <nav aria-label="Primary" className="glass fixed inset-x-0 bottom-0 z-50 border-x-0 border-b-0 md:inset-x-auto md:bottom-auto md:right-[max(1.5rem,env(safe-area-inset-right,0px))] md:top-1/2 md:-translate-y-1/2 md:rounded-full md:border">
      <ul className="flex items-stretch justify-around gap-1 px-[max(0.5rem,env(safe-area-inset-left,0px))] pb-[max(0.5rem,env(safe-area-inset-bottom,0px))] pt-2 md:flex-col md:items-center md:justify-start md:px-2 md:pb-2">
        {items.map((n) => {
          if (n.id === 'logo') {
            const on = active === 'home';
            return (
              <li key="logo" className="relative flex w-[76px] flex-none justify-center md:w-auto">
                <button type="button" onClick={() => onGo('home')} aria-label="Zim365 Travel, home" aria-current={on ? 'true' : undefined} className={`mark-host group relative -mt-9 grid size-[68px] place-items-center rounded-full border bg-ink shadow-[0_10px_28px_rgba(0,0,0,0.65)] transition hover:border-gold md:mt-0 md:size-12 md:bg-transparent md:shadow-none ${on ? 'border-gold ring-2 ring-gold/30' : 'border-gold/40'}`}>
                  <span className="mark size-9 md:size-7" aria-hidden="true"><PlaneImgs /></span>
                  <span role="tooltip" className="pointer-events-none absolute right-full mr-4 hidden whitespace-nowrap rounded-lg border border-line bg-card px-3 py-1.5 text-xs font-medium text-snow opacity-0 shadow-xl transition group-hover:opacity-100 group-focus-visible:opacity-100 md:block">Home</span>
                </button>
              </li>
            );
          }
          const Icon = NAV_ICON[n.id];
          const on = active === n.id;
          return (
            <li key={n.id} className="relative flex-1 md:flex-none">
              <button
                type="button"
                onClick={() => onGo(n.id)}
                aria-label={n.label}
                aria-current={on ? 'true' : undefined}
                className={`group relative flex w-full flex-col items-center gap-1 rounded-xl py-1.5 transition md:size-12 md:justify-center md:rounded-full md:py-0 ${on ? 'text-gold md:bg-gold/15 md:ring-1 md:ring-gold/50' : 'text-snow/70 hover:text-snow md:hover:bg-white/10'}`}
              >
                <span className={`absolute -top-2 h-0.5 w-8 rounded-full bg-gold transition-opacity md:hidden ${on ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true" />
                <Icon size={22} strokeWidth={on ? 2.2 : 1.8} />
                <span className="text-[11px] font-medium md:hidden">{n.label}</span>
                <span role="tooltip" className="pointer-events-none absolute right-full mr-4 hidden whitespace-nowrap rounded-lg border border-line bg-card px-3 py-1.5 text-xs font-medium text-snow opacity-0 shadow-xl transition group-hover:opacity-100 group-focus-visible:opacity-100 md:block">{n.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ---------------- booking bar ---------------- */
function useOutside(ref, cb) {
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) cb(); };
    document.addEventListener('pointerdown', h);
    return () => document.removeEventListener('pointerdown', h);
  }, [ref, cb]);
}

function Counter({ label, hint, value, min, max, onChange, id }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <div><p id={id} className="text-sm font-medium text-snow">{label}</p><p className="text-xs text-mute">{hint}</p></div>
      <div className="flex items-center gap-3" role="group" aria-labelledby={id}>
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`Fewer ${label.toLowerCase()}`} className="grid size-9 place-items-center rounded-full border border-line text-snow transition hover:border-gold disabled:opacity-30"><LuMinus size={16} /></button>
        <span className="w-5 text-center text-base font-medium tabular-nums text-snow" aria-live="polite">{value}</span>
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`More ${label.toLowerCase()}`} className="grid size-9 place-items-center rounded-full border border-line text-snow transition hover:border-gold disabled:opacity-30"><LuPlus size={16} /></button>
      </div>
    </div>
  );
}

function BookingBar({ onSearch }) {
  const today = new Date();
  const [dest, setDest] = useState('Victoria Falls');
  const [from, setFrom] = useState(iso(addDays(today, 24)));
  const [to, setTo] = useState(iso(addDays(today, 28)));
  const [adults, setAdults] = useState(2);
  const [kids, setKids] = useState(0);
  const [openD, setOpenD] = useState(false);
  const [openG, setOpenG] = useState(false);
  const [err, setErr] = useState('');
  const dRef = useRef(null), gRef = useRef(null);
  useOutside(dRef, useCallback(() => setOpenD(false), []));
  useOutside(gRef, useCallback(() => setOpenG(false), []));

  const submit = (e) => {
    e.preventDefault();
    if (!from || !to) return setErr('Choose your check-in and check-out dates.');
    if (to <= from) return setErr('Check-out must be after check-in.');
    setErr('');
    onSearch({ dest, from, to, adults, kids });
  };
  const fieldCls = 'flex min-w-0 flex-col gap-0.5 rounded-full px-6 py-2 transition hover:bg-white/5 focus-within:bg-white/5';
  const lab = 'flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-gold';

  return (
    <form onSubmit={submit} className="glass rounded-full p-1.5 shadow-2xl shadow-black/40" aria-label="Search trips">
      <div className="grid grid-cols-[1.25fr_1fr_1fr_1.05fr_auto] items-stretch gap-1">
        <div ref={dRef} className={`${fieldCls} relative`}>
          <label id="dest-l" className={lab}><LuMapPin size={14} />Destination</label>
          <button type="button" aria-haspopup="listbox" aria-expanded={openD} aria-labelledby="dest-l dest-v" onClick={() => setOpenD((o) => !o)} className="flex items-center justify-between gap-2 text-left text-base font-medium text-snow">
            <span id="dest-v" className="truncate">{dest}</span><LuChevronDown size={16} className={`shrink-0 text-mute transition ${openD ? 'rotate-180' : ''}`} />
          </button>
          {openD && (
            <ul role="listbox" aria-labelledby="dest-l" className="fade absolute bottom-full left-0 z-30 mb-3 w-full min-w-[15rem] overflow-hidden rounded-2xl border border-line bg-card p-1.5 shadow-2xl">
              {DESTINATIONS.map((d) => (
                <li key={d} role="option" aria-selected={d === dest}>
                  <button type="button" onClick={() => { setDest(d); setOpenD(false); }} className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition hover:bg-white/5 ${d === dest ? 'text-gold' : 'text-snow'}`}>{d}{d === dest && <LuCheck size={15} />}</button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={fieldCls}>
          <label htmlFor="checkin" className={lab}><LuCalendarDays size={14} />Check-in</label>
          <input id="checkin" type="date" value={from} min={iso(today)} onChange={(e) => { setFrom(e.target.value); if (to <= e.target.value) setTo(iso(addDays(new Date(e.target.value), 1))); }} className="w-full min-w-0 bg-transparent text-base font-medium text-snow [color-scheme:dark] focus:outline-none" />
        </div>
        <div className={fieldCls}>
          <label htmlFor="checkout" className={lab}><LuCalendarDays size={14} />Check-out</label>
          <input id="checkout" type="date" value={to} min={from || iso(today)} onChange={(e) => setTo(e.target.value)} className="w-full min-w-0 bg-transparent text-base font-medium text-snow [color-scheme:dark] focus:outline-none" />
        </div>

        <div ref={gRef} className={`${fieldCls} relative`}>
          <span id="guest-l" className={lab}><LuUsers size={14} />Guests</span>
          <button type="button" aria-expanded={openG} aria-labelledby="guest-l guest-v" onClick={() => setOpenG((o) => !o)} className="flex items-center justify-between gap-2 text-left text-base font-medium text-snow">
            <span id="guest-v" className="truncate">{adults} adult{adults > 1 ? 's' : ''}{kids > 0 ? `, ${kids} child${kids > 1 ? 'ren' : ''}` : ''}</span><LuChevronDown size={16} className={`shrink-0 text-mute transition ${openG ? 'rotate-180' : ''}`} />
          </button>
          {openG && (
            <div className="fade absolute bottom-full right-0 z-30 mb-3 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-line bg-card p-4 shadow-2xl">
              <Counter id="ad-l" label="Adults" hint="Age 13 and over" value={adults} min={1} max={12} onChange={setAdults} />
              <div className="my-1 h-px bg-line" />
              <Counter id="ch-l" label="Children" hint="Ages 0 to 12" value={kids} min={0} max={8} onChange={setKids} />
              <button type="button" onClick={() => setOpenG(false)} className="mt-3 w-full rounded-xl bg-white/5 py-2 text-sm font-medium text-snow transition hover:bg-white/10">Done</button>
            </div>
          )}
        </div>

        <button type="submit" className="flex items-center justify-center gap-2 rounded-full bg-gold px-8 text-sm font-bold uppercase tracking-[0.14em] text-ink transition hover:bg-amber focus-visible:bg-amber">
          <LuSearch size={18} />Explore Trips
        </button>
      </div>
      {err && <p role="alert" className="px-6 pb-2 pt-3 text-sm text-amber">{err}</p>}
    </form>
  );
}

/* ---------------- hero ---------------- */
function Hero({ onSearch, onGo }) {
  return (
    <header className="relative isolate flex min-h-[var(--hero-h,100svh)] flex-col justify-between overflow-hidden">
      <video className="absolute inset-0 -z-20 h-full w-full object-cover" src="media/hero.mp4" poster="media/poster.jpg" autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 -z-10 h-44 bg-gradient-to-b from-black/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-72 bg-gradient-to-t from-black/70 to-transparent" />
      <h1 className="sr-only">Zim365 Travel: discover the untamed soul of Zimbabwe</h1>

      <div className="gutter mx-auto flex w-full max-w-[1320px] items-center justify-between pt-[max(1.25rem,env(safe-area-inset-top,0px))] md:pt-8">
        <PlaneMark onClick={() => onGo('home')} className="size-16 md:size-20" />
        <a href={TIKTOK} target="_blank" rel="noopener noreferrer" className="glass hidden items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-snow transition hover:border-gold sm:flex"><LuMusic2 size={16} className="text-gold" />@zim365travel</a>
      </div>

      <div className="gutter mx-auto w-full max-w-[1320px] pb-28 md:pb-12">
        <BookingBar onSearch={onSearch} />
      </div>
    </header>
  );
}

/* ---------------- airline marquee (app-icon tiles) ---------------- */
function Airlines() {
  const row = [...AIRLINES, ...AIRLINES];
  return (
    <section aria-label="Partner airlines" className="border-y border-line bg-ink py-12">
      <p className="gutter mb-8 text-center text-[11px] font-medium uppercase tracking-[0.3em] text-mute">Fly in with</p>
      <div className="marquee overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="marquee-track flex items-center">
          {row.map((a, i) => (
            <li key={i} aria-hidden={i >= AIRLINES.length ? 'true' : undefined} className="shrink-0 px-4">
              <img src={`media/${a.img}`} alt={i < AIRLINES.length ? a.name : ''} title={a.name} loading="lazy" draggable="false" className="size-[116px] cursor-pointer rounded-[24%] object-cover opacity-90 shadow-[0_12px_26px_rgba(0,0,0,0.55)] ring-1 ring-white/15 transition duration-300 hover:-translate-y-2 hover:scale-110 hover:opacity-100 hover:shadow-[0_18px_34px_rgba(212,175,55,0.25)]" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- eat ---------------- */
function Eat({ onOpenVenue }) {
  return (
    <section id="eat" className="scroll-mt-4 bg-ink py-20 md:py-28">
      <div className="gutter mx-auto max-w-[1320px]">
        <SectionHead eyebrow="Eat & Drink" title="Taste Zimbabwe," em="slowly">
          <p className="max-w-sm text-base leading-relaxed text-mute">Shared pots, river gin and drums after dark. These are the tables people talk about long after the trip.</p>
        </SectionHead>
        <DiningBrowser onOpen={onOpenVenue} />
      </div>
    </section>
  );
}

/* ---------------- sleep ---------------- */
function SleepSection({ city, setCity, onOpen }) {
  return (
    <section id="sleep" className="scroll-mt-4 border-t border-line bg-[#0c0c0f] py-20 md:py-28">
      <div className="gutter mx-auto max-w-[1320px]">
        <SectionHead eyebrow="Sleep" title="Stay somewhere" em="unforgettable">
          <p className="max-w-sm text-base leading-relaxed text-mute">One hundred hotels, lodges and Airbnbs across thirteen towns, from Harare to the Falls and the Eastern Highlands.</p>
        </SectionHead>
        <StaysBrowser city={city} setCity={setCity} onOpen={onOpen} />
      </div>
    </section>
  );
}

/* ---------------- homepage: places to eat ---------------- */
function EatPreview({ onOpen, onGo }) {
  return (
    <section id="eat-preview" aria-label="Places to eat" className="overflow-hidden border-t border-line bg-ink py-16 md:py-20">
      <div className="gutter mx-auto max-w-[1320px]">
        <SectionHead eyebrow="Places to eat" title="Tables worth" em="travelling for">
          <div className="flex max-w-sm flex-col items-start gap-4">
            <p className="text-base leading-relaxed text-mute">Restaurants, bars and cafes from Harare to the Falls. Swipe, drag or use the arrows.</p>
            <button type="button" onClick={() => onGo('eat')} className="inline-flex items-center gap-2 text-sm font-medium text-gold underline-offset-4 hover:underline">Browse all {DINING.length} venues<LuArrowRight size={16} /></button>
          </div>
        </SectionHead>
        <Carousel label="places to eat" itemWidth="w-[80%] sm:w-[360px]">
          {DINING.map((v) => <DineCard key={v.id} s={v} onOpen={onOpen} />)}
        </Carousel>
      </div>
    </section>
  );
}

/* ---------------- do (destinations) ---------------- */
function Do() {
  return (
    <section id="do" className="scroll-mt-4 overflow-hidden border-t border-line bg-ink py-20 md:py-28">
      <div className="gutter mx-auto max-w-[1320px]">
        <SectionHead eyebrow="Do" title="Where the wild things" em="happen">
          <p className="max-w-sm text-base leading-relaxed text-mute">Six places that make Zimbabwe worth the flight. Drag, swipe or use the arrows to explore.</p>
        </SectionHead>
        <Reveal>
          <Carousel label="destinations">
            {PLACES.map((p) => (
              <article key={p.id} className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-card">
                <Photo item={p} />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <span className="absolute left-5 top-5 flex items-center gap-1.5 rounded-full bg-ink/70 px-3 py-1.5 text-xs text-snow backdrop-blur"><LuMapPin size={13} className="text-gold" />{p.region}</span>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-3xl leading-tight text-snow">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-snow/75">{p.blurb}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <p className="text-sm text-mute">From <span className="font-display text-2xl text-gold">${p.price}</span> <span className="text-xs">pp / day</span></p>
                    <span className="grid size-10 place-items-center rounded-full bg-snow text-ink transition group-hover:bg-gold"><LuArrowUpRight size={18} /></span>
                  </div>
                </div>
              </article>
            ))}
          </Carousel>
        </Reveal>
        <Reveal className="mt-12">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.22em] text-mute">Add to your days</p>
          <ul className="flex flex-wrap gap-2.5">{ACTIVITIES.map((a) => <li key={a} className="rounded-full border border-line bg-card px-4 py-2 text-sm text-snow/85">{a}</li>)}</ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- experience ---------------- */
function World({ onBook }) {
  return (
    <div className="mb-24 md:mb-32">
      <SectionHead eyebrow="Experience · Fly beyond" title="Zimbabwe is the" em="start">
        <p className="max-w-sm text-base leading-relaxed text-mute">Add a city break to your safari. Sample return fares from Harare, shown for illustration.</p>
      </SectionHead>
      <div className="grid gap-5 md:grid-cols-2">
        {WORLD.map((w, i) => (
          <Reveal key={w.city} delay={(i % 2) * 80} className={i === 0 ? 'md:col-span-2' : ''}>
            <button type="button" onClick={() => onBook(w)} className={`group relative block w-full overflow-hidden rounded-3xl border border-line text-left ${i === 0 ? 'aspect-[2.4/1] min-h-[190px]' : 'aspect-[2.2/1] min-h-[170px]'}`} aria-label={`Flights to ${w.city} from $${w.from}`}>
              <img src={`media/${w.img}`} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" style={{ objectPosition: '50% 50%' }} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-7">
                <div>
                  <p className="flex items-center gap-2 text-sm text-snow"><LuPlane size={15} className="rotate-45 text-gold" />Harare to {w.city}</p>
                  <p className="mt-1 text-xs text-mute">{w.via}</p>
                </div>
                <p className="shrink-0 text-right text-xs text-mute">from<br /><span className="font-display text-3xl text-gold tabular-nums">${w.from}</span></p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

const STAT_ICONS = { seats: LuUsers, bags: LuLuggage, gear: LuSettings2, fuel: LuFuel, drive: LuGauge, doors: LuCarFront };
const STAT_LABEL = { seats: 'Seating', bags: 'Luggage', gear: 'Gearbox', fuel: 'Fuel', drive: 'Drive', doors: 'Doors' };

function CarHire({ onSpot }) {
  const timer = useRef(null);
  return (
    <div className="mb-24 md:mb-32">
      <SectionHead eyebrow="Experience · Car hire" title="Drive your own" em="safari">
        <p className="max-w-sm text-base leading-relaxed text-mute">Seven white vehicles, from a city hatchback to a full-size coach. Hover or tap one to open its spec sheet.</p>
      </SectionHead>
      <Reveal>
        <Carousel label="vehicles" itemWidth="w-[86%] sm:w-[400px]">
          {CARS.map((c) => (
            <article
              key={c.id}
              tabIndex={0}
              role="button"
              aria-label={`${c.name}, from $${c.price} a day. Open spec sheet`}
              onPointerEnter={(e) => { if (e.pointerType !== 'mouse') return; const el = e.currentTarget.querySelector('[data-stage]'); clearTimeout(timer.current); timer.current = setTimeout(() => onSpot(c, el), 110); }}
              onPointerLeave={() => clearTimeout(timer.current)}
              onClick={(e) => onSpot(c, e.currentTarget.querySelector('[data-stage]'))}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSpot(c, e.currentTarget.querySelector('[data-stage]')); } }}
              className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-line bg-card transition hover:border-gold/50"
            >
              <div data-stage className="relative aspect-[4/3] overflow-hidden bg-[#eceef2]">
                <img src={`media/${c.img}`} alt="" loading="lazy" draggable="false" className="h-full w-full object-contain mix-blend-multiply" />
                <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-gold">{c.klass}</span>
              </div>
              <div className="flex flex-1 items-end justify-between gap-4 p-6">
                <div>
                  <h3 className="font-display text-2xl text-snow">{c.name}</h3>
                  <p className="mt-1 text-sm text-mute">{c.seats} · {c.bags} · {c.gear}</p>
                </div>
                <p className="shrink-0 text-right text-xs text-mute">from<br /><span className="font-display text-3xl text-gold tabular-nums">${c.price}</span><span className="text-xs"> / day</span></p>
              </div>
            </article>
          ))}
        </Carousel>
      </Reveal>
    </div>
  );
}

/* hover/tap spotlight: the photo swells, the rest of the site goes dark, a spec sheet opens beside it */
function CarSpotlight({ spot, onClose, onBook }) {
  const { car, rect } = spot;
  const sc = window.__fitScale || 1, W = window.__fitW || 1280, H = window.__fitH || 800;
  const GW = 980, GH = 500, IW = 590;
  const rx = rect.left / sc, ry = rect.top / sc, rw = rect.width / sc;
  const cx = rx + rw / 2, cy = (rect.top + rect.height / 2) / sc;
  const L = Math.min(Math.max(cx - IW / 2, 16), Math.max(16, W - 16 - GW));
  const T = Math.min(Math.max(cy - GH / 2, 16), Math.max(16, H - 16 - GH));
  const k = rw / IW;
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const armed = useRef(false);
  const close = useCallback(() => { setClosing(true); setTimeout(onClose, 260); }, [onClose]);
  useEffect(() => {
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
    const t = setTimeout(() => { armed.current = true; }, 550);
    const h = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', h);
    return () => { cancelAnimationFrame(raf); clearTimeout(t); window.removeEventListener('keydown', h); };
  }, [close]);
  const stats = ['seats', 'bags', 'gear', 'fuel', 'drive', 'doors'];
  return (
    <div className="absolute inset-0 z-[90]" role="dialog" aria-modal="true" aria-label={`${car.name} spec sheet`}>
      <div onClick={close} className={`absolute inset-0 bg-black/88 backdrop-blur-[3px] transition-opacity duration-300 ${open && !closing ? 'opacity-100' : 'opacity-0'}`} />
      <div
        onPointerLeave={(e) => { if (armed.current && e.pointerType === 'mouse') close(); }}
        className="absolute overflow-hidden rounded-3xl shadow-[0_40px_120px_rgba(0,0,0,0.8)]"
        style={{ left: L, top: T, width: GW, height: GH, transformOrigin: '0 0', opacity: closing ? 0 : 1, transform: open ? 'none' : `translate(${rx - L}px, ${ry - T}px) scale(${k})`, transition: 'transform .55s cubic-bezier(.2,.8,.2,1), opacity .25s ease' }}
      >
        <div className="absolute left-0 top-0 grid place-items-center bg-[#eceef2]" style={{ width: IW, height: GH }}>
          <img src={`media/${car.img}`} alt={car.name} draggable="false" className="w-full object-contain mix-blend-multiply" />
        </div>
        <aside className="absolute top-0 flex flex-col border-l border-line bg-card p-8 transition-all duration-500" style={{ left: IW, width: GW - IW, height: GH, opacity: open && !closing ? 1 : 0, transform: open ? 'none' : 'translateX(-30px)', transitionDelay: open ? '.22s' : '0s' }}>
          <button type="button" onClick={close} aria-label="Close spec sheet" className="absolute right-4 top-4 grid size-9 place-items-center rounded-full text-mute transition hover:text-gold"><LuX size={18} /></button>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold">Spec sheet · {car.klass}</p>
          <h3 className="mt-2 font-display text-3xl leading-tight text-snow">{car.name}</h3>
          <p className="mt-2 text-[13px] leading-relaxed text-mute">{car.note}</p>
          <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4">
            {stats.map((key) => {
              const I = STAT_ICONS[key];
              return (
                <div key={key} className="flex items-start gap-2.5">
                  <I size={16} className="mt-0.5 shrink-0 text-gold" />
                  <div><dt className="text-[10px] uppercase tracking-[0.16em] text-mute">{STAT_LABEL[key]}</dt><dd className="text-sm text-snow">{car[key]}</dd></div>
                </div>
              );
            })}
          </dl>
          <ul className="mt-5 flex flex-wrap gap-1.5">{car.features.map((f) => <li key={f} className="rounded-full border border-line px-2.5 py-1 text-[11px] text-snow/85">{f}</li>)}</ul>
          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
            <p className="whitespace-nowrap text-xs text-mute">from <span className="font-display text-3xl text-snow tabular-nums">${car.price}</span> / day</p>
            <button type="button" onClick={() => onBook(car)} className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gold px-5 py-3 text-[11px] font-bold uppercase tracking-[0.08em] text-ink transition hover:bg-amber">Book this vehicle<LuArrowRight size={15} /></button>
          </div>
        </aside>
      </div>
    </div>
  );
}

const PLACES_PICKUP = ['Harare International Airport', 'Harare city centre', 'Victoria Falls Airport', 'Victoria Falls town', 'Bulawayo Airport', 'Hwange / Kariba lodge delivery'];

function VehicleBooking({ carId, setCarId, say, sendWA }) {
  const today = new Date();
  const [f, setF] = useState({ pick: PLACES_PICKUP[0], drop: 'Same as pick-up', from: iso(addDays(today, 24)), to: iso(addDays(today, 28)), time: '09:00', driver: 'Self-drive', name: '', phone: '', email: '', notes: '' });
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(null);
  const [waUrl, setWaUrl] = useState('');
  const car = CARS.find((c) => c.id === carId) || CARS[0];
  const days = Math.max(1, nightsBetween(f.from, f.to));
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));
  const input = 'w-full rounded-xl border border-line bg-ink px-4 py-3 text-sm text-snow [color-scheme:dark] placeholder:text-mute/70 transition focus:border-gold focus:outline-none';
  const lab = 'mb-1.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-gold';
  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim()) return setErr('Add your full name.');
    if (!f.phone.trim() && !f.email.trim()) return setErr('Add a phone number or an email so we can reach you.');
    if (!f.from || !f.to || f.to <= f.from) return setErr('Return date must be after the pick-up date.');
    setErr('');
    const msg = lines('Vehicle booking request', [['Vehicle', `${car.name} (${car.klass})`], ['Daily rate', `$${car.price}`], ['Pick-up', `${f.pick} on ${fmt(f.from)} at ${f.time}`], ['Drop-off', `${f.drop} on ${fmt(f.to)}`], ['Days', days], ['Estimated total', `$${(car.price * days).toLocaleString()}`], ['Driver', f.driver], ['Name', f.name], ['Phone', f.phone], ['Email', f.email], ['Notes', f.notes]]);
    const r = sendWA(msg); setWaUrl(r.url);
    setSent({ ...f, car, days });
  };
  return (
    <div id="vehicle-booking" className="scroll-mt-6 mb-24 md:mb-32">
      <SectionHead eyebrow="Experience · Vehicle booking" title="Reserve your" em="ride">
        <p className="max-w-sm text-base leading-relaxed text-mute">Choose your dates and pick-up point. We confirm availability and the final price before you pay.</p>
      </SectionHead>
      <Reveal className="grid overflow-hidden rounded-3xl border border-line bg-card md:grid-cols-[5fr_7fr]">
        <div className="flex flex-col border-b border-line md:border-b-0 md:border-r">
          <div className="grid aspect-[4/3] place-items-center bg-[#eceef2]"><img src={`media/${car.img}`} alt={car.name} className="w-full object-contain mix-blend-multiply" /></div>
          <div className="flex flex-1 flex-col p-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">{car.klass}</p>
            <h3 className="mt-1 font-display text-3xl text-snow">{car.name}</h3>
            <p className="mt-1 text-sm text-mute">{car.seats} · {car.bags} · {car.gear} · {car.fuel}</p>
            <dl className="mt-6 space-y-2.5 border-t border-line pt-5 text-sm tabular-nums">
              <div className="flex justify-between"><dt className="text-mute">Daily rate</dt><dd className="text-snow">${car.price}</dd></div>
              <div className="flex justify-between"><dt className="text-mute">Days</dt><dd className="text-snow">{days}</dd></div>
              <div className="flex justify-between border-t border-line pt-3"><dt className="text-snow">Estimated total</dt><dd className="font-display text-2xl text-gold">${(car.price * days).toLocaleString()}</dd></div>
            </dl>
          </div>
        </div>

        {sent ? (
          <div className="fade flex flex-col justify-center p-8 md:p-12">
            <span className="grid size-12 place-items-center rounded-full bg-gold/15 text-gold"><LuCheck size={24} /></span>
            <h3 className="mt-5 font-display text-3xl text-snow">Request ready</h3>
            <p className="mt-2 text-mute">{sent.car.name}, {fmt(sent.from)} to {fmt(sent.to)} ({sent.days} day{sent.days > 1 ? 's' : ''}), {sent.driver.toLowerCase()}.</p>
            <ul className="mt-5 space-y-1.5 text-sm text-snow/85"><li>Pick-up: {sent.pick} at {sent.time}</li><li>Drop-off: {sent.drop}</li><li>Contact: {sent.name}{sent.phone ? `, ${sent.phone}` : ''}{sent.email ? `, ${sent.email}` : ''}</li></ul>
            <p className="mt-5 text-sm text-snow/85">Your request opens in WhatsApp for {WA_DISPLAY}. Press send there to finish.</p>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-ink transition hover:bg-amber"><LuMessageCircle size={17} />Open WhatsApp</a>
            <button type="button" onClick={() => setSent(null)} className="mt-6 w-fit rounded-full border border-snow/25 px-6 py-3 text-sm font-medium text-snow transition hover:border-gold hover:text-gold">Edit request</button>
          </div>
        ) : (
          <form onSubmit={submit} className="grid grid-cols-2 gap-x-5 gap-y-5 p-8 md:p-10" aria-label="Vehicle booking form">
            <div className="col-span-2"><label htmlFor="vb-car" className={lab}>Vehicle</label>
              <select id="vb-car" value={carId} onChange={(e) => setCarId(e.target.value)} className={input}>{CARS.map((c) => <option key={c.id} value={c.id}>{c.name} · ${c.price} / day</option>)}</select></div>
            <div><label htmlFor="vb-pick" className={lab}>Pick-up location</label>
              <select id="vb-pick" value={f.pick} onChange={set('pick')} className={input}>{PLACES_PICKUP.map((p) => <option key={p}>{p}</option>)}</select></div>
            <div><label htmlFor="vb-drop" className={lab}>Drop-off location</label>
              <select id="vb-drop" value={f.drop} onChange={set('drop')} className={input}><option>Same as pick-up</option>{PLACES_PICKUP.map((p) => <option key={p}>{p}</option>)}</select></div>
            <div><label htmlFor="vb-from" className={lab}>Pick-up date</label><input id="vb-from" type="date" min={iso(today)} value={f.from} onChange={set('from')} className={input} /></div>
            <div><label htmlFor="vb-to" className={lab}>Return date</label><input id="vb-to" type="date" min={f.from} value={f.to} onChange={set('to')} className={input} /></div>
            <div><label htmlFor="vb-time" className={lab}>Pick-up time</label><input id="vb-time" type="time" value={f.time} onChange={set('time')} className={input} /></div>
            <div><label htmlFor="vb-driver" className={lab}>Driving</label>
              <select id="vb-driver" value={f.driver} onChange={set('driver')} className={input}><option>Self-drive</option><option>With driver</option></select></div>
            <div className="col-span-2"><label htmlFor="vb-name" className={lab}>Full name</label><input id="vb-name" autoComplete="name" value={f.name} onChange={set('name')} placeholder="As on your driving licence" className={input} /></div>
            <div><label htmlFor="vb-phone" className={lab}>Phone or WhatsApp</label><input id="vb-phone" type="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} placeholder="+263 …" className={input} /></div>
            <div><label htmlFor="vb-email" className={lab}>Email</label><input id="vb-email" type="email" autoComplete="email" value={f.email} onChange={set('email')} placeholder="you@example.com" className={input} /></div>
            <div className="col-span-2"><label htmlFor="vb-notes" className={lab}>Notes</label><textarea id="vb-notes" rows={3} value={f.notes} onChange={set('notes')} placeholder="Child seats, extra driver, route plans" className={input} /></div>
            {err && <p role="alert" className="col-span-2 text-sm text-amber">{err}</p>}
            <button type="submit" className="col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-ink transition hover:bg-amber"><LuMessageCircle size={17} />Send on WhatsApp</button>
          </form>
        )}
      </Reveal>
    </div>
  );
}

function Tiktok() {
  return (
    <div>
      <SectionHead eyebrow="Experience · On TikTok" title="Follow" em="@zim365travel">
        <a href={TIKTOK} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 rounded-full bg-snow px-6 py-3 text-sm font-bold text-ink transition hover:bg-gold"><LuMusic2 size={16} />Open TikTok<LuArrowUpRight size={16} /></a>
      </SectionHead>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {TIKS.map((t, i) => (
          <Reveal key={t.id} delay={i * 60}>
            <a href={TIKTOK} target="_blank" rel="noopener noreferrer" className="group relative block aspect-[9/16] overflow-hidden rounded-2xl border border-line" aria-label={`${t.title}, watch on TikTok`}>
              <Photo item={t} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30" />
              <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-black/50 text-snow backdrop-blur transition group-hover:bg-gold group-hover:text-ink"><LuPlay size={15} className="fill-current" /></span>
              <p className="absolute inset-x-0 bottom-0 p-3.5 text-[13px] font-medium leading-snug text-snow">{t.title}</p>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function Experience({ onBookFlight, onSpot, carId, setCarId, say, sendWA }) {
  return (
    <section id="experience" className="scroll-mt-4 overflow-hidden border-t border-line bg-[#0c0c0f] py-20 md:py-28">
      <div className="gutter mx-auto max-w-[1320px]">
        <World onBook={onBookFlight} />
        <CarHire onSpot={onSpot} />
        <VehicleBooking carId={carId} setCarId={setCarId} say={say} sendWA={sendWA} />
        <Tiktok />
      </div>
    </section>
  );
}

/* ---------------- footer ---------------- */
function Footer({ onGo }) {
  return (
    <footer className="border-t border-line bg-ink pb-32 pt-16 md:pb-14">
      <div className="gutter mx-auto flex max-w-[1320px] flex-col gap-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <div className="flex items-center gap-4"><PlaneMark onClick={() => onGo('home')} className="size-14 opacity-60 hover:opacity-100" /><span className="font-display text-xl text-snow/60">Zim365 <span className="text-gold/70">Travel</span></span></div>
          <p className="mt-5 text-sm leading-relaxed text-mute">Eat, sleep, do and experience Zimbabwe, from the spray of the Falls to the stone walls of Great Zimbabwe.</p>
        </div>
        <ul className="grid grid-cols-2 gap-x-14 gap-y-3 text-sm">
          {NAV.filter((n) => n.id !== 'home').map((n) => <li key={n.id}><button type="button" onClick={() => onGo(n.id)} className="text-snow/70 transition hover:text-gold">{n.label}</button></li>)}
          <li><a href={TIKTOK} target="_blank" rel="noopener noreferrer" className="text-snow/70 transition hover:text-gold">TikTok</a></li>
        </ul>
        <button type="button" onClick={() => onGo('home')} className="flex w-fit items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-snow/80 transition hover:border-gold hover:text-gold"><LuArrowUp size={16} />Back to top</button>
      </div>
      <p className="gutter mx-auto mt-14 max-w-[1320px] text-xs text-mute/80">© 2026 Zim365 Travel. Prices and availability shown are samples for illustration.</p>
    </footer>
  );
}

/* ---------------- intro splash (video + enter button only) ---------------- */
function Splash({ leaving, onEnter }) {
  return (
    <div role="dialog" aria-label="Welcome" className={`fixed inset-0 z-[100] flex items-end justify-center overflow-hidden bg-black pb-[max(2.5rem,calc(12vh+env(safe-area-inset-bottom,0px)))] transition-all duration-[1000ms] ease-out ${leaving ? 'pointer-events-none scale-[1.04] opacity-0' : 'opacity-100'}`}>
      <video className="absolute inset-0 h-full w-full object-cover" src="media/intro.mp4" poster="media/intro.jpg" autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
      <button type="button" onClick={onEnter} className="rise group relative inline-flex items-center gap-5 border border-snow/80 bg-black/35 px-12 py-4 text-xs font-medium uppercase tracking-[0.45em] text-snow backdrop-blur-sm transition duration-300 hover:border-gold hover:bg-gold hover:text-ink focus-visible:bg-gold focus-visible:text-ink">
        Enter<span className="h-px w-8 bg-current transition-all duration-300 group-hover:w-14" />
      </button>
    </div>
  );
}

/* ---------------- fixed desktop layout, scaled to fit any screen ---------------- */
const DESIGN_W = 1280;
function Fit({ children, overlay }) {
  const wrap = useRef(null), stage = useRef(null), layer = useRef(null);
  useEffect(() => {
    const apply = () => {
      const vw = wrap.current.clientWidth;
      const W = Math.max(DESIGN_W, vw);
      const sc = vw / W;
      window.__fitScale = sc;
      window.__fitW = W;
      window.__fitH = window.innerHeight / sc;
      const st = stage.current;
      st.style.width = W + 'px';
      st.style.transform = `scale(${sc})`;
      wrap.current.style.height = st.offsetHeight * sc + 'px';
      const ly = layer.current;
      ly.style.width = W + 'px';
      ly.style.height = window.innerHeight / sc + 'px';
      ly.style.transform = `scale(${sc})`;
      document.documentElement.style.setProperty('--hero-h', Math.min(window.innerHeight / sc, W * 0.625) + 'px');
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(wrap.current); ro.observe(stage.current);
    window.addEventListener('resize', apply);
    return () => { ro.disconnect(); window.removeEventListener('resize', apply); };
  }, []);
  return (
    <>
      <div ref={wrap} style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
        <div ref={stage} style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '0 0' }}>{children}</div>
      </div>
      <div ref={layer} className="fit-layer" style={{ position: 'fixed', left: 0, top: 0, transformOrigin: '0 0', pointerEvents: 'none', zIndex: 50 }}>{overlay}</div>
    </>
  );
}

/* ---------------- app ---------------- */
export default function App() {
  const [active, setActive] = useState('home');
  const [city, setCity] = useState('All');
  const [search, setSearch] = useState(null);
  const [modal, setModal] = useState(null);
  const openStay = useCallback((st) => { setModal(st); try { history.replaceState(null, '', '#stay-' + st.slug); } catch (e) {} }, []);
  const [venue, setVenue] = useState(null);
  const openVenue = useCallback((v) => { setVenue(v); try { history.replaceState(null, '', '#eat-' + v.slug); } catch (e) {} }, []);
  const closeVenue = useCallback(() => { setVenue(null); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }, []);
  const closeStay = useCallback(() => { setModal(null); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }, []);
  useEffect(() => {
    const fromHash = () => { const m = /^#stay-(.+)$/.exec(location.hash); const st = m && STAYS.find((x) => x.slug === m[1]); if (st) setModal(st); const d = /^#eat-(.+)$/.exec(location.hash); const v = d && DINING.find((x) => x.slug === d[1]); if (v) setVenue(v); };
    fromHash(); window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const [advert, setAdvert] = useState('show');
  const [splash, setSplash] = useState('wait');
  const bookIntent = useRef(false);
  const [wa, setWa] = useState(null);
  const [spot, setSpot] = useState(null);
  const [carId, setCarId] = useState(CARS[2].id);
  const openSpot = useCallback((car, el) => { if (el) setSpot({ car, rect: el.getBoundingClientRect() }); }, []);
  const bookCar = (car) => {
    setSpot(null); setCarId(car.id);
    setTimeout(() => { const el = document.getElementById('vehicle-booking'); if (el) el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' }); }, 120);
  };
  useEffect(() => {
    document.body.style.overflow = splash === 'gone' && advert === 'gone' ? '' : 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [splash, advert]);
  const finishAdvert = useCallback((book) => {
    if (book) bookIntent.current = true;
    setAdvert((a) => { if (a !== 'show') return a; setTimeout(() => { setAdvert('gone'); setSplash('show'); }, reduceMotion() ? 50 : 700); return 'leaving'; });
  }, []);
  const enter = () => { setSplash('leaving'); setTimeout(() => { setSplash('gone'); window.scrollTo(0, 0); if (bookIntent.current) { bookIntent.current = false; say('Pick your trip in the booking bar. We will continue on WhatsApp.'); } }, reduceMotion() ? 50 : 950); };

  const say = useCallback((msg) => {
    setToast({ msg, id: Date.now() });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 4800);
  }, []);

  const sendWA = useCallback((text) => {
    const r = sendWhatsApp(text);
    if (r.opened) say(`Opening WhatsApp to ${WA_DISPLAY}. Press send there to finish.`);
    else setWa({ url: r.url, id: Date.now() });
    return r;
  }, [say]);

  const go = useCallback((id) => {
    setActive(id);
    const el = document.getElementById(id);
    if (!el) return;
    if (id === 'home') window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' });
    else el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
  }, []);

  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const onSearch = (s) => {
    const mapped = DEST_TO_CITY[s.dest] || 'All';
    setCity(mapped);
    setSearch(s);
    const n = (mapped === 'All' ? STAYS : STAYS.filter((x) => x.city === mapped)).length;
    const nights = nightsBetween(s.from, s.to);
    const guests = s.adults + s.kids;
    sendWA(lines('Holiday booking enquiry', [['Destination', s.dest], ['Check-in', fmt(s.from)], ['Check-out', fmt(s.to)], ['Nights', nights], ['Adults', s.adults], ['Children', s.kids], ['Message', 'Please send me options and prices.']]));
    if (mapped === 'All' && s.dest === 'Mana Pools') say(`No stays listed near ${s.dest} yet. Showing all ${n} stays for ${nights} night${nights > 1 ? 's' : ''}.`);
    else say(`${n} stay${n === 1 ? '' : 's'} in ${mapped}, ${fmt(s.from)} to ${fmt(s.to)}, ${guests} guest${guests > 1 ? 's' : ''}.`);
    setTimeout(() => go('sleep'), 500);
  };

  return (
    <>
    {advert !== 'gone' && <Advert leaving={advert === 'leaving'} onDone={finishAdvert} />}
    {splash !== 'gone' && splash !== 'wait' && <Splash leaving={splash === 'leaving'} onEnter={enter} />}
    <Fit overlay={<>
      <Dock active={active} onGo={go} />
      {modal && <StayModal stay={modal} onClose={closeStay} />}
      {venue && <DineModal venue={venue} onClose={closeVenue} />}
      {spot && <CarSpotlight key={spot.car.id} spot={spot} onClose={() => setSpot(null)} onBook={bookCar} />}
      {wa && (
        <div key={wa.id} role="alertdialog" aria-label="Continue in WhatsApp" className="fade fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))] left-1/2 z-[85] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-2xl border border-gold/50 bg-card p-5 text-sm text-snow shadow-2xl md:bottom-8">
          <p className="font-medium">Your message is ready.</p>
          <p className="mt-1 text-mute">Your browser did not open WhatsApp by itself. Press the button to send it to {WA_DISPLAY}.</p>
          <div className="mt-4 flex gap-3">
            <a href={wa.url} target="_blank" rel="noopener noreferrer" onClick={() => setTimeout(() => setWa(null), 400)} className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-ink transition hover:bg-amber"><LuMessageCircle size={16} />Open WhatsApp</a>
            <button type="button" onClick={() => setWa(null)} className="rounded-full border border-snow/25 px-5 py-3 text-xs font-medium text-snow transition hover:border-gold hover:text-gold">Close</button>
          </div>
        </div>
      )}
      {toast && (
        <div key={toast.id} role="status" className="toast fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))] left-1/2 z-[80] flex w-[calc(100%-2rem)] max-w-md items-start gap-3 rounded-2xl border border-gold/40 bg-card px-5 py-4 text-sm text-snow shadow-2xl md:bottom-8">
          <LuCheck size={18} className="mt-0.5 shrink-0 text-gold" /><span>{toast.msg}</span>
        </div>
      )}
    </>}>
      <div id="home">
        <Hero onSearch={onSearch} onGo={go} />
        <Airlines />
        <EatPreview onOpen={openVenue} onGo={go} />
      </div>
      <main>
        <Eat onOpenVenue={openVenue} />
        <SleepSection city={city} setCity={setCity} onOpen={openStay} />
        <Do />
        <Experience
          onBookFlight={(w) => { sendWA(lines('Flight enquiry', [['Route', `Harare to ${w.city}`], ['Fare shown on site', `from $${w.from} return`], ['Message', 'Please send me available dates and the best fare.']])); }}
          onSpot={openSpot}
          carId={carId}
          setCarId={setCarId}
          say={say}
          sendWA={sendWA}
        />
      </main>
      <Footer onGo={go} />
    </Fit>
    </>
  );
}
