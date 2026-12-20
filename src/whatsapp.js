export const WA_NUMBER = '263774280810';
export const WA_DISPLAY = '+263 77 428 0810';
export const waLink = (text, anyone = false) => `https://wa.me/${anyone ? '' : WA_NUMBER}?text=${encodeURIComponent(text)}`;

/* Opens WhatsApp with the message pre-filled. Returns the link and whether a window opened,
   so the page can show a "Continue in WhatsApp" button when the browser blocks pop-ups. */
export function sendWhatsApp(text, anyone = false) {
  const url = waLink(text, anyone);
  let w = null;
  try { w = window.open(url, '_blank'); } catch (e) { w = null; }
  return { url, opened: !!w };
}

export const lines = (title, rows) => [title, '', ...rows.filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== '').map(([k, v]) => `${k}: ${v}`), '', 'Sent from the Zim365 Travel website'].join('\n');
