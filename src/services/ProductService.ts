import type {Product} from '../types';import {StorageService as S} from './StorageService';import {uid,isoDay} from '../utils/money';
const check=(p:Omit<Product,'id'>)=>{if(!p.name.trim())throw new Error('Name is required');if(p.sellPaise<0||p.buyPaise<0||p.stock<0)throw new Error('Values cannot be negative')};
export const ProductService={add(p:Omit<Product,'id'>){check(p);S.update(d=>({...d,products:[...d.products,{...p,id:uid('p')}]}))},
update(id:string,p:Omit<Product,'id'>){check(p);S.update(d=>({...d,products:d.products.map(o=>o.id===id?{...p,id}:o)}))},
remove(id:string){S.update(d=>({...d,products:d.products.filter(p=>p.id!==id)}))},
adjust(id:string,delta:number,reason:string){S.update(d=>({...d,products:d.products.map(p=>p.id===id?{...p,stock:Math.max(0,p.stock+delta)}:p),stockMoves:[...d.stockMoves,{id:uid('m'),date:isoDay(),productId:id,delta,reason}]}))},
lowStock:()=>S.get().products.filter(p=>p.stock<=p.minStock)};
