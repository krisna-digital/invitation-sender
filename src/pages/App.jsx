import { useEffect, useState } from 'react';
import { Loader2, LogOut } from 'lucide-react';
import Login from './Login.jsx';
import Composer from './Composer.jsx';
import { Button } from '@/components/ui';
import { getSession, loadInvitations, logout } from '@/services/sender.js';

export default function App() {
  const [state, setState] = useState(() => ({ loading: Boolean(getSession()), items: null, message: '' }));
  const load = () => { setState({ loading: true }); loadInvitations().then((items) => setState({ items })).catch((e) => setState({ message: e.message, retry: Boolean(getSession()) })); };
  useEffect(() => { if (getSession()) load(); }, []);
  const out = (message = '') => { logout(); setState({ message }); };
  return (
    <main className="mx-auto grid min-h-svh w-full max-w-lg content-start gap-5 px-4 py-8">
      <header className="flex items-center justify-between gap-3">
        <div><p className="text-xs uppercase tracking-[0.3em] text-[#6f522d]">Krisna Digital</p><h1 className="text-lg font-bold">Invitation Sender</h1></div>
        {state.items && <Button variant="ghost" onClick={() => out()}><LogOut size={16} />Keluar</Button>}
      </header>
      {state.loading ? <Loader2 className="mx-auto mt-16 animate-spin" aria-label="Memuat" />
        : state.retry ? <div className="rounded-3xl bg-white p-6 text-center"><p className="mb-4 text-sm">{state.message}</p><Button onClick={load}>Coba lagi</Button></div>
        : !state.items ? <Login message={state.message} onDone={(items) => setState({ items })} />
        : state.items.length === 0 ? <p>Tidak ada undangan terhubung.</p>
        : state.items.map((i) => <Composer key={i.slug} invitation={i} onExpired={out} />)}
    </main>
  );
}
