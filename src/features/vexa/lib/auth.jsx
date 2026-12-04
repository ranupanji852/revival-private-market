import React,{createContext,useContext,useEffect,useState,useCallback} from 'react';
import {supabase} from '@/integrations/supabase/client';
import {lovable} from '@/integrations/lovable';
const AuthContext=createContext({user:null,authReady:false,mutations:[]});
export function AuthProvider({children}){
 const [user,setUser]=useState(null),[authReady,setAuthReady]=useState(false),[mutations,setMutations]=useState([]),[sessionUser,setSessionUser]=useState(null);
 const refresh=useCallback(async(account)=>{
  if(!account){setUser(null);setMutations([]);setAuthReady(true);return;}
  setSessionUser(account);
  const init=await supabase.rpc('initialize_member');if(init.error){setUser(null);setAuthReady(true);return;}
  const [profile,roles,history]=await Promise.all([supabase.from('profiles').select('*').eq('id',account.id).single(),supabase.from('user_roles').select('role').eq('user_id',account.id),supabase.from('wallet_mutations').select('*').eq('user_id',account.id).order('created_at',{ascending:false})]);
  if(profile.data)setUser({id:account.id,name:profile.data.name,email:profile.data.email,phone:profile.data.phone,current_saldo:profile.data.current_saldo,role:roles.data?.some(r=>r.role==='admin')?'Admin':'Member'});
  setMutations((history.data??[]).map(r=>({...r,createdAt:r.created_at})));setAuthReady(true);
 },[]);
 useEffect(()=>{let active=true;supabase.auth.getSession().then(({data})=>{if(active)void refresh(data.session?.user??null)});const {data}=supabase.auth.onAuthStateChange((_event,session)=>{setSessionUser(session?.user??null);setTimeout(()=>{if(active)void refresh(session?.user??null)},0)});return()=>{active=false;data.subscription.unsubscribe()};},[refresh]);
 const loginWithGoogle=async()=>{const result=await lovable.auth.signInWithOAuth('google',{redirect_uri:window.location.origin+'/login'});return {ok:!result.error,message:result.error?.message??''};};
 const logout=async()=>{await supabase.auth.signOut();setSessionUser(null);setUser(null);setMutations([])};
 const depositSaldo=async(amount,method)=>{const clean=Math.min(10000000,Math.max(0,Math.round(amount)));if(!clean)return;const {data,error}=await supabase.rpc('wallet_change',{change_amount:clean,change_description:`Deposit Vexa Credits via ${method}`});if(error||!data)throw new Error('Deposit gagal.');await refresh(sessionUser)};
 const deductSaldo=async(amount,description)=>{if(amount<=0)return false;const {data,error}=await supabase.rpc('wallet_change',{change_amount:-Math.round(amount),change_description:description});if(error)throw error;if(data)await refresh(sessionUser);return !!data};
 const updateProfile=async(payload)=>{if(!sessionUser)return;const {error}=await supabase.from('profiles').update({name:payload.name.trim().slice(0,120)||user.name,phone:payload.phone.trim().slice(0,32)}).eq('id',sessionUser.id);if(error)throw error;await refresh(sessionUser)};
 return <AuthContext.Provider value={{user,authReady,mutations,loginWithGoogle,logout,depositSaldo,deductSaldo,updateProfile}}>{children}</AuthContext.Provider>
}
export function useAuth(){return useContext(AuthContext)}
