import { VexaControl } from './VexaControl';
import React, { useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, ExternalLink, Search, RotateCcw, X, CheckCircle2, PackagePlus, Loader2, } from 'lucide-react';
import { deleteCatalogProduct, getAllCatalogProducts, getCatalogRevisionSnapshot, resetCustomCatalogChanges, resolveProductHref, saveCatalogProduct, useCatalogVersion, } from '../data/catalog';
import { formatRupiah } from '../lib/format';
import { Link } from '../lib/router';
import { compressImageFileToDataUrl } from '../lib/validation';
import { VexaImage } from './VexaImage';
import { VexaButton } from './VexaOrderShared';
const CATEGORY_CHOICES = [
    { slug: 'game', name: 'Topup Game' },
    { slug: 'topup-login', name: 'Topup Login' },
    { slug: 'voucher', name: 'Voucher' },
    { slug: 'pulsa', name: 'Pulsa' },
    { slug: 'paket-data', name: 'Paket Data' },
    { slug: 'entertainment', name: 'Entertainment' },
    { slug: 'joki', name: 'Joki' },
];
const PICTURE_PRESETS = [
    {
        label: 'MLBB',
        url: '/__l5e/assets-v1/a8057b2b-556c-42d0-bb1c-b2a7705af3a7/c534d0115c2b_e02a0af52-ML.webp',
    },
    {
        label: 'Free Fire',
        url: '/__l5e/assets-v1/79e9f5e4-ca78-4a68-a346-5bad7a42428f/07555d9d2671_e05779345-FF.webp',
    },
    {
        label: 'Roblox',
        url: '/assets/img/fcb7a070dc36_c111a60c3-Roblox-Username.webp',
    },
    {
        label: 'Voucher',
        url: '/__l5e/assets-v1/5f343d62-1a20-43a2-abbc-4ab00bcf2096/d66f522a0f4d_9b458657b-Voucher.svg',
    },
];
const INPUT_PRESETS = [
    {
        key: 'uid_only',
        label: 'Player ID / User ID',
        fields: [
            {
                name: 'player_id',
                type: 'text',
                label: 'Player ID',
                placeholder: 'Masukkan Player ID akun Anda',
            },
        ],
    },
    {
        key: 'uid_server',
        label: 'User ID + Server ID (MLBB)',
        fields: [
            {
                name: 'player_id',
                type: 'number',
                label: 'User ID',
                placeholder: 'Contoh: 123456789',
            },
            {
                name: 'server_id',
                type: 'number',
                label: 'Zone / Server ID',
                placeholder: 'Contoh: 2145',
            },
        ],
    },
    {
        key: 'phone',
        label: 'Nomor HP Tujuan (Pulsa / Data)',
        fields: [
            {
                name: 'phone_number',
                type: 'number',
                label: 'Nomor HP',
                placeholder: 'Contoh: 081234567890',
            },
        ],
    },
    {
        key: 'none',
        label: 'Tanpa ID Akun (Kode Voucher / Email)',
        fields: [],
    },
];
function slugify(input) {
    return input
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');
}
function createEmptyDraft() {
    const nowId = Date.now();
    return {
        id: Math.floor(10000 + Math.random() * 80000),
        name: '',
        slug: '',
        sub_title: 'Jaminan Top Up Instan & Legal 100% Terpercaya!',
        category_slug: 'game',
        picture_url: PICTURE_PRESETS[0].url,
        cover_url: '',
        description_text: 'Cara membeli di VexaGame:\n1. Masukkan ID akun tujuan dengan benar.\n2. Pilih nominal produk yang diinginkan.\n3. Selesaikan pembayaran & pesanan diproses otomatis.',
        inputPresetKey: 'uid_only',
        customInputs: INPUT_PRESETS[0].fields,
        items: [
            {
                id: nowId + 1,
                name: 'Paket Hemat 100',
                total_price: 15000,
                original_price: 18000,
                category_name: 'Top Up',
                description: '',
            },
            {
                id: nowId + 2,
                name: 'Paket Sultan 500',
                total_price: 72000,
                original_price: 80000,
                category_name: 'Top Up',
                description: '',
            },
        ],
        faqs: [
            {
                question: 'Berapa lama pesanan diproses setelah dibayar?',
                answer: 'Pesanan dikirim otomatis dalam hitungan detik setelah pembayaran terkonfirmasi.',
            },
            {
                question: 'Apakah produk ini aman dan resmi?',
                answer: 'Ya, seluruh transaksi bersumber dari jalur resmi 100% aman dan bergaransi.',
            },
        ],
    };
}
function productToDraft(p) {
    const matchedPreset = INPUT_PRESETS.find((pr) => JSON.stringify(pr.fields) === JSON.stringify(p.input_format || []))
        ?.key || 'custom';
    return {
        id: p.id,
        name: p.name,
        slug: p.slug,
        sub_title: p.sub_title || '',
        category_slug: CATEGORY_CHOICES.some((c) => c.slug === p.category_slug)
            ? p.category_slug
            : 'game',
        picture_url: p.picture_url,
        cover_url: p.cover_url || '',
        description_text: p.description_public || '',
        inputPresetKey: matchedPreset,
        customInputs: p.input_format ? [...p.input_format] : [],
        items: (p.items || []).map((it) => ({
            id: it.id,
            name: it.name,
            total_price: it.total_price,
            original_price: it.original_price || it.total_price,
            category_name: it.category_name || 'Top Up',
            description: it.description || '',
        })),
        faqs: (p.faqs || []).map((f) => ({
            question: f.question || f.q || 'Pertanyaan',
            answer: f.answerHtml || f.a || '',
        })),
    };
}
export function AdminCatalogCrud() {
    const catalogVersion = useCatalogVersion();
    const [searchQuery, setSearchQuery] = useState('');
    const [catFilter, setCatFilter] = useState('all');
    const [modalOpen, setModalOpen] = useState(false);
    const [editingSlug, setEditingSlug] = useState(null);
    const [draft, setDraft] = useState(() => createEmptyDraft());
    const [formError, setFormError] = useState('');
    const [toast, setToast] = useState('');
    const [saving, setSaving] = useState(false);
    const products = useMemo(() => {
        void catalogVersion;
        return getAllCatalogProducts();
    }, [catalogVersion]);
    const revision = useMemo(() => {
        void catalogVersion;
        return getCatalogRevisionSnapshot();
    }, [catalogVersion]);
    const filteredProducts = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return products.filter((p) => {
            if (catFilter !== 'all' && p.category_slug !== catFilter)
                return false;
            if (!q)
                return true;
            return (p.name.toLowerCase().includes(q) ||
                p.slug.toLowerCase().includes(q) ||
                p.category_name.toLowerCase().includes(q));
        });
    }, [products, searchQuery, catFilter]);
    const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(''), 4500);
    };
    const openCreateModal = () => {
        setEditingSlug(null);
        setDraft(createEmptyDraft());
        setFormError('');
        setModalOpen(true);
    };
    const openEditModal = (p) => {
        setEditingSlug(p.slug);
        setDraft(productToDraft(p));
        setFormError('');
        setModalOpen(true);
    };
    const handleImageUpload = async (e) => {
        const file = e.target.files?.[0];
        if (!file)
            return;
        setFormError('');
        try {
            const compressedDataUrl = await compressImageFileToDataUrl(file, 350000);
            setDraft((d) => ({ ...d, picture_url: compressedDataUrl }));
        }
        catch (err) {
            setFormError(err instanceof Error ? err.message : 'Gagal memproses gambar upload.');
        }
    };
    const handleSave = async (e) => {
        e.preventDefault();
        const cleanName = draft.name.trim();
        if (!cleanName) {
            setFormError('Nama produk wajib diisi.');
            return;
        }
        const cleanSlug = slugify(draft.slug || cleanName);
        if (!cleanSlug) {
            setFormError('Slug URL produk tidak valid.');
            return;
        }
        if (!editingSlug && products.some((p) => p.slug === cleanSlug)) {
            setFormError(`Slug "${cleanSlug}" sudah dipakai produk lain. Gunakan nama atau slug unik.`);
            return;
        }
        const validItems = draft.items.filter((it) => it.name.trim() && it.total_price >= 500);
        if (validItems.length === 0) {
            setFormError('Tambahkan minimal 1 item nominal dengan nama dan harga minimal Rp 500.');
            return;
        }
        const catObj = CATEGORY_CHOICES.find((c) => c.slug === draft.category_slug) || CATEGORY_CHOICES[0];
        const catIdMap = new Map();
        let nextCatId = 501;
        for (const it of validItems) {
            const cname = it.category_name.trim() || 'Top Up';
            if (!catIdMap.has(cname))
                catIdMap.set(cname, nextCatId++);
        }
        const builtItems = validItems.map((it, idx) => {
            const price = Math.round(it.total_price);
            const orig = Math.max(price, Math.round(it.original_price || price));
            const disc = Math.max(0, orig - price);
            const pct = orig > price ? Math.round((disc / orig) * 100) : 0;
            const cname = it.category_name.trim() || 'Top Up';
            return {
                id: it.id || Date.now() + idx,
                name: it.name.trim(),
                code: `${cleanSlug.toUpperCase().slice(0, 6)}-${idx + 1}`,
                original_price: orig,
                discount_price: disc,
                discount_percentage: pct,
                total_price: price,
                category_id: catIdMap.get(cname) ?? 501,
                category_name: cname,
                icon_url: null,
                description: it.description.trim(),
            };
        });
        const formattedDesc = draft.description_text.trim().startsWith('<')
            ? draft.description_text.trim()
            : draft.description_text
                .split('\n')
                .filter((l) => l.trim())
                .map((l) => `<p>${l.trim()}</p>`)
                .join('');
        const payload = {
            id: draft.id,
            name: cleanName,
            slug: editingSlug || cleanSlug,
            sub_title: draft.sub_title.trim() || null,
            category_slug: catObj.slug,
            category_name: catObj.name,
            picture_url: draft.picture_url.trim() || PICTURE_PRESETS[0].url,
            cover_url: draft.cover_url.trim() || null,
            rating: '5.0',
            order_count: 'Baru',
            description_public: formattedDesc || `<p>Top Up ${cleanName} cepat, murah, dan legal 100% di VexaGame.</p>`,
            input_format: draft.customInputs.filter((f) => f.label.trim()),
            children: [],
            categories: Array.from(catIdMap.entries()).map(([name, id]) => ({ id, name })),
            items: builtItems,
            faqs: draft.faqs
                .filter((f) => f.question.trim() && f.answer.trim())
                .map((f) => ({ q: f.question.trim(), a: `<p>${f.answer.trim()}</p>` })),
            footerHtml: `<p>Beli <strong>${cleanName}</strong> aman &amp; otomatis 24 jam hanya di VexaGame.</p>`,
        };
        setSaving(true);
        setFormError('');
        try {
            await saveCatalogProduct(payload);
            setModalOpen(false);
            showToast(editingSlug
                ? `Produk "${payload.name}" berhasil diperbarui ke server Lovable Cloud!`
                : `Produk "${payload.name}" diterbitkan ke server! Tayang langsung di semua perangkat.`);
        }
        catch (err) {
            setFormError(err instanceof Error ? err.message : 'Gagal menyimpan produk ke server.');
        }
        finally {
            setSaving(false);
        }
    };
    const handleDelete = async (prod) => {
        try {
            await deleteCatalogProduct(prod.slug);
            showToast(`Produk "${prod.name}" dihapus dari etalase server.`);
        }
        catch (err) {
            showToast(err instanceof Error ? err.message : 'Gagal menghapus produk.');
        }
    };
    const handleReset = async () => {
        try {
            await resetCustomCatalogChanges();
            showToast('Katalog server dikembalikan ke pengaturan awal 190 produk bawaan.');
        }
        catch (err) {
            showToast(err instanceof Error ? err.message : 'Gagal mereset katalog.');
        }
    };
    return (<div className="space-y-5">
      {/* Header Toolbar */}
      <div className="p-5 bg-card border border-primary/50 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <PackagePlus className="w-6 h-6 text-brand-orange shrink-0 mt-0.5"/>
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-foreground">
              Manajemen Produk &amp; Item (CRUD Admin · Server Lovable Cloud)
            </h2>
            <p className="text-xs text-foreground/70 mt-1">
              Tambah, edit harga/nominal, ubah deskripsi, atau hapus produk. Perubahan langsung
              tersimpan di database cloud dan tampil real-time di semua pembeli.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {(revision.customCount > 0 || revision.deletedCount > 0) && (<VexaControl type="button" onClick={handleReset} className="px-3 py-2 rounded-md border border-foreground/20 text-xs text-foreground/80 hover:bg-foreground/10 inline-flex items-center gap-1.5 cursor-pointer">
              <RotateCcw className="w-3.5 h-3.5"/>
              <span>Reset Bawaan</span>
            </VexaControl>)}
          <VexaButton type="button" variant="primary" onClick={openCreateModal} className="font-bold">
            <Plus className="w-4 h-4"/>
            <span>Tambah Produk Baru</span>
          </VexaButton>
        </div>
      </div>

      {toast && (<div className="rounded-lg bg-success-rich-500/20 border border-success-rich-400 p-3.5 text-xs sm:text-sm text-success-rich-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-success-rich-400"/>
          <span>{toast}</span>
        </div>)}

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-foreground/50 absolute left-3 top-1/2 -translate-y-1/2"/>
          <input type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Cari nama produk atau slug..." className="w-full rounded-lg bg-card border border-foreground/20 pl-9 pr-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"/>
        </div>
        <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="rounded-lg bg-card border border-foreground/20 px-3 py-2 text-sm text-foreground cursor-pointer">
          <option value="all">Semua Kategori ({products.length})</option>
          {CATEGORY_CHOICES.map((c) => (<option key={c.slug} value={c.slug}>
              {c.name}
            </option>))}
        </select>
      </div>

      {/* Product Table */}
      <div className="bg-card border border-foreground/20 rounded-lg overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm tabular-nums">
          <thead className="border-b border-foreground/15 text-foreground/60 text-xs">
            <tr>
              <th className="py-3.5 px-4">Produk</th>
              <th className="py-3.5 px-4">Kategori</th>
              <th className="py-3.5 px-4">Nominal</th>
              <th className="py-3.5 px-4">Harga Mulai</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Aksi Admin</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-foreground/10">
            {filteredProducts.slice(0, 60).map((prod) => {
            const minPrice = prod.items && prod.items.length > 0
                ? Math.min(...prod.items.map((it) => it.total_price))
                : 0;
            return (<tr key={prod.slug} className="hover:bg-foreground/5 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <VexaImage src={prod.picture_url} alt={prod.name} className="w-10 h-10 rounded-md object-cover shrink-0 border border-foreground/15"/>
                      <div className="min-w-0">
                        <p className="font-bold text-foreground truncate max-w-[200px] sm:max-w-[260px]">
                          {prod.name}
                        </p>
                        <p className="text-[11px] font-mono text-foreground/55 truncate">/{prod.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-foreground/80 whitespace-nowrap">{prod.category_name}</td>
                  <td className="py-3 px-4 text-foreground/80 whitespace-nowrap">
                    {prod.items?.length || 0} item
                  </td>
                  <td className="py-3 px-4 font-semibold text-foreground whitespace-nowrap">
                    {minPrice > 0 ? formatRupiah(minPrice) : '-'}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    {prod.isCustom ? (<span className="px-2 py-0.5 rounded-full bg-success-rich-500/20 text-success-rich-300 border border-success-rich-500/40 text-[11px] font-semibold">
                        Custom Server
                      </span>) : prod.isEdited ? (<span className="px-2 py-0.5 rounded-full bg-warning-500/20 text-warning-300 border border-warning-500/40 text-[11px] font-semibold">
                        Diedit
                      </span>) : (<span className="px-2 py-0.5 rounded-full bg-foreground/10 text-foreground/70 text-[11px]">
                        Bawaan
                      </span>)}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link href={resolveProductHref(prod.slug)} title="Lihat & Tes Beli Produk" className="p-2 rounded-md bg-foreground/5 hover:bg-foreground/15 text-foreground/85 hover:text-foreground">
                        <ExternalLink className="w-4 h-4"/>
                      </Link>
                      <VexaControl type="button" onClick={() => openEditModal(prod)} title="Edit Produk" className="p-2 rounded-md bg-foreground/5 hover:bg-brand-orange/25 text-foreground/85 hover:text-brand-orange cursor-pointer">
                        <Pencil className="w-4 h-4"/>
                      </VexaControl>
                      <VexaControl type="button" onClick={() => handleDelete(prod)} title="Hapus Produk" className="p-2 rounded-md bg-foreground/5 hover:bg-danger-500/25 text-danger-400 cursor-pointer">
                        <Trash2 className="w-4 h-4"/>
                      </VexaControl>
                    </div>
                  </td>
                </tr>);
        })}
          </tbody>
        </table>
        {filteredProducts.length > 60 && (<p className="px-4 py-3 text-xs text-foreground/60 border-t border-foreground/10">
            Menampilkan 60 teratas dari {filteredProducts.length} produk. Gunakan kotak pencarian untuk
            menemukan produk spesifik.
          </p>)}
      </div>

      {/* Create / Edit Product Modal */}
      {modalOpen && (<div className="fixed inset-0 z-[130] flex items-center justify-center bg-ink/80 backdrop-blur-sm p-3 sm:p-5" onClick={() => !saving && setModalOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl border-2 border-primary bg-vexa-tone-3 p-5 sm:p-7 shadow-2xl vexa-modal-enter">
            <div className="flex items-center justify-between pb-4 border-b border-foreground/15">
              <h3 className="text-lg sm:text-xl font-extrabold text-foreground">
                {editingSlug ? `Edit Produk: ${draft.name}` : 'Tambah Produk Baru'}
              </h3>
              <VexaControl type="button" disabled={saving} onClick={() => setModalOpen(false)} className="p-1.5 rounded-lg hover:bg-foreground/10 text-foreground cursor-pointer disabled:opacity-40">
                <X className="w-5 h-5"/>
              </VexaControl>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-6">
              {formError && (<div className="p-3 rounded-lg bg-danger-500/20 border border-danger-500 text-xs text-danger-200 font-semibold">
                  {formError}
                </div>)}

              {/* 1. Info Utama */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-foreground/85 mb-1.5">
                    Nama Produk *
                  </label>
                  <input type="text" required maxLength={120} value={draft.name} onChange={(e) => {
                const val = e.target.value;
                setDraft((d) => ({
                    ...d,
                    name: val,
                    slug: editingSlug ? d.slug : slugify(val),
                }));
            }} placeholder="Contoh: Honor of Kings Promo" className="w-full rounded-md bg-ink/50 border border-foreground/20 px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary"/>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground/85 mb-1.5">
                    Slug URL {!editingSlug && '(Otomatis)'}
                  </label>
                  <input type="text" disabled={!!editingSlug} maxLength={100} value={draft.slug} onChange={(e) => setDraft((d) => ({ ...d, slug: slugify(e.target.value) }))} placeholder="honor-of-kings-promo" className="w-full rounded-md bg-ink/50 border border-foreground/20 px-3.5 py-2.5 text-sm font-mono text-foreground disabled:opacity-60 focus:outline-none focus:border-primary"/>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground/85 mb-1.5">Kategori</label>
                  <select value={draft.category_slug} onChange={(e) => setDraft((d) => ({ ...d, category_slug: e.target.value }))} className="w-full rounded-md bg-ink border border-foreground/20 px-3.5 py-2.5 text-sm text-foreground">
                    {CATEGORY_CHOICES.map((c) => (<option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground/85 mb-1.5">
                    Sub-judul / Tagline Promo
                  </label>
                  <input type="text" maxLength={200} value={draft.sub_title} onChange={(e) => setDraft((d) => ({ ...d, sub_title: e.target.value }))} placeholder="Top up kilat 24 jam termurah!" className="w-full rounded-md bg-ink/50 border border-foreground/20 px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary"/>
                </div>
              </div>

              {/* 2. Gambar Produk */}
              <div className="p-4 rounded-lg bg-ink/35 border border-foreground/15 space-y-3">
                <label className="block text-xs font-semibold text-foreground/85">
                  Ikon Produk (Paste URL, Upload Gambar terkompresi, atau Pilih Preset)
                </label>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <VexaImage src={draft.picture_url} alt="Preview" className="w-16 h-16 rounded-lg object-cover border border-primary shrink-0"/>
                  <div className="flex-1 w-full space-y-2">
                    <input type="text" value={draft.picture_url} onChange={(e) => setDraft((d) => ({ ...d, picture_url: e.target.value }))} placeholder="/assets/img/... atau https://..." className="w-full rounded-md bg-ink/60 border border-foreground/20 px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"/>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="px-2.5 py-1 rounded bg-foreground/10 hover:bg-foreground/20 text-[11px] text-foreground cursor-pointer">
                        Upload File
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden"/>
                      </label>
                      {PICTURE_PRESETS.map((pr) => (<VexaControl key={pr.label} type="button" onClick={() => setDraft((d) => ({ ...d, picture_url: pr.url }))} className="px-2.5 py-1 rounded border border-foreground/15 hover:border-primary text-[11px] text-foreground/80 cursor-pointer">
                          {pr.label}
                        </VexaControl>))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Format Kolom Input Akun Pembeli */}
              <div className="p-4 rounded-lg bg-ink/35 border border-foreground/15 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-semibold text-foreground/85">
                    Kolom Data Tujuan Pembeli
                  </label>
                  <select value={draft.inputPresetKey} onChange={(e) => {
                const preset = INPUT_PRESETS.find((p) => p.key === e.target.value);
                setDraft((d) => ({
                    ...d,
                    inputPresetKey: e.target.value,
                    customInputs: preset ? [...preset.fields] : d.customInputs,
                }));
            }} className="rounded bg-ink border border-foreground/20 px-2.5 py-1 text-xs text-foreground">
                    {INPUT_PRESETS.map((p) => (<option key={p.key} value={p.key}>
                        {p.label}
                      </option>))}
                    <option value="custom">Kustom Sendiri</option>
                  </select>
                </div>

                {draft.customInputs.length > 0 ? (<div className="space-y-2">
                    {draft.customInputs.map((f, idx) => (<div key={idx} className="grid grid-cols-12 gap-2 items-center">
                        <input type="text" value={f.label} onChange={(e) => {
                        const next = [...draft.customInputs];
                        next[idx] = {
                            ...next[idx],
                            label: e.target.value,
                            name: slugify(e.target.value).replace(/-/g, '_') || `field_${idx}`,
                        };
                        setDraft((d) => ({ ...d, inputPresetKey: 'custom', customInputs: next }));
                    }} placeholder="Label (mis: User ID)" className="col-span-5 rounded bg-ink/60 border border-foreground/15 px-2.5 py-1.5 text-xs text-foreground"/>
                        <input type="text" value={f.placeholder} onChange={(e) => {
                        const next = [...draft.customInputs];
                        next[idx] = { ...next[idx], placeholder: e.target.value };
                        setDraft((d) => ({ ...d, inputPresetKey: 'custom', customInputs: next }));
                    }} placeholder="Placeholder" className="col-span-5 rounded bg-ink/60 border border-foreground/15 px-2.5 py-1.5 text-xs text-foreground"/>
                        <VexaControl type="button" onClick={() => {
                        const next = draft.customInputs.filter((_, i) => i !== idx);
                        setDraft((d) => ({ ...d, inputPresetKey: 'custom', customInputs: next }));
                    }} className="col-span-2 py-1.5 rounded bg-danger-500/20 text-danger-300 text-xs hover:bg-danger-500/30 cursor-pointer">
                          Hapus
                        </VexaControl>
                      </div>))}
                  </div>) : (<p className="text-xs text-foreground/60">
                    Pembeli tidak perlu mengisi ID akun (cukup Email &amp; No WhatsApp saat checkout).
                  </p>)}

                <VexaControl type="button" onClick={() => setDraft((d) => ({
                ...d,
                inputPresetKey: 'custom',
                customInputs: [
                    ...d.customInputs,
                    {
                        name: `kolom_${d.customInputs.length + 1}`,
                        type: 'text',
                        label: 'Kolom Baru',
                        placeholder: 'Masukkan data',
                    },
                ],
            }))} className="text-xs text-brand-orange hover:underline cursor-pointer">
                  + Tambah Kolom Input
                </VexaControl>
              </div>

              {/* 4. Daftar Item Nominal Harga */}
              <div className="p-4 rounded-lg bg-ink/35 border border-foreground/15 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground/85">
                    Daftar Paket Item &amp; Harga (Min. Rp 500) *
                  </label>
                  <VexaControl type="button" onClick={() => setDraft((d) => ({
                ...d,
                items: [
                    ...d.items,
                    {
                        id: Date.now(),
                        name: `Paket ${d.items.length + 1}`,
                        total_price: 25000,
                        original_price: 28000,
                        category_name: d.items[0]?.category_name || 'Top Up',
                        description: '',
                    },
                ],
            }))} className="px-2.5 py-1 rounded bg-primary text-xs font-semibold text-foreground cursor-pointer">
                    + Tambah Nominal
                  </VexaControl>
                </div>

                <div className="space-y-2.5">
                  {draft.items.map((it, idx) => (<div key={it.id || idx} className="grid grid-cols-12 gap-2 items-end p-2.5 rounded-lg bg-ink/45 border border-foreground/10">
                      <div className="col-span-12 sm:col-span-4">
                        <span className="block text-[10px] text-foreground/55 mb-0.5">Nama Item</span>
                        <input type="text" maxLength={120} value={it.name} onChange={(e) => {
                    const next = [...draft.items];
                    next[idx] = { ...next[idx], name: e.target.value };
                    setDraft((d) => ({ ...d, items: next }));
                }} placeholder="86 Diamonds" className="w-full rounded bg-ink border border-foreground/15 px-2.5 py-1.5 text-xs text-foreground"/>
                      </div>
                      <div className="col-span-5 sm:col-span-3">
                        <span className="block text-[10px] text-foreground/55 mb-0.5">Harga Jual (Rp)</span>
                        <input type="number" min={500} value={it.total_price} onChange={(e) => {
                    const next = [...draft.items];
                    next[idx] = { ...next[idx], total_price: Number(e.target.value) || 0 };
                    setDraft((d) => ({ ...d, items: next }));
                }} className="w-full rounded bg-ink border border-foreground/15 px-2.5 py-1.5 text-xs text-foreground tabular-nums"/>
                      </div>
                      <div className="col-span-5 sm:col-span-3">
                        <span className="block text-[10px] text-foreground/55 mb-0.5">Harga Coret (Rp)</span>
                        <input type="number" min={0} value={it.original_price} onChange={(e) => {
                    const next = [...draft.items];
                    next[idx] = { ...next[idx], original_price: Number(e.target.value) || 0 };
                    setDraft((d) => ({ ...d, items: next }));
                }} className="w-full rounded bg-ink border border-foreground/15 px-2.5 py-1.5 text-xs text-foreground tabular-nums"/>
                      </div>
                      <div className="col-span-2 flex justify-end">
                        <VexaControl type="button" disabled={draft.items.length <= 1} onClick={() => {
                    const next = draft.items.filter((_, i) => i !== idx);
                    setDraft((d) => ({ ...d, items: next }));
                }} className="p-2 rounded bg-danger-500/20 text-danger-300 hover:bg-danger-500/35 disabled:opacity-35 cursor-pointer">
                          <Trash2 className="w-3.5 h-3.5"/>
                        </VexaControl>
                      </div>
                    </div>))}
                </div>
              </div>

              {/* 5. Deskripsi Produk */}
              <div>
                <label className="block text-xs font-semibold text-foreground/85 mb-1.5">
                  Deskripsi &amp; Panduan Pembelian Produk
                </label>
                <textarea rows={4} value={draft.description_text} onChange={(e) => setDraft((d) => ({ ...d, description_text: e.target.value }))} className="w-full rounded-md bg-ink/50 border border-foreground/20 px-3.5 py-2.5 text-xs text-foreground focus:outline-none focus:border-primary"/>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-2 border-t border-foreground/15">
                <VexaButton type="button" disabled={saving} variant="outline" onClick={() => setModalOpen(false)}>
                  Batal
                </VexaButton>
                <VexaButton type="submit" disabled={saving} variant="primary" className="font-bold">
                  {saving && <Loader2 className="w-4 h-4 animate-spin"/>}
                  <span>
                    {saving
                ? 'Menyimpan ke Server...'
                : editingSlug
                    ? 'Simpan Perubahan'
                    : 'Terbitkan Produk'}
                  </span>
                </VexaButton>
              </div>
            </form>
          </div>
        </div>)}
    </div>);
}
