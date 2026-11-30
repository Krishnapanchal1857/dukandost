import {StorageService as S} from './StorageService';import {uid} from '../utils/money';
export const CustomerService={
add(name:string,phone:string){if(!name.trim())throw new Error('Name is required');if(phone&&!/^[0-9+\- ]{7,15}$/.test(phone))throw new Error('Invalid phone');const c={id:uid('c'),name:name.trim(),phone};S.update(d=>({...d,customers:[...d.customers,c]}));return c},
update(id:string,name:string,phone:string){if(!name.trim())throw new Error('Name is required');S.update(d=>({...d,customers:d.customers.map(c=>c.id===id?{...c,name:name.trim(),phone}:c)}))},
ledger:(id:string)=>S.get().transactions.filter(t=>t.customerId===id).sort((a,b)=>a.date.localeCompare(b.date)),
summary(id:string){const L=this.ledger(id),credit=L.filter(t=>t.type==='credit').reduce((a,t)=>a+t.amountPaise,0),repaid=L.filter(t=>t.type==='repay').reduce((a,t)=>a+t.amountPaise,0);return{credit,repaid,outstanding:credit-repaid}}};
