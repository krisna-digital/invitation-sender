import { useState } from 'react';
import { KeyRound, Loader2 } from 'lucide-react';
import { Button, Input } from '@/components/ui';
import { login } from '@/services/sender.js';

export default function Login({ onDone, message }) {
  const [token, setToken] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(message);
  async function submit(e) {
    e.preventDefault(); if (busy) return;
    setBusy(true); setError('');
    try { onDone(await login(token)); } catch (err) { setError(err.message); setBusy(false); }
  }
  return (
    <form onSubmit={submit} className="grid gap-4 rounded-3xl bg-white p-6 shadow-sm">
      <div><h2 className="font-['Cormorant_Garamond'] text-3xl">Masuk dengan token</h2><p className="mt-1 text-sm text-stone-500">Gunakan access token dari admin Krisna Digital.</p></div>
      <label className="grid gap-1.5 text-sm font-medium">Access token<Input type="password" autoComplete="off" required minLength={10} value={token} onChange={(e) => setToken(e.target.value)} placeholder="kd_…" /></label>
      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <Button disabled={busy}>{busy ? <Loader2 size={18} className="animate-spin" /> : <KeyRound size={18} />}{busy ? 'Memeriksa…' : 'Buka undangan'}</Button>
    </form>
  );
}
