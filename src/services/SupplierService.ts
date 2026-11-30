import {StorageService as S} from './StorageService';import {uid} from '../utils/money';
export const SupplierService={add(name:string,phone:string){if(!name.trim())throw new Error('Name is required');S.update(d=>({...d,suppliers:[...d.suppliers,{id:uid('s'),name:name.trim(),phone}]}))},
purchases:(id:string)=>S.get().transactions.filter(t=>t.supplierId===id&&t.type==='purchase')};
