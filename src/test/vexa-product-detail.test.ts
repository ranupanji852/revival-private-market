import { describe, expect, it } from 'vitest';
import { initialProductItem, formatProductOrderCount } from '@/features/vexa/lib/product-detail';
import { getCatalogProduct, resolveProductHref } from '@/features/vexa/data/catalog';

describe('Reference product-detail behavior', () => {
    const items = [{ id: 2239, name: 'Weekly Diamond Pass' }, { id: 3774, name: 'Weekly Diamond Pass 2x' }];
    it('starts without an automatically selected item', () => {
        expect(initialProductItem(items, '')).toBeNull();
    });
    it('preserves an explicit product-item link', () => {
        expect(initialProductItem(items, '?product_item_id=3774')?.id).toBe(3774);
        expect(initialProductItem(items, '?product_item_id=999')).toBeNull();
    });
    it('opens joki variants at their dedicated purchase address', () => {
        expect(resolveProductHref('joki-rank-mobile-legends-mlbb')).toBe('/joki/joki-rank-mobile-legends-mlbb');
    });
    it('preserves reference sales figures', () => {
        expect(formatProductOrderCount(800000)).toBe('800 rb+ terjual');
        expect(formatProductOrderCount(100)).toBe('100+ terjual');
    });
    it('shows account-ID guidance only where the reference provides it', () => {
        expect(getCatalogProduct('mobile-legends')?.hasGuide).toBe(true);
        expect(getCatalogProduct('telkomsel-pulsa')?.hasGuide).toBe(false);
    });
});