import {ReactNode,useState} from 'react';import type {Transaction,TxType} from '../types';import {formatINR} from '../utils/money';import {useDB} from '../hooks/useDB';import {TransactionService as T} from '../services/TransactionService';
export const Card=({children,className=''}:{children:ReactNode;className?:string})=><div className={`bg-white rounded-2xl shadow-sm p-4 mb-3 ${className}`}>{children}</div>;
export const Stat=({l,v}:{l:string;v:number})=><Card className="!mb-0"><div className="text-sm text-slate-500">{l}</div><div className="text-2xl font-bold">{formatINR(v)}</div></Card>;
export const Btn=({kind='p',className='',...p}:React.ButtonHTMLAttributes<HTMLButtonElement>&{kind?:'p'|'s'|'d'})=><button {...p} className={`min-h-12 px-4 rounded-xl font-semibold ${kind==='p'?'bg-brand text-white':kind==='d'?'bg-danger text-white':'bg-leaf text-navy'} ${className}`}/>;
export const inp='min-h-12 w-full rounded-xl border border-slate-300 px-3 bg-white';
const col:Record<TxType,string>={sale:'bg-brand',credit:'bg-amber !text-black',expense:'bg-danger',purchase:'bg-violet-600',repay:'bg-blue-600'};
export const Badge=({t}:{t:TxType})=><span className={`text-xs text-white px-2 py-0.5 rounded-full ${col[t]}`}>{t}</span>;
export const safe=(fn:()=>void)=>{try{fn()}catch(e){alert((e as Error).message)}};
export function TxRow({t,onEdit}:{t:Transaction;onEdit?:(t:Transaction)=>void}){const db=useDB();const c=db.customers.find(c=>c.id===t.customerId);
return<div className="flex justify-between gap-2 py-3 border-b border-slate-100"><div><Badge t={t.type}/> <b>{t.description||t.category}</b><div className="text-xs text-slate-500">{t.date} · {t.method}{c?' · '+c.name:''}</div></div>
<div className="text-right"><b>{formatINR(t.amountPaise)}</b>{onEdit&&<div className="flex gap-1 mt-1"><Btn kind="s" onClick={()=>onEdit(t)}>Edit</Btn><Btn kind="d" onClick={()=>confirm('Delete this transaction?')&&T.remove(t.id)}>Delete</Btn></div>}</div></div>}
export const CATS=['Rent','Electricity','Transport','Stock purchase','Salary','Maintenance','Other'];
export function TxForm({init,onSave,onCancel,lockType}:{init:Omit<Transaction,'id'>;onSave:(t:Omit<Transaction,'id'>)=>void;onCancel:()=>void;lockType?:boolean}){
const db=useDB();const [f,setF]=useState<any>({...init,amt:init.amountPaise?String(init.amountPaise/100):''});const set=(k:string,v:string)=>setF((p:any)=>({...p,[k]:v}));
const save=()=>safe(()=>{const{amt,...r}=f;onSave({...r,amountPaise:Math.round(+amt*100),method:f.type==='credit'?'credit':f.method})});
return<Card><div className="grid gap-2"><select className={inp} disabled={lockType} value={f.type} onChange={e=>set('type',e.target.value)}>{['sale','credit','expense','purchase','repay'].map(x=><option key={x}>{x}</option>)}</select>
<input className={inp} type="number" min="0" placeholder="Amount (₹)" value={f.amt} onChange={e=>set('amt',e.target.value)}/>
{(f.type==='credit'||f.type==='repay')&&<select className={inp} value={f.customerId??''} onChange={e=>set('customerId',e.target.value)}><option value="">Select customer</option>{db.customers.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select>}
{f.type==='purchase'&&<select className={inp} value={f.supplierId??''} onChange={e=>set('supplierId',e.target.value)}><option value="">Supplier (optional)</option>{db.suppliers.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select>}
{f.type==='expense'&&<select className={inp} value={f.category??'Other'} onChange={e=>set('category',e.target.value)}>{CATS.map(c=><option key={c}>{c}</option>)}</select>}
{f.type!=='credit'&&<select className={inp} value={f.method} onChange={e=>set('method',e.target.value)}><option>cash</option><option>upi</option></select>}
<input className={inp} type="date" value={f.date} onChange={e=>set('date',e.target.value)}/><input className={inp} placeholder="Description" value={f.description} onChange={e=>set('description',e.target.value)}/>
<div className="flex gap-2"><Btn onClick={save}>Confirm and Save</Btn><Btn kind="s" onClick={onCancel}>Cancel</Btn></div></div></Card>}
