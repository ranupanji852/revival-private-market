import React, { useEffect, useMemo, useState } from 'react';
import { getAllCatalogProducts, resolveProductHref, useCatalogVersion } from '../data/catalog';
import produkOrderRaw from '../data/produkOrder.json';
import { Link, useRouter } from '../lib/router';
import { VexaImage } from '../components/VexaImage';

const CATEGORY_OPTIONS = [
    { key: 'game', label: 'Topup Game', icon: '/assets/img/cat_9a24d8bc7-GameController.svg' },
    { key: 'topup-login', label: 'Topup Login', icon: '/assets/img/cat_31d2e4683-9a24d8bc7-GameController.svg' },
    { key: 'voucher', label: 'Voucher', icon: '/assets/img/cat_9b458657b-Voucher.svg' },
    { key: 'pulsa', label: 'Pulsa', icon: '/assets/img/cat_9af4a4ca1-SimCard.svg' },
    { key: 'entertainment', label: 'Entertainment', icon: '/assets/img/cat_b1c315968-entertainment.svg' },
    { key: 'paket-data', label: 'Paket Data', icon: '/assets/img/cat_80b4a6f00-paket-dat.svg' },
    { key: 'akun', label: 'Akun', icon: '/assets/img/cat_9a98c0da9-User.svg' },
    { key: 'joki', label: 'Joki', icon: '/assets/img/cat_9a803306e-icon-joki.webp' },
];

function BreadcrumbChevron() {
    return (<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.5 3.75L13.75 10L7.5 16.25" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>);
}

function SearchGlyph() {
    return (<svg className="absolute top-1/2 -translate-y-1/2 left-3" width="18" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8.65247 0.0434256C5.57279 0.390301 2.93841 2.06843 1.36341 4.67936C0.716536 5.7528 0.318098 6.84968 0.083723 8.17155C-0.038152 8.87936 -0.0240895 10.5153 0.107161 11.2419C0.669661 14.3216 2.48841 16.8059 5.20247 18.2122C6.6556 18.9622 7.97279 19.2809 9.63216 19.2762C11.6525 19.2762 13.3118 18.7747 14.9993 17.6591L15.5572 17.2887L18.8197 20.5372C21.0181 22.7309 22.1384 23.8184 22.265 23.8794C22.5181 23.9966 23.0478 23.9966 23.2728 23.8794C23.8353 23.5841 24.0931 22.9747 23.9056 22.3934C23.8259 22.1544 23.6525 21.9669 20.5447 18.8544L17.2681 15.5684L17.629 15.0341C19.3681 12.4653 19.7525 9.24968 18.6697 6.27311C18.3181 5.29811 17.6431 4.16374 16.9118 3.3153C15.6931 1.90905 13.9681 0.816863 12.2009 0.343426C11.1228 0.0528006 9.66029 -0.0737619 8.65247 0.0434256ZM10.3259 2.43405C12.1072 2.62624 13.4993 3.28718 14.7462 4.53405C16.0165 5.80436 16.6915 7.24811 16.8603 9.04811C17.0103 10.6559 16.579 12.2966 15.6275 13.7262C15.2337 14.3216 14.3056 15.2497 13.7103 15.6434C11.3103 17.2419 8.35247 17.3262 5.91029 15.8637C4.14779 14.8137 2.9056 13.0419 2.49779 10.9934C2.34779 10.2434 2.34779 9.0528 2.49779 8.3028C2.91966 6.18874 4.2181 4.38874 6.0931 3.32468C7.34466 2.61218 8.92435 2.27936 10.3259 2.43405Z" fill="#7C7C7C"/>
      </svg>);
}

export function ProdukPage() {
    const { search } = useRouter();
    const [selectedCat, setSelectedCat] = useState('game');
    const [query, setQuery] = useState('');
    useEffect(() => {
        const params = new URLSearchParams(search);
        const cat = params.get('category');
        if (cat && CATEGORY_OPTIONS.some((c) => c.key === cat)) {
            setSelectedCat(cat);
        }
        else if (cat) {
            setSelectedCat('game');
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
        const order = produkOrderRaw[selectedCat] || [];
        const rank = new Map(order.map((slug, i) => [slug, i]));
        const key = (p) => resolveProductHref(p.slug).split('/').pop();
        return allProducts.filter((p) => {
            if (selectedCat !== 'all' && p.categoryKey !== selectedCat)
                return false;
            if (q && !p.name.toLowerCase().includes(q))
                return false;
            return true;
        }).sort((a, b) => {
            const ra = rank.has(key(a)) ? rank.get(key(a)) : order.length;
            const rb = rank.has(key(b)) ? rank.get(key(b)) : order.length;
            return ra - rb;
        });
    }, [allProducts, selectedCat, query]);
    return (<div className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-hidden px-4 md:px-8 2xl:px-3 mt-6">
      {/* Breadcrumb */}
      <div className="breadcrumb mb-4 block">
        <nav aria-label="breadcrumb" className="shadow-none">
          <ol className="list-none text-sm p-0 inline-flex text-ellipsis overflow-hidden whitespace-nowrap w-full">
            <li className="flex items-center">
              <Link href="/" className="text-[#FF0047]">
                Home
              </Link>
              <span className="mx-2">
                <BreadcrumbChevron/>
              </span>
            </li>
            <li className="flex items-center">
              <Link href="/produk" className="hover:text-red-500">
                Produk
              </Link>
            </li>
          </ol>
        </nav>
      </div>

      <h2 className="text-2xl font-bold text-white mt-8">Jelajahi Produk Kami</h2>

      <section className="grid grid-cols-4 mt-4 gap-4">
        {/* Category sidebar */}
        <div className="md:col-span-1 col-span-4">
          <ul className="md:flex md:flex-col flex gap-3 overflow-x-auto no-scrollbar bg-glassy md:bg-glassy rounded-xl md:rounded-xl border-2 vexa-red-border md:border-2 p-3 md:p-0 md:py-8 md:pl-5 md:pr-9">
            {CATEGORY_OPTIONS.map((opt) => {
                    const active = selectedCat === opt.key;
                    return (<li key={opt.key}>
                        <button type="button" onClick={() => setSelectedCat(opt.key)} className={`vexa-cat-item cursor-pointer flex items-center gap-x-3 py-2 px-3 rounded-lg w-full ${active ? 'vexa-cat-active font-semibold' : ''}`}>
                          <div className="overflow-hidden relative w-7 h-10">
                            <VexaImage src={opt.icon} alt={opt.label} className="object-contain w-full h-full"/>
                          </div>
                          <span className="text-xs md:text-sm whitespace-nowrap text-foreground">
                            {opt.label}
                          </span>
                        </button>
                      </li>);
                })}
          </ul>
        </div>

        {/* Search + product grid */}
        <div className="md:col-span-3 col-span-4">
          <section className="flex bg-white rounded-md w-full relative">
            <SearchGlyph/>
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} className="pl-10 text-[#7C7C7C] px-3 py-3 rounded-md w-full font-medium text-sm" placeholder="Cari produk disini "/>
          </section>

          {filtered.length > 0 ? (<div className="py-4 gap-3 grid lg:grid-cols-5 md:grid-cols-3 grid-cols-2">
              {filtered.map((product, idx) => {
                    const targetHref = resolveProductHref(product.slug);
                    return (<Link key={`${product.categoryKey}-${product.id}-${idx}`} href={targetHref} className="bg-glassy rounded-xl px-4 pt-4 pb-7 border-2 vexa-red-border w-full duration-300 vexa-topup-card">
                      <VexaImage src={product.picture_url} alt={`${product.name} Picture`} className="w-full aspect-square object-cover rounded-xl"/>
                      <p className="mt-4 text-sm line-clamp-2 text-foreground">
                        {product.name}
                      </p>
                    </Link>);
                })}
            </div>) : (<div className="py-4">
              <div className="bg-glassy rounded-xl border-2 vexa-red-border p-10 text-center">
                <p className="text-base font-bold text-foreground">Produk Tidak Ditemukan</p>
                <p className="text-xs text-foreground/70 mt-1">
                  Coba kata kunci lain atau pilih kategori lain di sebelah kiri.
                </p>
              </div>
            </div>)}
        </div>
      </section>
    </div>);
}
