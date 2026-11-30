import { useNavigate } from 'react-router-dom'; import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts'; import { useDB } from '../hooks/useDB'; import { TransactionService as T } from '../services/TransactionService'; import { CustomerService as C } from '../services/CustomerService';
import { Card, Stat, Btn, TxRow } from '../components/ui'; import { isoDay, formatINR } from '../utils/money';
export default function Dashboard() {
    const db = useDB(), nav = useNavigate(), t = T.totals({ from: isoDay(), to: isoDay() }), all = T.totals();
    const week = [6, 5, 4, 3, 2, 1, 0].map(b => { const x = T.totals({ from: isoDay(b), to: isoDay(b) }); return { day: isoDay(b).slice(5), Sales: x.sales / 100, Expenses: x.expenses / 100 } });
    const dues = db.customers.map(c => ({ c, o: C.summary(c.id).outstanding })).filter(x => x.o > 0), low = db.products.filter(p => p.stock <= p.minStock);
    const go = (ty: string) => nav('/voice?type=' + ty);
    return <div><h1 className="text-2xl font-bold mb-3">{db.settings.shopName}</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3"><Stat l="Today's sales" v={t.sales} /><Stat l="Today's expenses" v={t.expenses} /><Stat l="Cash sales" v={t.cashSales} /><Stat l="UPI sales" v={t.upiSales} /><Stat l="Credit sales" v={t.creditSales} /><Stat l="Collected today (cash/UPI)" v={t.received} /><Stat l="Pending credit" v={dues.reduce((a, x) => a + x.o, 0)} /><Stat l="Est. margin (7 days)" v={all.profitEstimate} /></div>
        <p className="text-xs text-slate-500 mb-3">Estimate = sales − expenses − stock purchases. No cost-of-goods data, so this is not actual profit.</p>
        <div className="flex flex-wrap gap-2 mb-3"><Btn onClick={() => go('sale')}>Record Sale</Btn><Btn onClick={() => go('expense')}>Add Expense</Btn><Btn onClick={() => go('repay')}>Record Repayment</Btn><Btn kind="s" onClick={() => nav('/customers')}>Add Customer</Btn><Btn kind="s" onClick={() => nav('/inventory')}>Add Product</Btn><Btn kind="s" onClick={() => nav('/voice')}>🎤 Voice Assistant</Btn></div>
        <Card><b>Sales vs expenses (₹, 7 days)</b><div className="h-56"><ResponsiveContainer><BarChart data={week}><XAxis dataKey="day" /><Tooltip /><Bar dataKey="Sales" fill="#1E9E5A" /><Bar dataKey="Expenses" fill="#DC4545" /></BarChart></ResponsiveContainer></div></Card>
        <div className="grid md:grid-cols-2 gap-3"><Card><b>Customer dues</b>{dues.map(x => <div key={x.c.id} className="flex justify-between py-2"><span>{x.c.name}</span><b>{formatINR(x.o)}</b></div>)}</Card><Card><b>Low stock</b>{low.map(p => <div key={p.id} className="flex justify-between py-2"><span>{p.name}</span><b className="text-amber">{p.stock} left</b></div>)}</Card></div>
        <Card><b>Recent transactions</b>{T.list().slice(0, 6).map(x => <TxRow key={x.id} t={x} />)}</Card></div>
}
