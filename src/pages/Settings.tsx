import {useDB} from '../hooks/useDB';import {StorageService as S} from '../services/StorageService';import {Card,Btn,inp} from '../components/ui';
export default function Settings(){const db=useDB(),s=db.settings;const set=(k:string,v:string|boolean)=>S.update(d=>({...d,settings:{...d.settings,[k]:v}}));
const dl=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([S.exportJSON()],{type:'application/json'}));a.download='dukaan-dost-data.json';a.click()};
return<div><h1 className="text-2xl font-bold mb-3">Settings</h1><Card><div className="grid gap-2">
<label>Shop name<input className={inp} value={s.shopName} onChange={e=>set('shopName',e.target.value)}/></label><label>Owner name<input className={inp} value={s.owner} onChange={e=>set('owner',e.target.value)}/></label>
<label>Language<select className={inp} value={s.lang} onChange={e=>set('lang',e.target.value)}><option value="hi">Hindi</option><option value="mr">Marathi</option><option value="en">English</option></select></label>
<label>Date format<select className={inp} value={s.dateFormat} onChange={e=>set('dateFormat',e.target.value)}><option>DD/MM/YYYY</option><option>YYYY-MM-DD</option></select></label><div>Currency: INR (₹)</div>
<label className="flex items-center gap-2 min-h-12"><input type="checkbox" className="w-6 h-6" checked={s.speak} onChange={e=>set('speak',e.target.checked)}/>Speak voice answers</label>
<Btn kind="s" onClick={dl}>Export local data (JSON)</Btn><Btn kind="d" onClick={()=>confirm('Reset ALL data to demo data?')&&S.reset()}>Reset Demo Data</Btn></div></Card></div>}
