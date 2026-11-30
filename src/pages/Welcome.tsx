import {useNavigate} from 'react-router-dom';import {StorageService as S} from '../services/StorageService';import {useDB} from '../hooks/useDB';import {Btn} from '../components/ui';
export default function Welcome(){const nav=useNavigate(),db=useDB();return<div className="min-h-screen grid place-items-center p-4"><div className="bg-white rounded-2xl p-6 max-w-md text-center shadow">
<h1 className="text-3xl font-bold">🏪 Dukaan Dost</h1><p className="my-3">Speak or type your sales, udhaar and expenses. Every entry is shown for approval before it is saved.</p>
<div className="flex gap-2 justify-center mb-4">{([['hi','हिन्दी'],['mr','मराठी'],['en','English']] as const).map(([k,l])=><Btn key={k} kind={db.settings.lang===k?'p':'s'} onClick={()=>S.update(d=>({...d,settings:{...d.settings,lang:k}}))}>{l}</Btn>)}</div>
<Btn onClick={()=>nav('/dashboard')}>Start using Dukaan Dost</Btn></div></div>}
