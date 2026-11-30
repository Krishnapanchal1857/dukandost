import type {Transaction,TxType,Method} from '../types';import {StorageService as S} from './StorageService';import {uid} from '../utils/money';
export interface Filter{search?:string;type?:TxType|'';method?:Method|'';from?:string;to?:string}
function validate(t:Omit<Transaction,'id'>){if(!Number.isInteger(t.amountPaise)||t.amountPaise<=0)throw new Error('Amount must be above zero');
if((t.type==='credit'||t.type==='repay')&&!t.customerId)throw new Error('Choose a customer');if(!/^\d{4}-\d{2}-\d{2}$/.test(t.date))throw new Error('Invalid date')}
export const TransactionService={
add(t:Omit<Transaction,'id'>){validate(t);const x={...t,id:uid('t')};S.update(d=>({...d,transactions:[...d.transactions,x]}));return x},
update(id:string,t:Omit<Transaction,'id'>){validate(t);S.update(d=>({...d,transactions:d.transactions.map(o=>o.id===id?{...t,id}:o)}))},
remove(id:string){S.update(d=>({...d,transactions:d.transactions.filter(t=>t.id!==id)}))},
list(f:Filter={}){const d=S.get(),name=(id?:string)=>d.customers.find(c=>c.id===id)?.name??'';const q=f.search?.toLowerCase();
return d.transactions.filter(t=>(!f.type||t.type===f.type)&&(!f.method||t.method===f.method)&&(!f.from||t.date>=f.from)&&(!f.to||t.date<=f.to)&&(!q||(t.description+name(t.customerId)+(t.category??'')).toLowerCase().includes(q))).sort((a,b)=>b.date.localeCompare(a.date))},
/** profitEstimate is NOT net profit: no cost-of-goods data. */
totals(f:Filter={}){const L=this.list(f),sum=(p:(t:Transaction)=>boolean)=>L.filter(p).reduce((a,t)=>a+t.amountPaise,0);
const cash=sum(t=>t.type==='sale'&&t.method==='cash'),upi=sum(t=>t.type==='sale'&&t.method==='upi'),credit=sum(t=>t.type==='credit'),repaid=sum(t=>t.type==='repay'),expenses=sum(t=>t.type==='expense'),stockPurchases=sum(t=>t.type==='purchase');
return{sales:cash+upi+credit,cashSales:cash,upiSales:upi,creditSales:credit,repayments:repaid,expenses,stockPurchases,received:cash+upi+repaid,profitEstimate:cash+upi+credit-expenses-stockPurchases}},
toCSV(){const d=S.get(),q=(s:string)=>'"'+s.replace(/"/g,'""')+'"';return 'date,type,amount_inr,method,customer,category,description\n'+this.list().map(t=>[t.date,t.type,t.amountPaise/100,t.method,q(d.customers.find(c=>c.id===t.customerId)?.name??''),q(t.category??''),q(t.description)].join(',')).join('\n')}};
