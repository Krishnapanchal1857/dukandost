export const rupeesToPaise=(r:number)=>Math.round(r*100);
export const formatINR=(p:number)=>(p/100).toLocaleString('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});
export const isoDay=(back=0)=>{const d=new Date();d.setDate(d.getDate()-back);return d.toISOString().slice(0,10)};
export const uid=(p:string)=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
