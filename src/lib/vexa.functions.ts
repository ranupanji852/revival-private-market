import {createServerFn} from '@tanstack/react-start';
import {createClient} from '@supabase/supabase-js';
import {z} from 'zod';
import type {Database} from '@/integrations/supabase/types';
export const getPublicCatalog=createServerFn({method:'GET'}).handler(async()=>{
 const key=process.env['SUPABASE_PUBLISHABLE_KEY'];const url=process.env['SUPABASE_URL'];
 if(!key||!url)throw new Error('Cloud configuration unavailable');
 const client=createClient<Database>(url,key,{auth:{persistSession:false},global:{fetch:(input,init)=>{const headers=new Headers(init?.headers);if(key.startsWith('sb_')&&headers.get('Authorization')===`Bearer ${key}`)headers.delete('Authorization');headers.set('apikey',key);return fetch(input,{...init,headers});}}});
 // Only the fixed storefront projection is public; editor records stay admin-only.
 const {data,error}=await client.rpc('get_storefront_catalog');
 if(error)throw new Error('Katalog tidak dapat dimuat.');
 return z.object({products:z.array(z.object({slug:z.string(),payload:z.record(z.string(),z.json())})),deleted:z.array(z.object({slug:z.string()}))}).parse(data);
});
const orderSchema=z.object({id:z.string().regex(/^[A-Z0-9-]{4,40}$/),productName:z.string().min(1).max(120),productSlug:z.string().min(1).max(160),targetAccount:z.string().min(1).max(160),itemName:z.string().min(1).max(160),itemPrice:z.number().int().min(0).max(1e9),voucherDiscount:z.number().int().min(0).max(1e9),paymentMethod:z.string().min(1).max(60),adminFee:z.number().int().min(0).max(1e7),grandTotal:z.number().int().min(0).max(1e9),whatsapp:z.string().min(6).max(32),email:z.string().max(160),status:z.enum(['Menunggu Pembayaran','Dalam Proses','Berhasil · Terkirim Instan','Gagal']),createdAt:z.string()});
const guestSchema=z.object({token:z.string().min(64).max(80).regex(/^[a-f0-9-]+$/),action:z.enum(['list','save','status','find']),order:orderSchema.optional(),id:z.string().regex(/^[A-Z0-9-]{4,40}$/).optional(),status:z.enum(['Dalam Proses','Berhasil · Terkirim Instan']).optional()});
export const guestOrders=createServerFn({method:'POST'}).inputValidator((input)=>guestSchema.parse(input)).handler(async({data})=>{
 // Guest access is scoped by a high-entropy capability; invoice IDs alone never grant access.
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(data.token)))).map(v=>v.toString(16).padStart(2,'0')).join('');
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 if(data.action==='save'){
  if(!data.order)throw new Error('Pesanan tidak lengkap.');
  const {error}=await supabaseAdmin.from('orders').insert({id:data.order.id,guest_hash:hash,payload:data.order,status:'Menunggu Pembayaran'});if(error)throw new Error('Gagal menyimpan pesanan.');
 }else if(data.action==='status'){
  if(!data.id||!data.status)throw new Error('Status tidak valid.');
  const {error}=await supabaseAdmin.from('orders').update({status:data.status}).eq('id',data.id).eq('guest_hash',hash).in('status',['Menunggu Pembayaran','Dalam Proses']);if(error)throw new Error('Gagal memperbarui pesanan.');
 }
 let query=supabaseAdmin.from('orders').select('id,payload,status,created_at').eq('guest_hash',hash).order('created_at',{ascending:false}).limit(30);
 if(data.action==='find'&&data.id)query=query.eq('id',data.id);
 const {data:rows,error}=await query;if(error)throw new Error('Gagal membaca pesanan.');return rows??[];
});
