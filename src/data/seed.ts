import type {DB,Transaction} from '../types';import {isoDay} from '../utils/money';
export function buildSeed():DB{let s=7;const R=()=>(s=(s*9301+49297)%233280)/233280;
const customers=['Rahul Sharma','Sunita Patil','Ramesh Patil','Ramesh Kale','Anita Deshmukh','Mohammed Shaikh'].map((name,i)=>({id:'c'+i,name,phone:'98200000'+(10+i)}));
const suppliers=['Agro Traders','Metro Wholesale','Dairy Fresh','Sai Distributors','Pharma Care'].map((name,i)=>({id:'s'+i,name,phone:'98100000'+(10+i)}));
const raw:[string,string,number,number,number][]=[['Rice','Grocery',4200,5000,40],['Wheat','Grocery',2800,3400,35],['Sugar','Grocery',3800,4400,6],['Milk','Dairy',2500,2800,20],['Cooking Oil','Grocery',11000,12500,4],['Biscuits','Snacks',800,1000,50],['Soap','Personal care',2800,3500,25],['Tea','Grocery',9000,10500,12],['Paracetamol','Medical',1500,2200,30],['Notebooks','Stationery',2500,3500,18]];
const products=raw.map((p,i)=>({id:'p'+i,name:p[0],category:p[1],buyPaise:p[2],sellPaise:p[3],stock:p[4],minStock:10,...(p[0]==='Paracetamol'?{batch:'PCM-2291',expiry:'2027-08'}:{})}));
const transactions:Transaction[]=[];const bal:Record<string,number>={};let n=0;
const add=(date:string,t:Omit<Transaction,'id'|'date'>)=>transactions.push({id:'t'+n++,date,...t});
for(let d=6;d>=0;d--){for(let i=0;i<5;i++){const r=R(),a=(Math.floor(R()*28)+4)*5000,c=customers[Math.floor(R()*6)],date=isoDay(d);
if(r<.35)add(date,{type:'sale',method:'cash',amountPaise:a,description:'Daily sales'});
else if(r<.55)add(date,{type:'sale',method:'upi',amountPaise:a,description:'UPI sales'});
else if(r<.72){add(date,{type:'credit',method:'credit',amountPaise:a/2,customerId:c.id,description:'Udhaar'});bal[c.id]=(bal[c.id]||0)+a/2}
else if(r<.88&&(bal[c.id]||0)>0){const x=Math.min(bal[c.id],a/4);add(date,{type:'repay',method:'cash',amountPaise:x,customerId:c.id,description:'Repayment'});bal[c.id]-=x}
else add(date,{type:'expense',method:'cash',amountPaise:a/5,category:['Rent','Electricity','Transport','Salary','Maintenance'][i%5],description:'Shop expense'})}
if(d%3===0)add(isoDay(d),{type:'purchase',method:'cash',amountPaise:60000+d*5000,supplierId:'s'+(d%5),category:'Stock purchase',description:'Stock purchase'})}
return{settings:{shopName:'Sharma Kirana Store',owner:'Rajesh Sharma',lang:'en',dateFormat:'DD/MM/YYYY',speak:true},customers,suppliers,products,transactions,stockMoves:[]}}
