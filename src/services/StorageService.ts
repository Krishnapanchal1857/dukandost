// Only file touching localStorage. Replace with a Supabase-backed implementation later.
import type {DB} from '../types';import {buildSeed} from '../data/seed';
const KEY='dukaan-dost:v1';let db:DB=load();const subs=new Set<()=>void>();
function load():DB{try{const r=localStorage.getItem(KEY);if(r)return JSON.parse(r) as DB}catch{}return buildSeed()}
export const StorageService={get:()=>db,
update(fn:(d:DB)=>DB){db=fn(structuredClone(db));try{localStorage.setItem(KEY,JSON.stringify(db))}catch{throw new Error('Could not save locally (storage full or blocked)')}subs.forEach(f=>f())},
reset(){this.update(()=>buildSeed())},subscribe(f:()=>void){subs.add(f);return()=>{subs.delete(f)}},exportJSON:()=>JSON.stringify(db,null,2)};
