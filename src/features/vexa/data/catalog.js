import {useSuspenseQuery,useQueryClient} from '@tanstack/react-query';
import {supabase} from '@/integrations/supabase/client';
import {getPublicCatalog} from '@/lib/vexa.functions';
import fullCatalogRaw from './fullCatalog.json';
import allAccountsRaw from './allAccounts.json';
import akunPagesMetaRaw from './akunPagesMeta.json';
import accountReference from './accountReference.json';
import productDetails from './productDetails.json';
import productDetailSupplements from './productDetailSupplements.json';
import jokiDetails from './jokiDetails.json';
import productPresentation from './productPresentation.json';
import {TOPUP_DATA} from './topupData';
import {HOME_DATA} from './homeData';
import {sanitizeCatalogProductForFirestore,sanitizeSlug} from '../lib/validation';
export const catalogOptions={queryKey:['vexa-catalog'],queryFn:()=>getPublicCatalog(),staleTime:10000};
let snapshot={products:[],deleted:[]};
let notify=()=>{};
export function useCatalogVersion(){const query=useSuspenseQuery(catalogOptions);const client=useQueryClient();snapshot=query.data;notify=()=>client.invalidateQueries({queryKey:catalogOptions.queryKey});return query.dataUpdatedAt;}
export function getMergedCatalogMap(){const merged=Object.fromEntries(Object.entries(fullCatalogRaw).map(([slug,product])=>[slug,{...product,...productDetails[slug],...productDetailSupplements[slug],...jokiDetails[slug],...productPresentation[slug]}]));for(const r of snapshot.products)merged[r.slug]={...r.payload,isCustom:!fullCatalogRaw[r.slug],isEdited:!!fullCatalogRaw[r.slug]};for(const r of snapshot.deleted)delete merged[r.slug];return merged;}
export function getCatalogRevisionSnapshot(){return {customCount:snapshot.products.length,deletedCount:snapshot.deleted.length};}
export async function saveCatalogProduct(product){const {data}=await supabase.auth.getSession();if(!data.session)throw new Error('Silakan masuk sebagai Admin.');const payload=sanitizeCatalogProductForFirestore(product,data.session.user.id);const {error}=await supabase.from('catalog_products').upsert({slug:payload.slug,payload,updated_by:data.session.user.id});if(error)throw new Error('Hanya Admin dapat mengubah katalog.');await supabase.from('catalog_deleted').delete().eq('slug',payload.slug);await notify();return payload;}
export async function deleteCatalogProduct(slug){slug=sanitizeSlug(slug);const {error}=await supabase.from('catalog_products').delete().eq('slug',slug);if(error)throw error;if(fullCatalogRaw[slug]){const res=await supabase.from('catalog_deleted').insert({slug});if(res.error)throw res.error;}await notify();}
export async function resetCustomCatalogChanges(){for(const r of snapshot.products){const {error}=await supabase.from('catalog_products').delete().eq('slug',r.slug);if(error)throw error;}for(const r of snapshot.deleted){const {error}=await supabase.from('catalog_deleted').delete().eq('slug',r.slug);if(error)throw error;}await notify();}
const fullCatalog = fullCatalogRaw;
const allAccounts = allAccountsRaw;
export function resolveProductHref(slug) {
    if (slug === 'mobile-legends-akun')
        return '/beli-akun/mobile-legends';
    if (slug === 'free-fire-akun')
        return '/beli-akun/free-fire';
    if (slug === 'e-football-akun')
        return '/beli-akun/e-football';
    if (slug === 'roblox-akun')
        return '/beli-akun/roblox';
    if (slug === 'point-blank-akun')
        return '/beli-akun/point-blank';
    if (slug === 'pubg-mobile-akun')
        return '/beli-akun/pubg-mobile';
    if (slug.startsWith('joki-'))
        return `/joki/${slug}`;
    return `/topup/${slug}`;
}
function normalizeFaqs(rawFaqs, fallback) {
    if (!rawFaqs || rawFaqs.length === 0)
        return fallback;
    return rawFaqs.map((f, idx) => ({
        id: idx + 1,
        question: f.question || f.q || 'Pertanyaan Umum',
        answerHtml: f.answerHtml || f.a || '',
    }));
}
export function getCatalogProduct(slug) {
    const merged = getMergedCatalogMap();
    const entry = merged[slug];
    if (!entry)
        return null;
    if (slug === 'mobile-legends') {
        return {
            ...entry,
            faqs: normalizeFaqs(entry.faqs, TOPUP_DATA.ml.faqs),
            footerHtml: entry.footerHtml || TOPUP_DATA.ml.footerHtml,
        };
    }
    if (slug === 'free-fire') {
        return {
            ...entry,
            faqs: normalizeFaqs(entry.faqs, TOPUP_DATA.ff.faqs),
            footerHtml: entry.footerHtml || TOPUP_DATA.ff.footerHtml,
        };
    }
    return {
        ...entry,
        faqs: normalizeFaqs(entry.faqs, HOME_DATA.homeFaqs),
        footerHtml: entry.footerHtml || HOME_DATA.homeFooterDesc,
    };
}
export function getAllCatalogProducts() {
    const merged = getMergedCatalogMap();
    const customOnly = Object.values(merged).filter((p) => p.isCustom);
    const baseOrEdited = Object.values(merged).filter((p) => !p.isCustom);
    return [...customOnly, ...baseOrEdited];
}
export function getAccountsByGame(game) {
    return (allAccounts[game] || []).map((account) => ({
        ...account,
        description: accountReference.descriptions[account.slug] ?? account.description,
    }));
}
export function getAccountBySlug(game, accountSlug) {
    const list = getAccountsByGame(game);
    return (list.find((a) => a.slug === accountSlug || a.code.toLowerCase() === accountSlug.toLowerCase()) ||
        null);
}
const akunPagesMeta = akunPagesMetaRaw;
export function getAccountPageMeta(game) {
    const entry = akunPagesMeta[game] || akunPagesMeta['mobile-legends'];
    return {
        ...entry,
        ...accountReference.pages[game],
    };
}
