import {createClient} from '@supabase/supabase-js';
import {describe,it,expect} from 'vitest';
import type {Database} from '@/integrations/supabase/types';

const url=import.meta.env['VITE_SUPABASE_URL'];
const key=import.meta.env['VITE_SUPABASE_PUBLISHABLE_KEY'];
if(!url||!key)throw new Error('Cloud test configuration unavailable');
const client=createClient<Database>(url,key,{
 auth:{persistSession:false,autoRefreshToken:false},
 global:{fetch:(input,init)=>{
  const headers=new Headers(init?.headers);
  if(key.startsWith('sb_')&&headers.get('Authorization')===`Bearer ${key}`)headers.delete('Authorization');
  headers.set('apikey',key);
  return fetch(input,{...init,headers});
 }},
});

describe('Catalog visitor access',()=>{
 it('denies direct visitor access to product editor records',async()=>{
  const {error}=await client.from('catalog_products').select('*');
  expect(error?.code).toBe('42501');
 });
 it('denies direct visitor access to catalog deletion records',async()=>{
  const {error}=await client.from('catalog_deleted').select('*');
  expect(error?.code).toBe('42501');
 });
 it('keeps the read-only storefront projection available to visitors',async()=>{
  const {data,error}=await client.rpc('get_storefront_catalog');
  expect(error).toBeNull();
  expect(data).toEqual({products:expect.any(Array),deleted:expect.any(Array)});
 });
});