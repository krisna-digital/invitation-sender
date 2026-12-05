const VIEWER = import.meta.env.VITE_VIEWER_URL || 'https://krisna-digital.github.io/invitation-viewer/';
/** Nama tamu hanya hidup di URL. Access token tidak pernah masuk ke tautan. */
export function guestLink(slug, name) {
  const base = VIEWER.endsWith('/') ? VIEWER : VIEWER + '/';
  const q = `event=${encodeURIComponent(slug)}`;
  const n = name.trim();
  return `${base}?${q}${n ? `&to=${encodeURIComponent(n)}` : ''}`;
}
export const shareText = (tpl, { name, title, link }) => {
  const text = tpl.split('{tamu}').join(name.trim()).split('{judul}').join(title);
  return text.includes('{link}') ? text.split('{link}').join(link) : `${text}\n${link}`;
};
export const waUrl = (text) => `https://wa.me/?text=${encodeURIComponent(text)}`;
export async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const t = Object.assign(document.createElement('textarea'), { value: text });
    document.body.appendChild(t); t.select();
    const ok = document.execCommand('copy'); t.remove(); return ok;
  }
}
