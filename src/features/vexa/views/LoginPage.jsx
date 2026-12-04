import { VexaControl } from '../components/VexaControl';
import React, { useEffect, useState } from 'react';
import { Loader2, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../lib/auth';
import { Link, useRouter } from '../lib/router';
import { VexaImage } from '../components/VexaImage';
import {supabase} from '@/integrations/supabase/client';
function GoogleLogoSvg() {
    return (<svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="var(--vexa-tone-61)" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/>
      <path fill="var(--vexa-tone-62)" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/>
      <path fill="var(--vexa-tone-63)" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/>
      <path fill="var(--vexa-tone-64)" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/>
    </svg>);
}
export function LoginPage({ initialMode = 'login' }) {
    const { user, authReady, loginWithGoogle } = useAuth();
    const { navigate } = useRouter();
    const [submitting, setSubmitting] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [emailMode,setEmailMode]=useState(initialMode);const [notice,setNotice]=useState('');
    async function submitEmail(e){e.preventDefault();setSubmitting(true);setErrorMsg('');setNotice('');try{
      const options={emailRedirectTo:window.location.origin+'/reset-password'};
      const result=emailMode==='register'?await supabase.auth.signUp({email,password,options}):await supabase.auth.signInWithPassword({email,password});
      if(result.error)throw result.error;if(result.data.session)navigate('/dashboard');else setNotice('Periksa email Anda untuk verifikasi, lalu pilih kata sandi.');
    }catch(e){setErrorMsg(e.message||'Gagal masuk.')}finally{setSubmitting(false)}}
    async function sendSetup(){setErrorMsg('');if(!email){setErrorMsg('Masukkan alamat email Anda.');return;}setSubmitting(true);try{const {error}=await supabase.auth.signInWithOtp({email,options:{emailRedirectTo:window.location.origin+'/reset-password'}});if(error)throw error;setNotice('Periksa email Anda untuk verifikasi dan pengaturan kata sandi.');}catch(e){setErrorMsg(e.message)}finally{setSubmitting(false)}}

    useEffect(() => {
        setErrorMsg('');
    }, [initialMode]);
    useEffect(() => {
        if (authReady && user) {
            navigate('/dashboard');
        }
    }, [authReady, user, navigate]);
    const handleGoogleSignIn = async () => {
        setErrorMsg('');
        setSubmitting(true);
        try {
            const res = await loginWithGoogle();
            if (!res.ok) {
                setErrorMsg(res.message);
            }
            else {
                // The confirmed session effect handles navigation.
            }
        }
        finally {
            setSubmitting(false);
        }
    };
    return (<div className="bg-foreground text-vexa-tone-40 bg-cover lg:bg-contain" style={{
            minHeight: 'calc(100vh - 90px)',
            backgroundImage: 'url(/__l5e/assets-v1/f4523e36-8a51-41d3-9911-6d3da60ae700/8c3df9a60d68_auth-right-bg.webp)',
            backgroundPosition: 'right bottom',
            backgroundRepeat: 'no-repeat',
        }}>
      <div className="container relative z-10 mx-auto max-w-screen-2xl overflow-hidden px-4 md:px-8 2xl:px-3 w-full flex flex-col-reverse lg:flex-row">
        <div className="hidden lg:flex flex-1 flex-col justify-center py-12 pr-8">
          <div className="max-w-md space-y-4">
            <h1 className="text-4xl font-extrabold text-vexa-tone-40 leading-tight">
              Selamat Datang di <span className="text-primary">VexaGame</span>
            </h1>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Masuk dengan akun Google Anda untuk mengakses Vexa Credits tanpa biaya admin,
              menyimpan pesanan langsung ke server cloud, dan mengakses Dashboard Member maupun
              Admin VexaGame.
            </p>
          </div>
        </div>

        <div className="flex-1 py-8 relative flex flex-col items-center lg:items-end">
          <div className="max-w-xl w-full flex flex-col">
            <VexaImage src="/assets/img/e6e68a908b6b_princess-chara-1.webp" alt="princess chara" className="self-center w-[210px] h-[210px] object-contain relative z-10 pointer-events-none"/>

            <div className="bg-foreground rounded-md px-6 sm:px-9 py-12 sm:py-16 relative shadow-2xl border border-ink/10">
              <div className="flex flex-col gap-y-5 items-stretch">
                <div className="text-center space-y-1.5">
                  <p className="text-3xl font-semibold text-vexa-tone-40">
                    {initialMode === 'register' ? 'Daftar / Masuk' : 'Login VexaGame'}
                  </p>
                  <p className="text-xs text-neutral-500">
                    Masuk ke akun VexaGame
                  </p>
                </div>

                {errorMsg && (<div className="rounded-md border border-danger-300 bg-danger-50 px-3.5 py-2.5 text-xs font-medium text-danger-700">
                    {errorMsg}
                  </div>)}

                <VexaControl type="button" disabled={!authReady || submitting} onClick={handleGoogleSignIn} className="w-full px-4 py-3.5 cursor-pointer inline-flex items-center justify-center gap-3 rounded-md border border-neutral-300 bg-foreground hover:bg-neutral-50 active:bg-neutral-100 text-sm font-bold text-vexa-tone-40 shadow-sm transition-all disabled:opacity-60">
                  {submitting || !authReady ? (<Loader2 className="w-5 h-5 animate-spin text-primary"/>) : (<GoogleLogoSvg />)}
                  <span>
                    {submitting ? 'Menghubungkan ke Google...' : 'Masuk dengan Google'}
                  </span>
                </VexaControl>

                {notice&&<p className="text-sm text-success-rich-700" role="status">{notice}</p>}
                <form onSubmit={submitEmail} className="space-y-3">
                  <label className="block text-sm text-vexa-tone-40">Email<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-vexa-tone-40 bg-foreground"/></label>
                  <label className="block text-sm text-vexa-tone-40">Kata sandi<input type="password" autoComplete={emailMode==='register'?'new-password':'current-password'} required minLength={8} value={password} onChange={e=>setPassword(e.target.value)} className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-vexa-tone-40 bg-foreground"/></label>
                  <VexaControl disabled={submitting} type="submit" className="w-full rounded-md vexa-btn-gradient py-3 font-semibold text-foreground">{emailMode==='register'?'Daftar dengan Email':'Masuk dengan Email'}</VexaControl>
                </form>
                <div className="flex flex-wrap justify-between gap-3 text-xs text-vexa-tone-40">
                  <VexaControl type="button" onClick={()=>setEmailMode(emailMode==='register'?'login':'register')}>{emailMode==='register'?'Sudah punya akun? Masuk':'Daftar akun baru'}</VexaControl>
                  <VexaControl type="button" disabled={submitting} onClick={sendSetup}>Verifikasi email / Atur ulang kata sandi</VexaControl>
                </div>
                <div className="rounded-lg bg-neutral-50 border border-neutral-200 p-4 space-y-2.5 text-xs text-neutral-700">
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5"/>
                    <span>
                      <strong>Member Baru:</strong> Otomatis mendapat bonus saldo{' '}
                      <strong className="text-vexa-tone-40">Rp 50.000 Vexa Credits</strong> dan
                      riwayat transaksi tersinkron antar perangkat.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-brand-orange shrink-0 mt-0.5"/>
                    <span>
                      <strong>Akses Admin:</strong> Login dengan email Admin utama untuk mengelola
                      katalog produk &amp; memproses seluruh pesanan masuk.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success-rich-600 shrink-0 mt-0.5"/>
                    <span>
                      Tanpa perlu mengingat kata sandi tambahan — cukup 1 klik melalui akun Google.
                    </span>
                  </div>
                </div>

                <Link href="/" className="text-center text-xs text-neutral-500 hover:text-primary transition-colors pt-1">
                  Kembali ke Beranda
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);
}
