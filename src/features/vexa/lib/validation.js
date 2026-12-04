/**
 * Verbatim constants synchronized with firebase-blueprint.json & firestore.rules.
 */
export const BLUEPRINT_LIMITS = {
    idPattern: /^[a-zA-Z0-9_-]+$/,
    idMaxLength: 128,
    slugPattern: /^[a-z0-9-]+$/,
    slugMaxLength: 100,
    orderIdPattern: /^[A-Z0-9-]+$/,
    orderIdMinLength: 4,
    orderIdMaxLength: 40,
    mutationIdMaxLength: 64,
    userNameMaxLength: 120,
    userEmailMaxLength: 160,
    userPhoneMaxLength: 32,
    mutationDescMaxLength: 240,
    catalogNameMaxLength: 120,
    catalogSubtitleMaxLength: 200,
    catalogCategorySlugs: [
        'game',
        'topup-login',
        'voucher',
        'pulsa',
        'paket-data',
        'entertainment',
        'joki',
        'akun',
    ],
    catalogCategoryNameMaxLength: 60,
    catalogPictureMaxLength: 400000,
    catalogCoverMaxLength: 2000,
    catalogRatingMaxLength: 16,
    catalogOrderCountMaxLength: 40,
    catalogDescMaxLength: 250000,
    catalogFooterMaxLength: 10000,
    catalogMaxInputs: 10,
    catalogMaxChildren: 20,
    catalogMaxCategories: 20,
    catalogMaxItems: 250,
    catalogMaxFaqs: 20,
    orderTextMaxLength: 160,
    orderProductNameMaxLength: 120,
    orderPaymentMaxLength: 60,
    orderStatuses: [
        'Menunggu Pembayaran',
        'Dalam Proses',
        'Berhasil · Terkirim Instan',
        'Gagal',
    ],
};
function clampString(val, maxLen, fallback = '') {
    const s = typeof val === 'string' ? val : val == null ? fallback : String(val);
    return s.length > maxLen ? s.slice(0, maxLen) : s;
}
export function sanitizeSlug(raw) {
    const cleaned = raw
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9-]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, BLUEPRINT_LIMITS.slugMaxLength);
    return cleaned || `produk-${Date.now()}`;
}
export function sanitizeOrderId(raw) {
    const cleaned = raw
        .toUpperCase()
        .trim()
        .replace(/[^A-Z0-9-]/g, 'X')
        .slice(0, BLUEPRINT_LIMITS.orderIdMaxLength);
    if (cleaned.length >= BLUEPRINT_LIMITS.orderIdMinLength)
        return cleaned;
    return `VXG-${Math.floor(100000 + Math.random() * 900000)}`;
}
export function sanitizeCatalogProductForFirestore(product, adminUid) {
    const cleanSlug = sanitizeSlug(product.slug || product.name);
    const cleanName = clampString(product.name.trim() || cleanSlug, BLUEPRINT_LIMITS.catalogNameMaxLength);
    const validCatSlug = BLUEPRINT_LIMITS.catalogCategorySlugs.includes(product.category_slug)
        ? product.category_slug
        : 'game';
    const cleanItems = (product.items || [])
        .filter((it) => it && typeof it.name === 'string' && it.name.trim().length > 0)
        .slice(0, BLUEPRINT_LIMITS.catalogMaxItems)
        .map((it, idx) => {
        const total = Math.max(500, Math.round(Number(it.total_price) || 500));
        const orig = Math.max(total, Math.round(Number(it.original_price) || total));
        const disc = Math.max(0, orig - total);
        const pct = orig > total ? Math.round((disc / orig) * 100) : 0;
        return {
            id: Math.max(1, Math.round(Number(it.id) || Date.now() + idx)),
            name: clampString(it.name.trim(), BLUEPRINT_LIMITS.catalogNameMaxLength, 'Paket Item'),
            code: clampString(it.code || `${cleanSlug.toUpperCase().slice(0, 6)}-${idx + 1}`, 40),
            original_price: orig,
            discount_price: disc,
            discount_percentage: pct,
            total_price: total,
            category_id: Math.max(1, Math.round(Number(it.category_id) || 501)),
            category_name: clampString(it.category_name || 'Top Up', BLUEPRINT_LIMITS.catalogCategoryNameMaxLength),
            icon_url: it.icon_url ? clampString(it.icon_url, BLUEPRINT_LIMITS.catalogCoverMaxLength) : null,
            description: clampString(it.description || '', 4000),
        };
    });
    if (cleanItems.length === 0) {
        cleanItems.push({
            id: Date.now(),
            name: 'Paket Standar',
            code: `${cleanSlug.toUpperCase().slice(0, 6)}-1`,
            original_price: 15000,
            discount_price: 0,
            discount_percentage: 0,
            total_price: 15000,
            category_id: 501,
            category_name: 'Top Up',
            icon_url: null,
            description: '',
        });
    }
    const cleanInputs = (product.input_format || [])
        .filter((f) => f && typeof f.label === 'string' && f.label.trim().length > 0)
        .slice(0, BLUEPRINT_LIMITS.catalogMaxInputs)
        .map((f, idx) => ({
        name: clampString(f.name || `field_${idx + 1}`, 60),
        type: clampString(f.type || 'text', 24),
        label: clampString(f.label.trim(), BLUEPRINT_LIMITS.catalogNameMaxLength, 'Data Akun'),
        placeholder: clampString(f.placeholder || '', 120),
        ...(Array.isArray(f.data) ? { data: f.data.slice(0, 50) } : {}),
    }));
    const pictureUrl = clampString(product.picture_url?.trim() || '/__l5e/assets-v1/a8057b2b-556c-42d0-bb1c-b2a7705af3a7/c534d0115c2b_e02a0af52-ML.webp', BLUEPRINT_LIMITS.catalogPictureMaxLength);
    if (pictureUrl.length > BLUEPRINT_LIMITS.catalogPictureMaxLength) {
        throw new Error('Ukuran gambar ikon produk melebihi batas 400KB.');
    }
    return {
        id: Math.max(1, Math.round(Number(product.id) || Math.floor(10000 + Math.random() * 80000))),
        name: cleanName,
        slug: cleanSlug,
        sub_title: product.sub_title
            ? clampString(product.sub_title.trim(), BLUEPRINT_LIMITS.catalogSubtitleMaxLength)
            : null,
        category_slug: validCatSlug,
        category_name: clampString(product.category_name?.trim() || 'Topup Game', BLUEPRINT_LIMITS.catalogCategoryNameMaxLength),
        picture_url: pictureUrl,
        cover_url: product.cover_url
            ? clampString(product.cover_url.trim(), BLUEPRINT_LIMITS.catalogCoverMaxLength)
            : null,
        rating: clampString(product.rating ?? '5.0', BLUEPRINT_LIMITS.catalogRatingMaxLength, '5.0'),
        order_count: clampString(product.order_count ?? 'Baru', BLUEPRINT_LIMITS.catalogOrderCountMaxLength, 'Baru'),
        description_public: clampString(product.description_public || `<p>Top Up ${cleanName} cepat dan resmi di VexaGame.</p>`, BLUEPRINT_LIMITS.catalogDescMaxLength),
        input_format: cleanInputs,
        children: (product.children || []).slice(0, BLUEPRINT_LIMITS.catalogMaxChildren),
        categories: (product.categories || []).slice(0, BLUEPRINT_LIMITS.catalogMaxCategories),
        items: cleanItems,
        faqs: (product.faqs || []).slice(0, BLUEPRINT_LIMITS.catalogMaxFaqs),
        footerHtml: clampString(product.footerHtml || '', BLUEPRINT_LIMITS.catalogFooterMaxLength),
        updatedBy: clampString(adminUid, BLUEPRINT_LIMITS.idMaxLength),
    };
}
export function sanitizeOrderForFirestore(order, userId) {
    const validStatus = BLUEPRINT_LIMITS.orderStatuses.includes(order.status)
        ? order.status
        : 'Menunggu Pembayaran';
    const cleanWa = clampString(order.whatsapp?.trim() || '0800000000', BLUEPRINT_LIMITS.userPhoneMaxLength, '0800000000');
    const paddedWa = cleanWa.length >= 6 ? cleanWa : cleanWa.padEnd(6, '0');
    return {
        id: sanitizeOrderId(order.id),
        userId: clampString(userId, BLUEPRINT_LIMITS.idMaxLength),
        productName: clampString(order.productName.trim() || 'Produk VexaGame', BLUEPRINT_LIMITS.orderProductNameMaxLength),
        productSlug: clampString(order.productSlug.trim() || 'produk', BLUEPRINT_LIMITS.orderTextMaxLength),
        targetAccount: clampString(order.targetAccount.trim() || paddedWa, BLUEPRINT_LIMITS.orderTextMaxLength),
        itemName: clampString(order.itemName.trim() || 'Item', BLUEPRINT_LIMITS.orderTextMaxLength),
        itemPrice: Math.max(0, Math.round(Number(order.itemPrice) || 0)),
        voucherDiscount: Math.max(0, Math.round(Number(order.voucherDiscount) || 0)),
        paymentMethod: clampString(order.paymentMethod.trim() || 'QRIS', BLUEPRINT_LIMITS.orderPaymentMaxLength),
        adminFee: Math.max(0, Math.round(Number(order.adminFee) || 0)),
        grandTotal: Math.max(0, Math.round(Number(order.grandTotal) || 0)),
        whatsapp: paddedWa,
        email: clampString(order.email?.trim() || '', BLUEPRINT_LIMITS.userEmailMaxLength),
        status: validStatus,
    };
}
/**
 * Compresses an uploaded image File into a bounded WebP/JPEG Data URL <= 350KB
 * so Lovable Cloud catalog documents remain safely under 1MB.
 */
export async function compressImageFileToDataUrl(file, maxLength = 350000) {
    const rawDataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === 'string')
                resolve(reader.result);
            else
                reject(new Error('Gagal membaca file gambar.'));
        };
        reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
        reader.readAsDataURL(file);
    });
    if (rawDataUrl.length <= maxLength) {
        return rawDataUrl;
    }
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
            const maxDim = 512;
            const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
            const w = Math.max(1, Math.round(img.width * scale));
            const h = Math.max(1, Math.round(img.height * scale));
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            if (!ctx) {
                reject(new Error('Browser tidak mendukung kompresi gambar.'));
                return;
            }
            ctx.drawImage(img, 0, 0, w, h);
            let compressed = canvas.toDataURL('image/webp', 0.8);
            if (compressed.length > maxLength) {
                compressed = canvas.toDataURL('image/jpeg', 0.65);
            }
            if (compressed.length > maxLength) {
                reject(new Error('Ukuran gambar terlalu besar setelah dikompresi (maks 350KB).'));
                return;
            }
            resolve(compressed);
        };
        img.onerror = () => reject(new Error('File gambar tidak valid.'));
        img.src = rawDataUrl;
    });
}
