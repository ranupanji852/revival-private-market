import { VexaControl } from '../components/VexaControl';
import React, { useEffect, useMemo, useState } from 'react';
import { ChevronRight, Search, Box } from 'lucide-react';
import { getAllCatalogProducts, resolveProductHref, useCatalogVersion } from '../data/catalog';
import { Link, useRouter } from '../lib/router';
import { VexaImage } from '../components/VexaImage';
import { RibbonTitle } from '../components/RibbonTitle';
const CATEGORY_OPTIONS = [
    { key: 'all', label: 'Semua Produk' },
    { key: 'game', label: 'Topup Game' },
    { key: 'topup-login', label: 'Topup Login' },
    { key: 'voucher', label: 'Voucher' },
    { key: 'pulsa', label: 'Pulsa' },
    { key: 'paket-data', label: 'Paket Data' },
    { key: 'entertainment', label: 'Entertainment' },
    { key: 'akun', label: 'Akun' },
    { key: 'joki', label: 'Joki' },
];
export function ProdukPage() {
    const { search } = useRouter();
    const [selectedCat, setSelectedCat] = useState('all');
    const [query, setQuery] = useState('');
    useEffect(() => {
        const params = new URLSearchParams(search);
        const cat = params.get('category');
        if (cat && CATEGORY_OPTIONS.some((c) => c.key === cat)) {
            setSelectedCat(cat);
        }
        else {
            setSelectedCat('all');
        }
    }, [search]);
    const catalogVersion = useCatalogVersion();
    const allProducts = useMemo(() => {
        void catalogVersion;
        return getAllCatalogProducts().map((p) => ({
            id: p.id,
            name: p.name,
            slug: p.slug,
            picture_url: p.picture_url,
            categoryKey: p.category_slug,
            categoryLabel: p.category_name,
        }));
    }, [catalogVersion]);
    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return allProducts.filter((p) => {
            if (selectedCat !== 'all' && p.categoryKey !== selectedCat)
                return false;
            if (q && !p.name.toLowerCase().includes(q))
                return false;
            return true;
        });
    }, [allProducts, selectedCat, query]);
    return (<div className="container relative z-10 mx-auto w-full max-w-screen-2xl px-4 md:px-8 2xl:px-3 pt-6 pb-14">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="flex items-center text-xs sm:text-sm">
          <li className="flex items-center">
            <Link href="/" className="text-vexa-tone-36 font-semibold hover:underline">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 mx-1.5 text-foreground/60"/>
          </li>
          <li className="text-foreground font-semibold">Produk</li>
        </ol>
      </nav>

      <RibbonTitle title="Jelajahi Produk Kami" iconNode={<Box className="w-6 h-6 lg:w-8 lg:h-8 text-foreground"/>}/>

      {/* Search & Category Filters */}
      <div className="mt-5 rounded-lg border-2 border-primary vexa-panel p-4 sm:p-5 space-y-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-foreground/50 absolute left-3.5 top-1/2 -translate-y-1/2"/>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari game, voucher, pulsa, atau layanan..." className="w-full rounded-lg bg-ink/45 border border-foreground/20 pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-foreground/45 focus:outline-none focus:border-primary"/>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORY_OPTIONS.map((opt) => {
            const active = selectedCat === opt.key;
            return (<VexaControl key={opt.key} type="button" onClick={() => setSelectedCat(opt.key)} className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border-2 border-primary cursor-pointer transition-all ${active ? 'vexa-btn-gradient text-foreground' : 'bg-glassy text-foreground/85 hover:brightness-110'}`}>
                {opt.label}
              </VexaControl>);
        })}
        </div>
      </div>

      {/* Product Grid */}
      <p className="mt-5 text-xs text-foreground/70 tabular-nums">
        Menampilkan {filtered.length} produk tersedia
      </p>

      {filtered.length > 0 ? (<div className="mt-3 gap-3 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6">
          {filtered.map((product, idx) => {
                const targetHref = resolveProductHref(product.slug);
                return (<Link key={`${product.categoryKey}-${product.id}-${idx}`} href={targetHref} className="bg-glassy rounded-lg px-4 pt-4 pb-7 border-2 border-primary w-full vexa-topup-card">
                <div className="aspect-square w-full overflow-hidden rounded-lg bg-ink/30">
                  <VexaImage src={product.picture_url} alt={`${product.name} Picture`} className="w-full h-full object-cover"/>
                </div>
                <p className="mt-4 text-sm text-foreground line-clamp-2">
                  {product.name}
                </p>
              </Link>);
            })}
        </div>) : (<div className="mt-6 rounded-lg border-2 border-primary vexa-panel p-10 text-center">
          <p className="text-base font-bold">Produk Tidak Ditemukan</p>
          <p className="text-xs text-foreground/70 mt-1">
            Coba kata kunci lain atau pilih kategori &ldquo;Semua Produk&rdquo;.
          </p>
        </div>)}
    </div>);
}
