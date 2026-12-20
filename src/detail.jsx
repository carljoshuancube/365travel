import { useEffect, useRef, useState } from 'react';
import { LuX, LuMapPin, LuQuote, LuExternalLink, LuBookmark, LuBookmarkCheck, LuMessageCircle, LuTag } from 'react-icons/lu';
import { StayImg, TYPE_ICON, host } from './stays.jsx';
import { waLink, sendWhatsApp, lines, WA_DISPLAY } from './whatsapp.js';

/* ---------- branded share card (PNG) ---------- */
const loadImg = (src, cors) => new Promise((res) => {
  if (!src) return res(null);
  const im = new Image();
  if (cors) im.crossOrigin = 'anonymous';
  im.referrerPolicy = 'no-referrer';
  const t = setTimeout(() => res(null), 6000);
  im.onload = () => { clearTimeout(t); res(im); };
  im.onerror = () => { clearTimeout(t); res(null); };
  im.src = src;
});
function wrap(ctx, text, maxW, maxLines) {
  const words = text.split(/\s+/); const out = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; }
  if (cur) out.push(cur);
  if (out.length > maxLines) { out.length = maxLines; out[maxLines - 1] = out[maxLines - 1].replace(/\s?\S*$/, '') + '…'; }
  return out;
}
export async function makeCard({ kicker, title, city, price, photo, backdrop }) {
  try { await document.fonts.load('700 64px "DM Sans"'); await document.fonts.load('400 30px "DM Sans"'); } catch (e) {}
  const W = 1080, H = 1350, PH = 800;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  const F = '"DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif';
  x.fillStyle = '#0a0a0b'; x.fillRect(0, 0, W, H);
  let img = await loadImg(photo, true);
  const photoUsed = !!img;
  if (!img) img = await loadImg(backdrop, false);
  if (img) {
    const r = Math.max(W / img.width, PH / img.height); const w = img.width * r, h = img.height * r;
    x.drawImage(img, (W - w) / 2, (PH - h) / 2, w, h);
  } else {
    const g = x.createRadialGradient(W * 0.3, 120, 40, W / 2, PH / 2, W);
    g.addColorStop(0, '#3a2c0c'); g.addColorStop(0.6, '#151210'); g.addColorStop(1, '#0a0a0b');
    x.fillStyle = g; x.fillRect(0, 0, W, PH);
  }
  const fade = x.createLinearGradient(0, PH - 260, 0, PH); fade.addColorStop(0, 'rgba(10,10,11,0)'); fade.addColorStop(1, '#0a0a0b');
  x.fillStyle = fade; x.fillRect(0, PH - 260, W, 260);
  const top = x.createLinearGradient(0, 0, 0, 230); top.addColorStop(0, 'rgba(0,0,0,.7)'); top.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = top; x.fillRect(0, 0, W, 230);
  // brand header
  const logo = await loadImg('media/plane-gold.png', false);
  if (logo) x.drawImage(logo, 56, 44, 96, 96);
  x.fillStyle = '#F8FAFC'; x.font = `700 44px ${F}`; x.textBaseline = 'middle'; x.fillText('Zim', 170, 78);
  const zw = x.measureText('Zim').width; x.fillStyle = '#D4AF37'; x.fillText('365', 170 + zw, 78);
  x.fillStyle = 'rgba(248,250,252,.8)'; x.font = `500 22px ${F}`; x.fillText('TRAVEL  ·  ZIMBABWE', 172, 114);
  // text
  x.textBaseline = 'alphabetic';
  x.fillStyle = '#D4AF37'; x.font = `700 26px ${F}`;
  x.fillText(`${(kicker || '').toUpperCase()}  ·  ${(city || '').toUpperCase()}`, 64, PH + 40);
  x.fillStyle = '#F8FAFC'; x.font = `700 70px ${F}`;
  const ls = wrap(x, title, W - 128, 2);
  ls.forEach((l, i) => x.fillText(l, 64, PH + 120 + i * 80));
  let y = PH + 120 + ls.length * 80 + 8;
  if (price) { x.fillStyle = '#F8FAFC'; x.font = `500 34px ${F}`; x.fillText(price, 64, y + 20); y += 56; }
  // footer bar
  x.fillStyle = '#D4AF37'; x.fillRect(0, H - 120, W, 120);
  x.fillStyle = '#0a0a0b'; x.font = `700 30px ${F}`; x.fillText('Book your Zimbabwe holiday', 64, H - 66);
  x.font = `500 26px ${F}`; x.fillText(`WhatsApp ${WA_DISPLAY}`, 64, H - 28);
  const blob = await new Promise((r) => { try { c.toBlob((b) => r(b), 'image/png'); } catch (e) { r(null); } });
  return { blob, photoUsed };
}

/* ---------- saved list (per browser) ---------- */
const KEY = 'zim365-saved';
const readSaved = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
const writeSaved = (a) => { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} };

/* ---------- full-view detail dialog ---------- */
export function ListingModal({ id, kind, kicker, title, city, price, priceNote, images, galleries, gal, stayLike, hash, address, details, desc, reviews, src, actions, onClose }) {
  const closeRef = useRef(null);
  const [idx, setIdx] = useState(Math.max(0, images.findIndex(Boolean)));
  const [saved, setSaved] = useState(() => readSaved().includes(id));
  const [busy, setBusy] = useState('');
  const [note, setNote] = useState(null);
  useEffect(() => {
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h); closeRef.current?.focus();
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', h); };
  }, [onClose]);
  const I = TYPE_ICON[kicker] || TYPE_ICON.Hotel;
  const link = (() => { try { return location.origin + location.pathname + '#' + hash; } catch (e) { return ''; } })();
  const priceLine = price ? `Price range: ${price}` : '';
  const text = [`${title} (${kicker}, ${city}, Zimbabwe)`, priceLine, link, '', 'Zim365 Travel · Book your Zimbabwe holiday'].filter((l) => l !== null && l !== undefined).join('\n').replace(/\n{3,}/g, '\n\n');
  const photo = images.find(Boolean) ? images[idx] || images.find(Boolean) : '';
  const CITY_PIC = { 'Victoria Falls': 'vicfalls', Hwange: 'hwange', Kariba: 'kariba' };
  const backdrop = `media/${CITY_PIC[city] || (kind === 'stay' ? 'sleep' : 'eat')}.jpg`;
  const card = () => makeCard({ kicker, title, city, price, photo, backdrop });

  const toggleSave = () => { const a = readSaved(); const n = a.includes(id) ? a.filter((x) => x !== id) : [...a, id]; writeSaved(n); setSaved(n.includes(id)); setNote({ msg: n.includes(id) ? 'Saved on this device.' : 'Removed from saved.' }); };
  const download = async () => {
    setBusy('save'); const { blob, photoUsed } = await card(); setBusy('');
    if (!blob) { setNote({ msg: 'Could not make the card in this browser.' }); return; }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `zim365-${hash}.png`; document.body.appendChild(a); a.click(); a.remove();
    setNote({ msg: photoUsed ? 'Card saved with the 365 branding.' : 'Card saved with the 365 branding. The listing photo could not be used, so a Zimbabwe scene is shown.', href: url, label: 'Open card' });
  };
  const share = async () => {
    setBusy('share'); const { blob, photoUsed } = await card(); setBusy('');
    try {
      if (blob && navigator.canShare && navigator.share) {
        const f = new File([blob], `zim365-${hash}.png`, { type: 'image/png' });
        if (navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], text, title }); setNote({ msg: 'Choose WhatsApp in the share sheet.' }); return; }
      }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    const r = sendWhatsApp(text, true);
    setNote({ msg: r.opened ? 'WhatsApp opened with the details. Use Save to add the branded card image.' : 'Your browser blocked the pop-up.', href: r.url, label: 'Open WhatsApp' });
  };
  const ask = () => { const r = sendWhatsApp(lines(`Enquiry: ${title}`, [['Type', kicker], ['Town', city], ['Question', kind === 'stay' ? 'Please send me current rates and availability.' : 'Please send me details and booking options.'], ['Link', link]])); setNote({ msg: r.opened ? 'WhatsApp opened. Press send there.' : 'Your browser blocked the pop-up.', href: r.url, label: 'Open WhatsApp' }); };

  const btn = 'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition';
  return (
    <div className="fade fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-0 backdrop-blur-sm md:p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={(e) => e.stopPropagation()} className="relative flex h-full max-h-[100svh] w-full max-w-[1180px] flex-col overflow-hidden border border-line bg-card shadow-2xl md:h-[94svh] md:rounded-3xl">
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close details" className="absolute right-4 top-4 z-20 grid size-10 place-items-center rounded-full bg-ink/70 text-snow backdrop-blur transition hover:text-gold"><LuX size={20} /></button>
        <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto md:grid-cols-[1.35fr_1fr] md:overflow-hidden">
          {/* left: picture, then body text */}
          <div className="min-h-0 md:overflow-y-auto">
            <div className="aspect-[4/3] w-full bg-ink"><StayImg src={images[idx]} stay={stayLike} label={`Photo ${idx + 1}`} galleryUrl={galleries[idx] || gal} big /></div>
            {images.length > 1 && (
              <div className="flex gap-2 bg-ink/60 p-3" role="tablist" aria-label="Photos">
                {images.map((u, i) => (
                  <button key={i} type="button" role="tab" aria-selected={i === idx} aria-label={`Show photo ${i + 1}`} onClick={() => setIdx(i)} className={`h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition ${i === idx ? 'border-gold' : 'border-transparent opacity-70 hover:opacity-100'}`}>
                    <StayImg src={u} stay={stayLike} label={`Photo ${i + 1}`} galleryUrl="" />
                  </button>
                ))}
              </div>
            )}
            <div className="p-6 md:p-8">
              <h4 className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-gold">About</h4>
              <p className="leading-relaxed text-snow/90">{desc}</p>
              {reviews.length > 0 && (<>
                <h4 className="mb-3 mt-8 text-xs font-medium uppercase tracking-[0.2em] text-gold">Guest reviews</h4>
                <ul className="grid gap-3">
                  {reviews.map((r, i) => (
                    <li key={i} className="rounded-2xl border border-line bg-ink/40 p-4 text-sm">
                      <LuQuote size={14} className="mb-2 text-gold/70" />
                      <p className="leading-relaxed text-snow/90">{r.text}</p>
                      {r.by && <p className="mt-2 text-xs text-mute">{r.by}</p>}
                    </li>
                  ))}
                </ul>
              </>)}
              <a href={src} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm text-mute transition hover:text-gold"><LuExternalLink size={15} />Source: {host(src) || 'listing'}</a>
            </div>
          </div>
          {/* right: headings and details */}
          <div className="min-h-0 border-t border-line p-6 md:overflow-y-auto md:border-l md:border-t-0 md:p-8">
            <div className="flex flex-wrap items-center gap-3 pr-12 text-xs"><span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 font-medium uppercase tracking-[0.14em] text-gold"><I size={13} />{kicker}</span><span className="flex items-center gap-1 text-mute"><LuMapPin size={13} />{city}</span></div>
            <h3 id="detail-title" className="mt-4 font-sans text-3xl font-bold leading-tight text-snow md:text-4xl">{title}</h3>
            {kind === 'stay' && (
              <div className="mt-5 rounded-2xl border border-gold/30 bg-gold/5 p-4">
                <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-gold"><LuTag size={14} />Price range</p>
                {price ? <p className="mt-1.5 font-sans text-2xl font-bold text-snow">{price}</p> : <p className="mt-1.5 text-base text-snow">Rates on request</p>}
                <p className="mt-1 text-xs text-mute">{priceNote || (price ? '' : 'Rates change by season. Ask us for today\u2019s price.')}</p>
              </div>
            )}
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              <button type="button" onClick={toggleSave} aria-pressed={saved} className={`${btn} ${saved ? 'bg-gold/20 text-gold' : 'border border-snow/25 text-snow hover:border-gold hover:text-gold'}`}>{saved ? <LuBookmarkCheck size={17} /> : <LuBookmark size={17} />}{saved ? 'Saved' : 'Save'}</button>
              <button type="button" onClick={share} disabled={busy === 'share'} className={`${btn} bg-[#25D366] font-bold text-black hover:brightness-110 disabled:opacity-60`}><LuMessageCircle size={17} />{busy === 'share' ? 'Making card' : 'Share on WhatsApp'}</button>
            </div>
            <button type="button" onClick={download} disabled={busy === 'save'} className="mt-2.5 w-full text-left text-xs text-mute underline underline-offset-4 transition hover:text-gold">{busy === 'save' ? 'Making card...' : 'Download branded 365 card (PNG)'}</button>
            {note && (
              <p role="status" className="mt-3 rounded-xl border border-line bg-ink/50 px-4 py-3 text-xs text-snow">{note.msg}{note.href && <> <a href={note.href} target="_blank" rel="noopener noreferrer" className="font-medium text-gold underline underline-offset-4">{note.label}</a></>}</p>
            )}
            <div className="mt-7 space-y-7">
              <div>
                <h4 className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-gold">Address</h4>
                <p className="flex items-start gap-2 text-sm text-snow"><LuMapPin size={16} className="mt-0.5 shrink-0 text-gold" />{address}</p>
              </div>
              {details}
            </div>
            <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6">
              <button type="button" onClick={ask} className={`${btn} border border-snow/25 text-snow hover:border-gold hover:text-gold`}><LuMessageCircle size={16} />{kind === 'stay' ? 'Ask for rates on WhatsApp' : 'Enquire on WhatsApp'}</button>
              {actions}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
