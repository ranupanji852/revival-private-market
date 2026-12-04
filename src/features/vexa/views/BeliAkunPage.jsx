import { VexaControl } from '../components/VexaControl';
import React, { useEffect, useMemo, useState } from 'react';
import { Search, ChevronRight, SlidersHorizontal, RotateCcw, } from 'lucide-react';
import { getAccountPageMeta, getAccountsByGame, } from '../data/catalog';
import { Link, useRouter } from '../lib/router';
import { stripHtml } from '../lib/format';
import { VexaImage } from '../components/VexaImage';
import { RibbonTitle } from '../components/RibbonTitle';
import { FaqAccordion } from '../components/FaqAccordion';
const GAME_LABELS = [
    { key: 'mobile-legends', label: 'Mobile Legends', placeholder: 'Contoh: Sanrio, Collector, KOF, MLVX...' },
    { key: 'free-fire', label: 'Free Fire', placeholder: 'Contoh: SG2, Evo, Bundle, FFVX...' },
    { key: 'e-football', label: 'eFootball', placeholder: 'Contoh: Epic, Big Time, Henry, EFB...' },
    { key: 'roblox', label: 'Roblox', placeholder: 'Contoh: Blox Fruit, Brainrot, RBL...' },
    { key: 'point-blank', label: 'Point Blank', placeholder: 'Contoh: Bintang, Major, Title, PBVX...' },
    { key: 'pubg-mobile', label: 'PUBG Mobile', placeholder: 'Contoh: Mythic, Glacier, Level, PUBG...' },
];
export function BeliAkunPage({ game = 'mobile-legends' }) {
    const { search } = useRouter();
    const gameInfo = GAME_LABELS.find((g) => g.key === game) || GAME_LABELS[0];
    const pageMeta = useMemo(() => getAccountPageMeta(game), [game]);
    const allGameAccounts = useMemo(() => getAccountsByGame(game), [game]);
    const [query, setQuery] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [rankFilter, setRankFilter] = useState('');
    const [sortBy, setSortBy] = useState('newest');
    const [visibleLimit, setVisibleLimit] = useState(24);
    useEffect(() => {
        const params = new URLSearchParams(search);
        setQuery(params.get('search') || '');
        setMinPrice(params.get('min_price') || '');
        setMaxPrice(params.get('max_price') || '');
        setRankFilter(params.get('max_rank') || '');
        setSortBy('newest');
        setVisibleLimit(24);
    }, [game, search]);
    const applyPreset = (opts) => {
        setMinPrice(opts.min || '');
        setMaxPrice(opts.max || '');
        setRankFilter(opts.rank || '');
        setVisibleLimit(24);
    };
    const resetFilters = () => {
        setQuery('');
        setMinPrice('');
        setMaxPrice('');
        setRankFilter('');
        setSortBy('newest');
        setVisibleLimit(24);
    };
    const filteredAccounts = useMemo(() => {
        const q = query.trim().toLowerCase();
        const min = minPrice ? Number(minPrice) : 0;
        const max = maxPrice ? Number(maxPrice) : Infinity;
        const list = allGameAccounts.filter((acc) => {
            const price = acc.total_price_raw || 0;
            if (price < min || price > max)
                return false;
            if (rankFilter) {
                const rankStr = `${acc.meta_data?.max_rank || ''} ${acc.title}`.toLowerCase();
                if (!rankStr.includes(rankFilter.toLowerCase()))
                    return false;
            }
            if (q) {
                const haystack = `${acc.title} ${acc.code} ${acc.description} ${acc.meta_data?.collector || ''} ${acc.meta_data?.max_rank || ''}`.toLowerCase();
                if (!haystack.includes(q))
                    return false;
            }
            return true;
        });
        if (sortBy === 'cheapest') {
            return [...list].sort((a, b) => (a.total_price_raw || 0) - (b.total_price_raw || 0));
        }
        if (sortBy === 'expensive') {
            return [...list].sort((a, b) => (b.total_price_raw || 0) - (a.total_price_raw || 0));
        }
        return list;
    }, [allGameAccounts, query, minPrice, maxPrice, rankFilter, sortBy]);
    const displayedAccounts = filteredAccounts.slice(0, visibleLimit);
    const isML = game === 'mobile-legends';
    return (<div className="container relative z-10 mx-auto w-full max-w-screen-2xl px-4 md:px-8 2xl:px-6 pt-6 pb-14">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="flex items-center text-xs sm:text-sm overflow-x-auto whitespace-nowrap">
          <li className="flex items-center">
            <Link href="/" className="text-vexa-tone-36 font-semibold hover:underline">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 mx-1.5 text-foreground/60 shrink-0"/>
          </li>
          <li className="flex items-center">
            <Link href="/produk?category=akun" className="text-foreground/80 hover:text-foreground">
              Beli Akun
            </Link>
            <ChevronRight className="w-4 h-4 mx-1.5 text-foreground/60 shrink-0"/>
          </li>
          <li className="text-foreground font-semibold">{gameInfo.label}</li>
        </ol>
      </nav>

      {/* Switcher Game Akun (6 Game Lengkap) */}
      <div className="flex flex-wrap gap-2 mb-5">
        {GAME_LABELS.map((item) => {
            const active = item.key === game;
            const totalCount = getAccountsByGame(item.key).length;
            return (<Link key={item.key} href={`/beli-akun/${item.key}`} className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border-2 border-primary transition-all tabular-nums ${active ? 'vexa-btn-gradient text-foreground' : 'bg-glassy text-foreground/85 hover:brightness-110'}`}>
              Akun {item.label} ({totalCount})
            </Link>);
        })}
      </div>

      {/* Authentic Page Title, Intro Description & Official Cover */}
      <h1 className="text-2xl md:text-3xl font-extrabold text-foreground">{pageMeta.h1}</h1>
      <p className="mt-2 text-xs sm:text-sm text-foreground/80 max-w-3xl leading-relaxed">
        {pageMeta.desc}
      </p>

      <div className="mt-5 rounded-lg overflow-hidden border border-primary/60">
        <VexaImage src={pageMeta.cover} alt={pageMeta.h1} className="w-full h-auto max-h-[340px] object-cover"/>
      </div>

      {/* Quick Filter Preset Chips */}
      <div className="flex flex-wrap gap-2.5 mt-6">
        <VexaControl type="button" onClick={() => applyPreset({})} className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border-2 border-primary cursor-pointer transition-all ${!minPrice && !maxPrice && !rankFilter
            ? 'vexa-btn-gradient text-foreground'
            : 'bg-glassy text-foreground/90 hover:brightness-110'}`}>
          Semua Akun
        </VexaControl>
        <VexaControl type="button" onClick={() => applyPreset({ max: '200000' })} className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border-2 border-primary cursor-pointer transition-all ${maxPrice === '200000'
            ? 'vexa-btn-gradient text-foreground'
            : 'bg-glassy text-foreground/90 hover:brightness-110'}`}>
          Harga &le; Rp 200rb
        </VexaControl>
        <VexaControl type="button" onClick={() => applyPreset({ min: '700000' })} className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border-2 border-primary cursor-pointer transition-all ${minPrice === '700000'
            ? 'vexa-btn-gradient text-foreground'
            : 'bg-glassy text-foreground/90 hover:brightness-110'}`}>
          Akun Sultan (&ge; Rp 700rb)
        </VexaControl>
        {isML && (<>
            <VexaControl type="button" onClick={() => applyPreset({ rank: 'mythic' })} className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border-2 border-primary cursor-pointer transition-all ${rankFilter.toLowerCase() === 'mythic'
                ? 'vexa-btn-gradient text-foreground'
                : 'bg-glassy text-foreground/90 hover:brightness-110'}`}>
              Akun ML Mythic
            </VexaControl>
            <VexaControl type="button" onClick={() => applyPreset({ rank: 'glory' })} className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border-2 border-primary cursor-pointer transition-all ${rankFilter.toLowerCase() === 'glory'
                ? 'vexa-btn-gradient text-foreground'
                : 'bg-glassy text-foreground/90 hover:brightness-110'}`}>
              Akun ML Glory
            </VexaControl>
            <VexaControl type="button" onClick={() => applyPreset({ rank: 'immortal' })} className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border-2 border-primary cursor-pointer transition-all ${rankFilter.toLowerCase() === 'immortal'
                ? 'vexa-btn-gradient text-foreground'
                : 'bg-glassy text-foreground/90 hover:brightness-110'}`}>
              Akun ML Immortal
            </VexaControl>
          </>)}
      </div>

      {/* Section Header + Search & Price Filter Bar */}
      <section id="account-section" className="mt-8">
        <RibbonTitle title={`Katalog Akun ${gameInfo.label} (${filteredAccounts.length})`} iconNode={<Search className="w-6 h-6 lg:w-8 lg:h-8 text-foreground"/>}/>

        <div className="mt-5 rounded-lg border-2 border-primary vexa-panel p-4 sm:p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
            <div className="lg:col-span-4">
              <label className="block text-xs font-medium text-foreground/75 mb-1">
                Cari Skin / Spesifikasi / Kode Akun
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-foreground/50 absolute left-3 top-1/2 -translate-y-1/2"/>
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={gameInfo.placeholder} className="w-full rounded-lg bg-ink/45 border border-foreground/20 pl-9 pr-3 py-2 text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary"/>
              </div>
            </div>

            <div className="lg:col-span-2">
              <label className="block text-xs font-medium text-foreground/75 mb-1">
                Harga Min (Rp)
              </label>
              <input type="number" min={0} step={10000} value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="0" className="w-full rounded-lg bg-ink/45 border border-foreground/20 px-3 py-2 text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary tabular-nums"/>
            </div>

            <div className="lg:col-span-2">
              <label className="block text-xs font-medium text-foreground/75 mb-1">
                Harga Max (Rp)
              </label>
              <input type="number" min={0} step={10000} value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Tanpa batas" className="w-full rounded-lg bg-ink/45 border border-foreground/20 px-3 py-2 text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary tabular-nums"/>
            </div>

            <div className="lg:col-span-3">
              <label className="block text-xs font-medium text-foreground/75 mb-1">
                <span className="inline-flex items-center gap-1">
                  <SlidersHorizontal className="w-3.5 h-3.5"/>
                  Urutkan Harga
                </span>
              </label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="w-full rounded-lg bg-vexa-tone-40 border border-foreground/20 px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary">
                <option value="newest">Terbaru / Default</option>
                <option value="cheapest">Harga Termurah</option>
                <option value="expensive">Harga Termahal</option>
              </select>
            </div>

            <div className="lg:col-span-1">
              <VexaControl type="button" onClick={resetFilters} title="Reset filter" className="w-full py-2 px-3 rounded-lg border border-foreground/20 hover:bg-foreground/10 text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer">
                <RotateCcw className="w-3.5 h-3.5"/>
                <span className="lg:hidden">Reset</span>
              </VexaControl>
            </div>
          </div>
        </div>

        {/* Account Cards Grid */}
        {displayedAccounts.length > 0 ? (<>
            <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
              {displayedAccounts.map((acc) => {
                const descExcerpt = stripHtml(acc.description);
                return (<Link key={acc.code} href={`/beli-akun/${game}/${acc.slug}`} className="rounded-lg bg-glassy hover-glassy border-2 border-primary p-3 sm:p-4 flex flex-col justify-between group">
                    <div>
                      <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-ink/40">
                        <VexaImage src={acc.picture_url} alt={acc.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-ink/80 border border-primary/75 text-[10px] font-mono font-bold text-foreground">
                          {acc.code}
                        </span>
                      </div>

                      <h2 className="mt-3 text-xs sm:text-sm font-bold text-foreground line-clamp-2 leading-snug">
                        {acc.title}
                      </h2>

                      {isML ? (<div className="mt-2 grid grid-cols-2 gap-1 text-[11px] text-foreground/75 tabular-nums">
                          <span>Hero: {acc.meta_data?.hero_count || '-'}</span>
                          <span>Skin: {acc.meta_data?.skin_count || '-'}</span>
                          <span className="col-span-2 truncate text-warning-300/90">
                            Rank: {acc.meta_data?.max_rank || 'Mythic'}
                          </span>
                        </div>) : (<p className="mt-2 text-[11px] text-foreground/70 line-clamp-2 leading-relaxed">
                          {descExcerpt || 'Akun siap pakai & bergaransi anti-hackback VexaGame'}
                        </p>)}
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-foreground/15">
                      <div className="flex items-end justify-between gap-2 tabular-nums">
                        <div>
                          <p className="text-[10px] sm:text-[11px] text-foreground/50 line-through">
                            {acc.original_price}
                          </p>
                          <p className="text-sm sm:text-base font-extrabold text-brand-orange">
                            {acc.total_price}
                          </p>
                        </div>
                        <span className="px-2.5 py-1 rounded-md vexa-btn-gradient text-[11px] font-bold text-foreground shrink-0">
                          Beli Akun
                        </span>
                      </div>
                    </div>
                  </Link>);
            })}
            </div>

            {filteredAccounts.length > visibleLimit && (<div className="mt-7 flex justify-center">
                <VexaControl type="button" onClick={() => setVisibleLimit((v) => v + 24)} className="px-6 py-2.5 rounded-lg bg-glassy hover-glassy border border-primary text-xs sm:text-sm font-bold text-foreground cursor-pointer tabular-nums">
                  Tampilkan Lebih Banyak ({displayedAccounts.length} / {filteredAccounts.length})
                </VexaControl>
              </div>)}
          </>) : (<div className="mt-8 rounded-lg border-2 border-primary vexa-panel p-10 text-center">
            <p className="text-lg font-bold text-foreground">Tidak Ada Akun yang Cocok</p>
            <p className="text-xs sm:text-sm text-foreground/70 mt-1 mb-4">
              Coba ubah kata kunci pencarian atau rentang harga Anda.
            </p>
            <VexaControl type="button" onClick={resetFilters} className="px-5 py-2 rounded-lg vexa-btn-gradient text-xs sm:text-sm font-bold cursor-pointer">
              Reset Semua Filter
            </VexaControl>
          </div>)}
      </section>

      {/* Authentic Per-Game FAQ Section */}
      {pageMeta.faqs && pageMeta.faqs.length > 0 && (<section className="mt-14">
          <div className="grid md:grid-cols-2 grid-cols-1 gap-8 items-start">
            <div>
              <h2 className="font-bold text-2xl sm:text-4xl leading-[125%]">
                Pertanyaan Seputar <br />
                <span className="text-brand-orange">Beli Akun {gameInfo.label}</span>
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-foreground/75 max-w-md">
                Panduan keamanan transaksi, sistem garansi anti-hackback, hingga tata cara pemesanan
                akun di VexaGame.
              </p>
            </div>
            <FaqAccordion items={pageMeta.faqs.slice(0, 10)}/>
          </div>
        </section>)}

    </div>);
}
