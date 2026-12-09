import { VexaControl } from '../components/VexaControl';
import React, { useEffect, useMemo, useState } from 'react';
import { Search, ChevronRight, } from 'lucide-react';
import { getAccountPageMeta, getAccountsByGame, } from '../data/catalog';
import { Link, useRouter } from '../lib/router';
import { VexaImage } from '../components/VexaImage';
import { RibbonTitle } from '../components/RibbonTitle';
import { AccountFaq } from '../components/AccountFaq';
import { AccountCard } from '../components/AccountCard';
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
    const [filtersOpen, setFiltersOpen] = useState(false);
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
    return (<div className="container relative z-10 mx-auto w-full max-w-screen-2xl px-4 md:px-8 2xl:px-3 pt-8 pb-14">
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="flex items-center text-sm whitespace-nowrap overflow-hidden">
          <li className="flex items-center"><Link href="/" className="text-vexa-tone-36">Home</Link><ChevronRight className="w-5 h-5 mx-2 shrink-0" /></li>
          <li className="flex items-center"><Link href="/produk?category=akun">Beli Akun</Link><ChevronRight className="w-5 h-5 mx-2 shrink-0" /></li>
          <li>{gameInfo.label}</li>
        </ol>
      </nav>
      <h1 className="text-2xl md:text-3xl font-bold mt-3">{pageMeta.h1}</h1>
      <p className="my-3 text-xs w-full md:w-[70%]">{pageMeta.desc}</p>
      <VexaImage src={pageMeta.cover} alt="Beli Akun Cover" className="mt-5 rounded-lg w-full h-auto" />
      <div className="hidden lg:flex flex-wrap gap-4 pt-3 mb-5">
        <VexaControl type="button" onClick={() => applyPreset({ max: '200000' })} className="rounded-full py-1.5 px-4 text-sm border-2 border-primary bg-glassy">Jual Beli Akun {isML ? 'ML' : gameInfo.label} 100rban</VexaControl>
        <VexaControl type="button" onClick={() => applyPreset({ min: '700000' })} className="rounded-full py-1.5 px-4 text-sm border-2 border-primary bg-glassy">Akun {gameInfo.label} Sultan</VexaControl>
        {isML && ['mythic', 'glory', 'immortal'].map(rank => <VexaControl key={rank} type="button" onClick={() => applyPreset({ rank })} className="rounded-full py-1.5 px-4 text-sm border-2 border-primary bg-glassy capitalize">Akun ML {rank}</VexaControl>)}
      </div>
      <section id="account-section" className="py-4">
        <RibbonTitle title="Temukan Akun Lainnya" iconNode={<Search className="w-7 h-10 lg:w-16 lg:h-20 text-brand-pink" />} />
        <div className="grid lg:grid-cols-4 gap-6 mt-6 items-start">
          <VexaControl type="button" aria-expanded={filtersOpen} aria-controls="account-filters" onClick={() => setFiltersOpen(v => !v)} className="lg:hidden w-full py-2 px-4 rounded-md vexa-btn-gradient text-sm">{filtersOpen ? 'Sembunyikan Filter' : 'Tampilkan Filter'}</VexaControl>
          <aside id="account-filters" className={`${filtersOpen ? 'block' : 'hidden'} lg:block px-5 pt-3 pb-5 rounded-lg bg-glassy border-2 border-primary`} style={{ borderColor: 'var(--primary)' }}>
            <p className="text-xl font-semibold mb-4">Filter</p>
            <div className="flex flex-col gap-4">
              {isML && <label className="flex flex-col gap-4">Rank Tertinggi<select value={rankFilter} onChange={e => setRankFilter(e.target.value)} className="bg-ink/40 px-6 py-3 rounded-lg w-full"><option value="">Pilih rank tertinggi</option>{['Master','Grand Master','Epic','Legend','Mythic','Honor','Glory','Immortal'].map(rank => <option key={rank} value={rank.toLowerCase()}>{rank}</option>)}</select></label>}
              <label className="flex flex-col gap-4">Harga Minimal<input type="number" min={0} value={minPrice} onChange={e => setMinPrice(e.target.value)} placeholder="Rp" className="bg-ink/40 px-6 py-3 rounded-lg w-full" /></label>
              <label className="flex flex-col gap-4">Harga Maksimal<input type="number" min={0} value={maxPrice} onChange={e => setMaxPrice(e.target.value)} placeholder="Rp" className="bg-ink/40 px-6 py-3 rounded-lg w-full" /></label>
            </div>
            <fieldset className="mt-4"><legend>Urutkan Harga</legend>
              <label className="flex gap-2 mt-3 text-sm"><input type="radio" name="sortPrice" checked={sortBy === 'cheapest'} onChange={() => setSortBy('cheapest')} />Termurah Ke Termahal</label>
              <label className="flex gap-2 mt-1 text-sm"><input type="radio" name="sortPrice" checked={sortBy === 'expensive'} onChange={() => setSortBy('expensive')} />Termahal Ke Termurah</label>
            </fieldset>
            <VexaControl type="button" onClick={() => { setVisibleLimit(24); setFiltersOpen(false); }} className="mt-4 w-full px-4 py-2 rounded-md vexa-btn-gradient text-sm">Filter</VexaControl>
            <VexaControl type="button" onClick={resetFilters} className="mt-4 w-full px-4 py-1.5 rounded-md bg-glassy border-2 border-primary text-sm">Reset Filter</VexaControl>
          </aside>
          <div className="lg:col-span-3 min-w-0">
            <form onSubmit={e => { e.preventDefault(); setVisibleLimit(24); }} className="flex gap-4 items-center">
              <div className="flex items-center rounded-md bg-foreground text-ink flex-1 min-w-0 overflow-hidden">
                <Search className="w-4 h-4 mx-3 shrink-0 opacity-60" />
                <input aria-label="Cari akun" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Cari Judul Akun, Skin, Effect Recall dll" className="w-full min-w-0 py-3 pr-4 text-sm focus:outline-none" />
              </div>
              <VexaControl type="submit" className="py-3 px-6 rounded-md vexa-btn-gradient text-sm shrink-0">Cari</VexaControl>
            </form>
            {displayedAccounts.length ? <>
              <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
                {displayedAccounts.map(account => <AccountCard key={account.code} account={account} game={game} />)}
              </div>
              {filteredAccounts.length > visibleLimit && <div className="mt-7 flex justify-center"><VexaControl type="button" onClick={() => setVisibleLimit(v => v + 24)} className="px-6 py-2.5 rounded-md bg-glassy border border-primary text-sm">Tampilkan Lebih Banyak ({displayedAccounts.length} / {filteredAccounts.length})</VexaControl></div>}
            </> : <div className="py-10 text-center"><p className="font-bold">Tidak Ada Akun yang Cocok</p><VexaControl type="button" onClick={resetFilters} className="mt-4 px-5 py-2 rounded-md vexa-btn-gradient text-sm">Reset Semua Filter</VexaControl></div>}
          </div>
        </div>
      </section>
      <AccountFaq items={pageMeta.faqs} />
    </div>);
}
