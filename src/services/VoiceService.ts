// Basic rule-based parser (not AI). Hindi/Marathi/English keywords in Latin script.
import type {Transaction,Customer} from '../types';import {isoDay} from '../utils/money';
export type Parsed={kind:'draft';draft:Omit<Transaction,'id'>}|{kind:'query';q:'sales'|'expenses'|'balance';customerId?:string}|{kind:'error';message:string};
export const VoiceService={supported:()=>typeof window!=='undefined'&&!!((window as any).SpeechRecognition||(window as any).webkitSpeechRecognition),
parse(text:string,customers:Customer[]):Parsed{const s=text.toLowerCase(),m=s.replace(/,/g,'').match(/(\d+(?:\.\d+)?)/),amountPaise=m?Math.round(+m[1]*100):0;
const c=customers.find(c=>c.name.toLowerCase().split(' ').some(w=>w.length>2&&s.includes(w)));
if(/kitn|how much|total|baaki|balance|kiti/.test(s))return c?{kind:'query',q:'balance',customerId:c.id}:{kind:'query',q:/kharc|expense|spent/.test(s)?'expenses':'sales'};
let type:Transaction['type']|null=null;
if(/wapas|diye|repaid|paid back|returned|repay|parat/.test(s))type='repay';else if(/udhaar|udhar|credit/.test(s))type='credit';
else if(/kharch|kharid|expense|spent/.test(s))type=/stock|maal/.test(s)?'purchase':'expense';else if(/sale|sold|bikri|becha|vikri/.test(s))type='sale';
if(!type)return{kind:'error',message:"Couldn't understand. Try 'Aaj 2000 rupaye ki sale hui'."};
return{kind:'draft',draft:{type,amountPaise,method:type==='credit'?'credit':'cash',customerId:c?.id,date:isoDay(),description:text,category:type==='expense'?'Other':undefined}}}};
