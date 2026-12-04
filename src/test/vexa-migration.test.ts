import {describe,it,expect} from 'vitest';
import {sanitizeOrderId,BLUEPRINT_LIMITS} from '@/features/vexa/lib/validation';
import {getAccountsByGame,getAllCatalogProducts,resolveProductHref} from '@/features/vexa/data/catalog';
describe('Preserved VexaGame catalog',()=>{
 it('keeps all 190 source products',()=>expect(getAllCatalogProducts()).toHaveLength(190));
 it('keeps all 340 source account listings',()=>expect(['mobile-legends','free-fire','e-football','roblox','point-blank','pubg-mobile'].reduce((n,g)=>n+getAccountsByGame(g).length,0)).toBe(340));
 it('preserves the account category purchase address',()=>expect(resolveProductHref('free-fire-akun')).toBe('/beli-akun/free-fire'));
 it('preserves the 40-character invoice limit',()=>{expect(BLUEPRINT_LIMITS.orderIdMaxLength).toBe(40);expect(sanitizeOrderId('A'.repeat(60))).toHaveLength(40)});
});
