import {createFileRoute,useNavigate} from '@tanstack/react-router';
import {useEffect,useState} from 'react';
import {supabase} from '@/integrations/supabase/client';
import {VexaControl} from '@/features/vexa/components/VexaControl';
import {vexaHead} from '@/lib/vexa-head';
export const Route=createFileRoute('/reset-password')({head:()=>vexaHead('Atur Kata Sandi','Verifikasi email dan atur kata sandi akun VexaGame.'),component:Setup});
function Setup(){const navigate=useNavigate();const [password,setPassword]=useState('');const [session,setSession]=useState(false);const [message,setMessage]=useState('');const [busy,setBusy]=useState(false);
 useEffect(()=>{void supabase.auth.getSession().then(({data})=>setSession(!!data.session));const {data}=supabase.auth.onAuthStateChange((_event,s)=>setSession(!!s));return()=>data.subscription.unsubscribe();},[]);
 async function save(e:React.FormEvent){e.preventDefault();setBusy(true);const {error}=await supabase.auth.updateUser({password});setBusy(false);if(error){setMessage(error.message);return;}void navigate({to:'/dashboard'});}
 return <section className="mx-auto w-full max-w-md px-5 py-16"><h1 className="text-2xl font-bold">Atur Kata Sandi VexaGame</h1>{!session?<p className="mt-4 text-muted-foreground">Buka tautan verifikasi dari email Anda terlebih dahulu.</p>:<form onSubmit={save} className="mt-6 space-y-4"><label className="block text-sm">Kata sandi baru<input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)} className="mt-2 w-full rounded-md border border-input bg-card px-3 py-3"/></label>{message&&<p role="alert" className="text-destructive">{message}</p>}<VexaControl type="submit" disabled={busy} className="w-full rounded-md vexa-btn-gradient py-3 font-semibold">{busy?'Menyimpan...':'Simpan Kata Sandi'}</VexaControl></form>}</section>
}
