export function initialProductItem(items, search) {
    const id = Number(new URLSearchParams(search).get('product_item_id'));
    return id ? items?.find((item) => item.id === id) ?? null : null;
}

export function formatProductOrderCount(count) {
    if (typeof count !== 'number') return count || '10 rb+ terjual';
    const formatted = new Intl.NumberFormat('id-ID', { notation: 'compact', maximumFractionDigits: 1 }).format(count);
    return `${formatted}+ terjual`;
}