import { useEffect, useRef, useState } from 'react';
import { LuArrowRight, LuVolume2, LuVolumeX, LuX } from 'react-icons/lu';

/* Scene cuts in media/advert.mp4 (seconds): 0 lodge, 2 elephants, 5 fireside, 8 first class */
const SCENES = [
  { from: 0, to: 2, kicker: 'Stay', title: ['Safari lodge','stays'], body: 'Thatched suites, open decks and warm Zimbabwean hospitality.', cta: 'Book a holiday' },
  { from: 2, to: 5, kicker: 'Explore', title: ['Elephants at','your doorstep'], body: 'Hwange, Mana Pools and the Zambezi, at golden hour.', cta: 'Book a holiday' },
  { from: 5, to: 8, kicker: 'Unwind', title: ['Cosy Highland','retreats'], body: 'Log fires and mountain views in Nyanga and Chimanimani.', cta: 'Book a holiday' },
  { from: 8, to: 99, kicker: 'Fly', title: ['Arrive','in style'], body: 'Plan flights, lodges and car hire in one place. We reply on WhatsApp.', cta: 'Book a holiday' },
];
const RATE = 0.75;

export function Advert({ leaving, onDone }) {
  const vid = useRef(null);
  const [t, setT] = useState(0);
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(true);
  const idx = Math.max(0, SCENES.findIndex((s) => t >= s.from && t < s.to));
  const sc = SCENES[idx];

  useEffect(() => {
    const v = vid.current; if (!v) return;
    v.playbackRate = RATE;
    let raf;
    const tick = () => { setT(v.currentTime); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    const p = v.play(); if (p && p.catch) p.catch(() => {});
    return () => cancelAnimationFrame(raf);
  }, []);
  useEffect(() => {
    if (!ended) return;
    const id = setTimeout(() => onDone(false), 4500);
    return () => clearTimeout(id);
  }, [ended, onDone]);
  const toggleSound = () => { const v = vid.current; if (!v) return; v.muted = !v.muted; setMuted(v.muted); };

  return (
    <div role="dialog" aria-label="Holiday advert" className={`fixed inset-0 z-[110] overflow-hidden bg-black transition-opacity duration-700 ${leaving ? 'pointer-events-none opacity-0' : 'opacity-100'}`}>
      <video ref={vid} className="absolute inset-0 h-full w-full object-cover" src="media/advert.mp4" poster="media/advert.jpg" autoPlay muted playsInline preload="auto" onEnded={() => setEnded(true)} aria-hidden="true" />
      <video className="hidden" src="media/intro.mp4" preload="auto" muted aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,.82)_0%,rgba(0,0,0,.45)_38%,rgba(0,0,0,0)_66%)]" />

      <div className="absolute inset-x-0 top-0 flex items-center gap-3 px-[clamp(1rem,4vw,3rem)] pt-[max(1rem,env(safe-area-inset-top,0px))]">
        <div className="flex flex-1 gap-2" aria-hidden="true">
          {SCENES.map((s, i) => {
            const end = Math.min(s.to, 10.03);
            const p = ended ? 1 : t >= end ? 1 : t <= s.from ? 0 : (t - s.from) / (end - s.from);
            return <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25"><span className="block h-full bg-gold" style={{ width: `${Math.round(p * 100)}%` }} /></span>;
          })}
        </div>
        <button type="button" onClick={toggleSound} aria-label={muted ? 'Turn sound on' : 'Turn sound off'} className="grid size-10 place-items-center rounded-full bg-black/40 text-snow backdrop-blur transition hover:text-gold">{muted ? <LuVolumeX size={18} /> : <LuVolume2 size={18} />}</button>
        <button type="button" onClick={() => onDone(false)} className="inline-flex h-10 items-center gap-2 rounded-full bg-black/40 px-4 text-xs font-medium uppercase tracking-[0.2em] text-snow backdrop-blur transition hover:text-gold">Skip<LuX size={14} /></button>
      </div>

      <div className="absolute inset-x-0 bottom-0 px-[clamp(1.25rem,6vw,5rem)] pb-[max(2.5rem,calc(7vh+env(safe-area-inset-bottom,0px)))]">
        <div key={idx} className="rise max-w-[min(92vw,40rem)]" aria-live="polite">
          <p className="text-[clamp(.7rem,1.2vw,.85rem)] font-medium uppercase tracking-[0.32em] text-gold">{sc.kicker}</p>
          <h2 className="mt-3 font-sans text-[clamp(2.2rem,6vw,4.6rem)] font-bold leading-[1.02] tracking-tight text-snow">{sc.title.map((l) => <span key={l} className="block whitespace-nowrap">{l}</span>)}</h2>
          <p className="mt-4 max-w-md text-[clamp(.95rem,1.6vw,1.2rem)] leading-relaxed text-snow/85">{sc.body}</p>
          <button type="button" onClick={() => onDone(true)} className="group mt-7 inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-ink transition hover:bg-amber focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-snow">
            {sc.cta}<LuArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
