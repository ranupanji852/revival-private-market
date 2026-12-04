export function formatRupiah(amount) {
    const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
    return 'Rp ' + safe.toLocaleString('id-ID');
}
export const VEXA_CREDITS_METHOD = {
    id: 0,
    code: 'vexa_credits',
    account_name: 'Vexa Credits',
    min_trx: 0,
    admin_fee: 0,
    admin_type: 'none',
    category: 'Vexa Credits',
    ordering: 0,
    picture_url: '/__l5e/assets-v1/56c1d18d-c9af-4c75-8773-4f9597a1183d/81400a9b3630_vexa-coin.webp',
    description: 'Saldo Vexa Credits tanpa biaya admin',
};
export const ACCOUNT_PAYMENT_CODES = [
    'qris',
    'va-bni-duitku',
    'va-bri-duitku',
    'va-mandiri-duitku',
    'va-maybank-duitku',
];
export function calculateTotalWithAdmin(subtotal, method) {
    if (!method || subtotal <= 0)
        return Math.max(0, Math.round(subtotal));
    const fee = Number(method.admin_fee || 0);
    if (fee <= 0 || method.admin_type === 'none')
        return Math.round(subtotal);
    if (method.admin_type === 'percentage') {
        if (fee >= 100)
            return Math.round(subtotal);
        return Math.ceil((subtotal / (100 - fee)) * 100);
    }
    if (method.admin_type === 'nominal') {
        return Math.round(subtotal + fee);
    }
    return Math.round(subtotal);
}
export function calculateAdminFee(subtotal, method) {
    if (!method || subtotal <= 0)
        return 0;
    return Math.max(0, calculateTotalWithAdmin(subtotal, method) - Math.round(subtotal));
}
export function formatAdminBadge(method) {
    if (method.admin_fee <= 0 || method.admin_type === 'none')
        return 'Tanpa Biaya Admin';
    if (method.admin_type === 'percentage') {
        return `+${method.admin_fee}%`;
    }
    return `+${formatRupiah(method.admin_fee)}`;
}
export function formatDateId(iso) {
    try {
        return new Date(iso).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        });
    }
    catch {
        return iso;
    }
}
export function stripHtml(html) {
    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}
