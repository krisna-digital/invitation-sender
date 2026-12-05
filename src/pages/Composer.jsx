import { useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { Button, Input } from '@/components/ui';
import { copy, guestLink, shareText, waUrl } from '@/utils/links.js';
import { validateSession } from '@/services/sender.js';

export default function Composer({ invitation, onExpired }) {
  const [name, setName] = useState('');
  const [copied, setCopied] = useState('');
  const ready = name.trim().length > 0 && invitation.published;
  const link = guestLink(invitation.slug, name);
  const text = shareText(invitation.shareMessage, { name, title: invitation.title, link });
  async function guard() { try { await validateSession(); } catch (e) { if (e.status === 401) onExpired(e.message); } }
  async function doCopy(kind, value) { if (await copy(value)) { setCopied(kind); setTimeout(() => setCopied(''), 1800); } guard(); }
  return (
    <section className="grid gap-4 rounded-3xl bg-white p-6 shadow-sm">
      <div><p className="text-xs uppercase tracking-widest text-stone-500">{invitation.eventType}</p><h2 className="break-words font-['Cormorant_Garamond'] text-3xl">{invitation.title}</h2></div>
      {!invitation.published && <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">Undangan belum dipublikasikan. Hubungi admin sebelum membagikan tautan.</p>}
      <label className="grid gap-1.5 text-sm font-medium">Nama tamu<Input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} placeholder="Contoh: Bapak Made & Keluarga" /></label>
      {ready && <p className="break-all rounded-xl bg-stone-100 p-3 text-xs" data-testid="link">{link}</p>}
      <div className="grid gap-2 sm:grid-cols-2">
        <Button disabled={!ready} onClick={() => doCopy('link', link)}>{copied === 'link' ? <Check size={18} /> : <Copy size={18} />}{copied === 'link' ? 'Tersalin' : 'Copy Link'}</Button>
        <Button variant="wa" disabled={!ready} onClick={() => { window.open(waUrl(text), '_blank', 'noopener'); guard(); }}><MessageCircle size={18} />Share WhatsApp</Button>
        <Button variant="ghost" disabled={!ready} onClick={() => doCopy('msg', text)}>{copied === 'msg' ? <Check size={18} /> : <Copy size={18} />}Copy pesan lengkap</Button>
        <Button variant="ghost" disabled={!ready} onClick={() => window.open(link, '_blank', 'noopener')}><ExternalLink size={18} />Lihat undangan</Button>
      </div>
    </section>
  );
}
