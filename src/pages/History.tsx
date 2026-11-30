import { useState } from 'react'; import { useDB } from '../hooks/useDB'; import { TransactionService as T, Filter } from '../services/TransactionService'; import { Card, TxRow, TxForm, inp } from '../components/ui'; import type { Transaction } from '../types';
export default function History() {
    useDB(); const [f, setF] = useState<Filter>({}), [ed, setEd] = useState<Transaction | null>(null); const set = (k: string, v: string) => setF(p => ({ ...p, [k]: v }));
    return <div><h1 className="text-2xl font-bold mb-3">Transactions</h1><div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-3"><input className={inp} placeholder="Search" onChange={e => set('search', e.target.value)} />
        <select className={inp} onChange={e => set('type', e.target.value)}><option value="">All types</option>{['sale', 'credit', 'expense', 'purchase', 'repay'].map(x => <option key={x}>{x}</option>)}</select>
        <select className={inp} onChange={e => set('method', e.target.value)}><option value="">All methods</option><option>cash</option><option>upi</option><option>credit</option></select><input className={inp} type="date" onChange={e => set('from', e.target.value)} /><input className={inp} type="date" onChange={e => set('to', e.target.value)} /></div>
        {ed && <TxForm init={ed} onCancel={() => setEd(null)} onSave={t => { T.update(ed.id, t); setEd(null) }} />}<Card>{T.list(f).map(t => <TxRow key={t.id} t={t} onEdit={setEd} />) || null}{!T.list(f).length && <p>No matches</p>}</Card></div>
}
