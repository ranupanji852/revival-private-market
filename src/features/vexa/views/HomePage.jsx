import { VexaControl } from '../components/VexaControl';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { HOME_DATA } from '../data/homeData';
import { BLOG_DATA } from '../data/blogData';
import { Link, useRouter } from '../lib/router';
import { getAccountsByGame, getAllCatalogProducts, getMergedCatalogMap, resolveProductHref, useCatalogVersion, } from '../data/catalog';
import { formatDateId, formatRupiah, stripHtml } from '../lib/format';
import { VexaImage } from '../components/VexaImage';
import { resolveVexaImage } from '../lib/images';
import { RibbonTitle } from '../components/RibbonTitle';
import { FaqAccordion } from '../components/FaqAccordion';
const MEDIA_OUTLETS = [
    {
        name: 'detik.com',
        href: 'https://inet.detik.com/games-news/d-8397143/jelang-lebaran-vexagame-beri-diskon-diamond-ff-hingga-19',
        logo: '/assets/img/bbee8a9e1861_detik-42m-fme3c03bo.png',
    },
    {
        name: 'tribunnews.com',
        href: 'https://www.tribunnews.com/new-economy/7802023/vexagame-aman-atau-tidak-ini-bukti-nyata-kenapa-ribuan-gamer-indonesia-percaya-top-up-ff-di-sini',
        logo: '/assets/img/e200052a7ea4_tribunnews-3jv1fvkn4781x.png',
    },
    {
        name: 'liputan6.com',
        href: 'https://www.liputan6.com/tekno/read/6295481/top-up-ff-termurah-2026-hemat-hingga-rp10700-per-paket-di-vexagame-7-skin-terbaik-buat-thr-ramadhan',
        logo: '/assets/img/592cabc820f1_liputan6-2k_gz8hr4hvet.png',
    },
    {
        name: 'esportsku.com',
        href: 'https://esportsku.com/top-up-ff-termurah-2026-platform-1-paling-aman-terpercaya-di-indonesia-vexagame/',
        logo: '/assets/img/a07988289b25_esportsku-0-j7je5hjb5z2.png',
    },
    {
        name: 'sindonews.com',
        href: 'https://tekno.sindonews.com/read/1685529/207/5-kesalahan-top-up-ff-yang-sering-terjadi-dan-cara-menghindarinya-sebelum-terlambat-1773147838',
        logo: '/assets/img/efb9a6c10532_sindonews-3cg9wnwkbkedy.png',
    },
    {
        name: 'tempo.co',
        href: 'https://www.tempo.co/info-tempo/waspada-penipuan-top-up-free-fire-jelang-thr-kenali-5-ciri-platform-bermasalah-2120782',
        logo: '/__l5e/assets-v1/3e3e9a97-0733-4420-af8b-029eee7334ee/47d00431ebe2_tempo-04jnsao143aix.png',
    },
];
const WHY_ITEMS = [
    {
        title: 'Proses Kilat',
        desc: 'Pesanan diproses otomatis hitungan detik selama 24 jam',
        img: '/assets/img/3dc3cdce71e1_frame-process.png',
    },
    {
        title: 'Harga Terjangkau',
        desc: 'Harga yang kami tawarkan adalah terbaik dan bersaing',
        img: '/assets/img/55a66686e5e7_frame-price.png',
    },
    {
        title: 'Aman dan Legal',
        desc: 'Semua produk terjamin legal dan tidak ada resiko',
        img: '/assets/img/bbe147e09727_frame-safe.png',
    },
    {
        title: 'Ratusan Produk Ready',
        desc: 'Tersedia berbagai ratusan tipe produk digital yang dapat dibeli',
        img: '/assets/img/fce536934197_product-ready.webp',
    },
];
const JOKI_ITEMS = [
    {
        id: 86,
        name: 'Joki Rank Mobile Legends (MLBB)',
        slug: 'joki-rank-mobile-legends-mlbb',
        picture_url: '/assets/img/e2c2e04cd4a4_03e2811ec-8a4dd1ece-JOKI-RANKED.webp',
    },
    {
        id: 139,
        name: 'Joki Gendong Mobile Legends (MLBB)',
        slug: 'joki-gendong-mobile-legends-mlbb',
        picture_url: '/assets/img/99d824227849_04204c3cd-8a3f0d053-JOKI-GENDONG.webp',
    },
    {
        id: 149,
        name: 'Joki Classic Mobile Legends (MLBB)',
        slug: 'joki-classic-mobile-legends-mlbb',
        picture_url: '/assets/img/07a778c673c7_04c16a56f-8a2e8f798-JOKI-CLASSIC.webp',
    },
    {
        id: 291,
        name: 'Joki Rank Paket Mobile Legends (MLBB)',
        slug: 'joki-rank-paket-mobile-legends-mlbb',
        picture_url: '/assets/img/6df7537b71b3_061e429c5-8a1314c93-PAKET-JOKI-RANK.webp',
    },
];
const STICKY_TABS = [
    {
        id: 'akun',
        label: 'Akun',
        icon: '/__l5e/assets-v1/256841bd-9c6b-4b76-b1bc-9924ebb30b3d/a2eb9a3e7782_9a98c0da9-User.svg',
    },
    {
        id: 'game',
        label: 'Topup Game',
        icon: '/__l5e/assets-v1/aab105a3-2f39-4ad6-a652-cfd457e76ed0/8fad69399890_9a24d8bc7-GameController.svg',
    },
    {
        id: 'topup-login',
        label: 'Topup Login',
        icon: '/__l5e/assets-v1/cfe2f21f-d6da-4e99-9dcf-85328b206be3/ba5c6d2c1dd6_31d2e4683-9a24d8bc7-GameController.svg',
    },
    {
        id: 'voucher',
        label: 'Voucher',
        icon: '/__l5e/assets-v1/5f343d62-1a20-43a2-abbc-4ab00bcf2096/d66f522a0f4d_9b458657b-Voucher.svg',
    },
    {
        id: 'pulsa',
        label: 'Pulsa',
        icon: '/__l5e/assets-v1/13ed23d4-a7e7-4570-a864-dc46c46a3a6f/b10c0f0e2187_9af4a4ca1-SimCard.svg',
    },
    {
        id: 'paket-data',
        label: 'Paket Data',
        icon: '/__l5e/assets-v1/8c0141bf-4ea3-4090-980b-824bf83ff274/be293e7fe42b_80b4a6f00-paket-dat.svg',
    },
    {
        id: 'entertainment',
        label: 'Entertainment',
        icon: '/__l5e/assets-v1/3d51428d-f6f2-4ea5-b602-0e2c91494e96/a19752fa64d3_b1c315968-entertainment.svg',
    },
    {
        id: 'joki',
        label: 'Joki',
        icon: '/__l5e/assets-v1/9e4fdc22-f6dd-47a0-9dc8-c4dca871893d/660a13047d55_9a803306e-icon-joki.webp',
    },
];
function ProductGridSection({ id, title, iconSrc, items, }) {
    const [expanded, setExpanded] = useState(false);
    const visibleItems = expanded ? items : items.slice(0, 12);
    return (<section id={id} className="scroll-mt-[144px]">
      <div className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-hidden px-4 md:px-8 2xl:px-3 mt-9 pb-3">
        <RibbonTitle title={title} iconSrc={iconSrc}/>

        <div className="mt-12 gap-3 grid lg:grid-cols-6 md:grid-cols-4 grid-cols-2">
          {visibleItems.map((product) => {
            const targetHref = resolveProductHref(product.slug);
            return (<Link key={`${id}-${product.id}`} href={targetHref} className="bg-glassy rounded-lg px-4 pt-4 pb-7 border-2 border-primary w-full vexa-topup-card">
                <VexaImage src={product.picture_url} alt={`${product.name} Picture`} className="w-full rounded-lg aspect-square object-cover"/>
                <p className="mt-4 text-sm line-clamp-2 text-foreground">{product.name}</p>
              </Link>);
        })}
        </div>

        {items.length > 12 && (<div className="flex justify-center mt-6">
            <VexaControl type="button" onClick={() => setExpanded((prev) => !prev)} className="px-4 py-2 cursor-pointer inline-flex shrink-0 text-sm gap-x-2 items-center hover:brightness-90 active:brightness-75 rounded-md text-foreground font-semibold" style={{
                boxShadow: 'var(--vexa-effect-18)',
                backgroundImage: 'var(--vexa-effect-19)',
            }}>
              {expanded ? 'Tampilkan Lebih Sedikit' : 'Tampilkan Semua'}
            </VexaControl>
          </div>)}
      </div>
    </section>);
}
export function HomePage() {
    const { navigate } = useRouter();
    const catalogVersion = useCatalogVersion();
    const [slideIdx, setSlideIdx] = useState(0);
    const [activeTab, setActiveTab] = useState('akun');
    // Swipe / Pointer Drag state for Hero Slider (matching mobile touch & desktop drag)
    const [dragOffset, setDragOffset] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const dragStartXRef = useRef(null);
    const didSwipeRef = useRef(false);
    // Live Flash Sale countdown
    const [secondsLeft, setSecondsLeft] = useState(3600);
    useEffect(() => { const now=new Date();const end=new Date(now);end.setHours(23,59,59,999);setSecondsLeft(Math.max(3600,Math.floor((end-now)/1000))); }, []);
    useEffect(() => {
        const timer = setInterval(() => {
            setSecondsLeft((s) => (s > 1 ? s - 1 : 21600));
        }, 1000);
        return () => clearInterval(timer);
    }, []);
    // Auto carousel banner (pauses while finger/pointer is dragging)
    useEffect(() => {
        if (isDragging)
            return;
        const id = setInterval(() => {
            setSlideIdx((prev) => (prev + 1) % HOME_DATA.sliders.length);
        }, 4500);
        return () => clearInterval(id);
    }, [isDragging]);
    const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
    const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
    const secs = String(secondsLeft % 60).padStart(2, '0');
    const handleSliderClick = (link) => {
        if (didSwipeRef.current) {
            didSwipeRef.current = false;
            return;
        }
        if (!link)
            return;
        if (link.includes('beli-akun/free-fire'))
            navigate('/beli-akun/free-fire');
        else if (link.includes('beli-akun/roblox'))
            navigate('/beli-akun/roblox');
        else if (link.includes('beli-akun/point-blank'))
            navigate('/beli-akun/point-blank');
        else if (link.includes('akun'))
            navigate('/beli-akun/mobile-legends');
        else if (link.includes('mobile-legends'))
            navigate('/topup/mobile-legends');
        else if (link.includes('free-fire'))
            navigate('/topup/free-fire');
        else if (link.includes('/blog/')) {
            const slugPart = link.split('/blog/')[1];
            if (slugPart)
                navigate(`/blog/${slugPart}`);
        }
    };
    const scrollToCategory = (id) => {
        setActiveTab(id);
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };
    const prevSlideIdx = (slideIdx - 1 + HOME_DATA.sliders.length) % HOME_DATA.sliders.length;
    const nextSlideIdx = (slideIdx + 1) % HOME_DATA.sliders.length;
    const handleDragStart = (clientX) => {
        dragStartXRef.current = clientX;
        didSwipeRef.current = false;
        setIsDragging(true);
        setDragOffset(0);
    };
    const handleDragMove = (clientX) => {
        if (dragStartXRef.current === null)
            return;
        const delta = clientX - dragStartXRef.current;
        if (Math.abs(delta) > 8)
            didSwipeRef.current = true;
        setDragOffset(Math.max(-220, Math.min(220, delta)));
    };
    const handleDragEnd = () => {
        if (dragStartXRef.current === null)
            return;
        if (dragOffset < -42) {
            setSlideIdx(nextSlideIdx);
        }
        else if (dragOffset > 42) {
            setSlideIdx(prevSlideIdx);
        }
        dragStartXRef.current = null;
        setIsDragging(false);
        setDragOffset(0);
        setTimeout(() => {
            didSwipeRef.current = false;
        }, 60);
    };
    const sectionItems = useMemo(() => {
        void catalogVersion;
        const mergedMap = getMergedCatalogMap();
        const allList = getAllCatalogProducts();
        const mergeHomeList = (catSlug, baseList) => {
            const customAdds = allList
                .filter((p) => p.isCustom && p.category_slug === catSlug)
                .map((p) => ({
                id: p.id,
                name: p.name,
                slug: p.slug,
                picture_url: p.picture_url,
            }));
            const filteredBase = baseList
                .filter((b) => mergedMap[b.slug])
                .map((b) => ({
                id: mergedMap[b.slug].id,
                name: mergedMap[b.slug].name,
                slug: mergedMap[b.slug].slug,
                picture_url: mergedMap[b.slug].picture_url,
            }));
            const seen = new Set(filteredBase.map((x) => x.slug));
            const extras = customAdds.filter((x) => !seen.has(x.slug));
            return [...extras, ...filteredBase];
        };
        return {
            game: mergeHomeList('game', HOME_DATA.topUpGame),
            topupLogin: mergeHomeList('topup-login', HOME_DATA.topUpLogin),
            voucher: mergeHomeList('voucher', HOME_DATA.voucher),
            pulsa: mergeHomeList('pulsa', HOME_DATA.pulsa),
            paketData: mergeHomeList('paket-data', HOME_DATA.paketData),
            entertainment: mergeHomeList('entertainment', HOME_DATA.entertainment),
            joki: mergeHomeList('joki', JOKI_ITEMS),
        };
    }, [catalogVersion]);
    const homeAccounts = [
        ...getAccountsByGame('mobile-legends').slice(0, 4).map((a) => ({ ...a, game: 'mobile-legends' })),
        ...getAccountsByGame('free-fire').slice(0, 2).map((a) => ({ ...a, game: 'free-fire' })),
        ...getAccountsByGame('e-football').slice(0, 1).map((a) => ({ ...a, game: 'e-football' })),
        ...getAccountsByGame('roblox').slice(0, 1).map((a) => ({ ...a, game: 'roblox' })),
        ...getAccountsByGame('point-blank').slice(0, 1).map((a) => ({ ...a, game: 'point-blank' })),
        ...getAccountsByGame('pubg-mobile').slice(0, 1).map((a) => ({ ...a, game: 'pubg-mobile' })),
    ];
    return (<div className="flow-root">
      {/* 1. Carousel Banner Promo Otomatis + Touch/Drag Swipe */}
      <section id="vexagame-slider" className="relative w-full overflow-hidden py-6 md:py-12 select-none">
        <div className="relative mx-auto flex items-center justify-center gap-3 lg:gap-6 px-3 touch-pan-y cursor-grab active:cursor-grabbing" onTouchStart={(e) => handleDragStart(e.touches[0].clientX)} onTouchMove={(e) => handleDragMove(e.touches[0].clientX)} onTouchEnd={handleDragEnd} onTouchCancel={handleDragEnd} onMouseDown={(e) => {
            if (e.button === 0)
                handleDragStart(e.clientX);
        }} onMouseMove={(e) => {
            if (isDragging)
                handleDragMove(e.clientX);
        }} onMouseUp={handleDragEnd} onMouseLeave={() => {
            if (isDragging)
                handleDragEnd();
        }}>
          {/* Left Peeking Slide */}
          <div onClick={() => setSlideIdx(prevSlideIdx)} className="hidden md:block shrink-0 w-[260px] lg:w-[420px] xl:w-[560px] h-[240px] lg:h-[340px] rounded-lg overflow-hidden relative cursor-pointer transition-transform duration-300" style={{
            transform: `translate3d(${dragOffset * 0.4}px, 0, 0)`,
        }}>
            <VexaImage src={HOME_DATA.sliders[prevSlideIdx].picture_url} alt="" draggable={false} className="w-full h-full object-cover pointer-events-none"/>
            <div className="absolute inset-0 rounded-lg bg-ink opacity-60"/>
          </div>

          {/* Center Active Slide */}
          <div className={`relative shrink-0 w-full max-w-[95%] sm:max-w-[380px] lg:max-w-[906px] h-[162px] lg:h-[385px] rounded-lg overflow-hidden bg-vexa-tone-40 ${isDragging ? '' : 'transition-transform duration-300 ease-out'}`} style={{
            transform: `translate3d(${dragOffset}px, 0, 0)`,
        }}>
            <div onClick={() => handleSliderClick(HOME_DATA.sliders[slideIdx].link)} className="w-full h-full cursor-pointer">
              <VexaImage src={HOME_DATA.sliders[slideIdx].picture_url} alt={HOME_DATA.sliders[slideIdx].title || `Promo VexaGame ${slideIdx + 1}`} draggable={false} className="w-full h-full object-cover sm:object-fill rounded-lg pointer-events-none"/>
            </div>

            <VexaControl type="button" aria-label="Slide sebelumnya" onClick={(e) => {
            e.stopPropagation();
            setSlideIdx(prevSlideIdx);
        }} className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-ink/55 hover:bg-primary text-foreground flex items-center justify-center transition-colors cursor-pointer">
              <ChevronLeft className="w-5 h-5"/>
            </VexaControl>
            <VexaControl type="button" aria-label="Slide berikutnya" onClick={(e) => {
            e.stopPropagation();
            setSlideIdx(nextSlideIdx);
        }} className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-ink/55 hover:bg-primary text-foreground flex items-center justify-center transition-colors cursor-pointer">
              <ChevronRight className="w-5 h-5"/>
            </VexaControl>

            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-ink/50 px-2.5 py-1 rounded-full">
              {HOME_DATA.sliders.map((_, idx) => (<VexaControl key={idx} type="button" aria-label={`Slide ${idx + 1}`} onClick={(e) => {
                e.stopPropagation();
                setSlideIdx(idx);
            }} className={`h-1.5 rounded-full transition-all cursor-pointer ${idx === slideIdx ? 'w-5 bg-primary' : 'w-1.5 bg-foreground/45'}`}/>))}
            </div>
          </div>

          {/* Right Peeking Slide */}
          <div onClick={() => setSlideIdx(nextSlideIdx)} className="hidden md:block shrink-0 w-[260px] lg:w-[420px] xl:w-[560px] h-[240px] lg:h-[340px] rounded-lg overflow-hidden relative cursor-pointer transition-transform duration-300" style={{
            transform: `translate3d(${dragOffset * 0.4}px, 0, 0)`,
        }}>
            <VexaImage src={HOME_DATA.sliders[nextSlideIdx].picture_url} alt="" draggable={false} className="w-full h-full object-cover pointer-events-none"/>
            <div className="absolute inset-0 rounded-lg bg-ink opacity-60"/>
          </div>
        </div>
      </section>

      {/* 2. Flash Sale (Persis tata letak asli VexaGame) */}
      <section className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-visible px-4 md:px-8 2xl:px-3">
        <RibbonTitle title="Flash Sale" iconSrc="/__l5e/assets-v1/70e4abc3-c418-484f-a5cb-960aeafb79e9/fb01b62b215f_flash-sale-blitz.webp" rightSlot={<div className="font-semibold tabular-nums h-[18px] lg:h-8 flex text-[9px] lg:text-base items-center px-2 lg:px-4 rounded-sm text-foreground" style={{
                background: 'var(--vexa-effect-20)',
            }}>
              {hours}:{mins}:{secs}
            </div>}/>

        <div className="md:pt-10 pt-5 flex gap-[18px] overflow-x-auto scrollbar-hide">
          {HOME_DATA.flashSales.map((fs) => (<div key={fs.id} className="w-[261px] lg:w-[375px] h-[100px] lg:h-[146px] shrink-0">
              <Link href={`/topup/${fs.product_slug}?product_item_id=${fs.id}`} className="relative overflow-hidden py-4 px-2 block h-full rounded-[10px] border border-brand-hot">
                <div className="absolute inset-0 bg-cover bg-[length:100%_auto] bg-no-repeat" style={{
                backgroundImage: resolveVexaImage(fs.cover_url) ? `url(${resolveVexaImage(fs.cover_url)})` : 'none',
            }}/>
                <div className={`absolute inset-0 ${fs.cover_url ? 'bg-ink/85' : 'bg-ink/60'}`}/>

                <div className="flex gap-5 relative z-20">
                  <div className="relative shrink-0">
                    <VexaImage src={fs.picture_url} alt={fs.item_name} className="rounded-md lg:rounded-[10px] w-[62px] h-[62px] lg:w-[90px] lg:h-[90px] object-cover"/>
                    <div className="relative rounded-xs py-1 lg:px-3 font-semibold text-[6px] lg:text-[10px] text-center w-[48px] lg:w-[70px] mx-auto -top-2 text-foreground" style={{
                background: 'var(--vexa-effect-21)',
            }}>
                      {fs.discount_percentage}% OFF
                    </div>
                  </div>

                  <div className="min-w-0">
                    <p className="text-[9px] lg:text-sm text-vexa-tone-57 truncate">
                      {fs.product_name}
                    </p>
                    <p className="mt-1 text-sm lg:text-lg font-semibold leading-none text-foreground truncate">
                      {fs.item_name}
                    </p>
                    <div className="lg:mt-2 flex items-center gap-1 tabular-nums">
                      <span className="text-[8px] lg:text-[10px] line-through text-foreground/75">
                        {formatRupiah(fs.original_price)}
                      </span>
                      <strong className="text-vexa-tone-58 text-[10px] lg:text-sm font-semibold">
                        {formatRupiah(fs.flash_sale_price)}
                      </strong>
                    </div>
                    <p className="mt-1 font-semibold text-[9px] lg:text-xs text-foreground tabular-nums">
                      Sisa Stok: {fs.flash_sale_stock.toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>
              </Link>
            </div>))}
        </div>
      </section>

      {/* 3. Tab Navigasi Kategori Sticky */}
      <div className="sticky top-[72px] lg:top-[90px] z-30 transition-colors duration-300 backdrop-blur-md mt-4" style={{ background: 'var(--vexa-tone-59)' }}>
        <div className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-hidden px-4 md:px-8 2xl:px-3">
          <section className="flex my-4 overflow-x-auto whitespace-nowrap gap-x-2 items-stretch scrollbar-hide py-1 px-1">
            {STICKY_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (<VexaControl key={tab.id} type="button" onClick={() => scrollToCategory(tab.id)} className={`bg-glassy hover-glassy inline-flex items-center h-fit px-3 py-1 rounded-full text-sm border flex-shrink-0 cursor-pointer transition-colors ${isActive ? 'border-brand-orange text-foreground' : 'border-primary text-foreground/95'}`}>
                  <VexaImage src={tab.icon} alt={`${tab.label} Icon`} className="w-6 h-6 inline mr-2 object-contain"/>
                  {tab.label}
                </VexaControl>);
        })}
          </section>
        </div>
      </div>

      {/* 4. Bagian "Beli Akun" Geser Samping (Kartu polos identik situs asli) */}
      <section id="akun" className="scroll-mt-[144px]">
        <div className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-hidden px-4 md:px-8 2xl:px-3 md:mt-12 mt-6">
          <RibbonTitle title="Beli Akun" iconSrc="/__l5e/assets-v1/8fb0c068-907c-4326-a7c0-02dadf2f0e33/64a100a29f52_icon-user.webp"/>

          <div className="flex gap-x-4 overflow-x-auto overflow-hidden py-6 items-stretch scrollbar-hide">
            {homeAccounts.map((acc) => (<div key={`${acc.game}-${acc.code}`} className="md:w-[350px] w-[300px] flex-shrink-0">
                <Link href={`/beli-akun/${acc.game}/${acc.slug}`} className="bg-glassy hover-glassy px-3 py-3 sm:px-5 sm:py-4 rounded-md border border-primary w-full h-full block">
                  <VexaImage src={acc.picture_url} alt={acc.title} className="rounded-md w-full h-auto aspect-square object-cover"/>
                  <h3 className="mt-3 text-sm sm:text-base md:text-lg font-semibold text-foreground">
                    {acc.title}
                  </h3>
                  <p className="text-xs my-2 font-semibold text-vexa-tone-38 line-through tabular-nums">
                    {acc.original_price}
                  </p>
                  <p className="text-sm sm:text-base md:text-lg font-semibold text-foreground tabular-nums">
                    {acc.total_price}
                  </p>
                </Link>
              </div>))}
          </div>

          <Link href="/produk?category=akun" className="block mx-auto mt-5 w-fit cursor-pointer">
            <span className="px-4 py-2 cursor-pointer shrink-0 text-sm inline-flex items-center hover:brightness-90 active:brightness-75 rounded-md mx-auto text-foreground font-semibold" style={{
            boxShadow: 'var(--vexa-effect-22)',
            backgroundImage: 'var(--vexa-effect-23)',
        }}>
              Tampilkan Semua
            </span>
          </Link>
        </div>
      </section>

      {/* 5. Grid Kartu Produk Game & Kategori Lainnya */}
      <ProductGridSection id="game" title="Topup Game" iconSrc="/__l5e/assets-v1/aab105a3-2f39-4ad6-a652-cfd457e76ed0/8fad69399890_9a24d8bc7-GameController.svg" items={sectionItems.game}/>

      <ProductGridSection id="topup-login" title="Topup Login" iconSrc="/__l5e/assets-v1/cfe2f21f-d6da-4e99-9dcf-85328b206be3/ba5c6d2c1dd6_31d2e4683-9a24d8bc7-GameController.svg" items={sectionItems.topupLogin}/>

      <ProductGridSection id="voucher" title="Voucher" iconSrc="/__l5e/assets-v1/5f343d62-1a20-43a2-abbc-4ab00bcf2096/d66f522a0f4d_9b458657b-Voucher.svg" items={sectionItems.voucher}/>

      <ProductGridSection id="pulsa" title="Pulsa" iconSrc="/__l5e/assets-v1/13ed23d4-a7e7-4570-a864-dc46c46a3a6f/b10c0f0e2187_9af4a4ca1-SimCard.svg" items={sectionItems.pulsa}/>

      <ProductGridSection id="paket-data" title="Paket Data" iconSrc="/__l5e/assets-v1/8c0141bf-4ea3-4090-980b-824bf83ff274/be293e7fe42b_80b4a6f00-paket-dat.svg" items={sectionItems.paketData}/>

      <ProductGridSection id="entertainment" title="Entertainment" iconSrc="/__l5e/assets-v1/3d51428d-f6f2-4ea5-b602-0e2c91494e96/a19752fa64d3_b1c315968-entertainment.svg" items={sectionItems.entertainment}/>

      <ProductGridSection id="joki" title="Joki" iconSrc="/__l5e/assets-v1/d91c03e3-214f-42c7-af73-a2bb8dd5afe3/303daa7f80ba_icon-joki.webp" items={sectionItems.joki}/>

      {/* 6. Mengapa Beli di VexaGame? */}
      <div className="overflow-hidden">
        <div id="benefit" className="container relative z-10 mx-auto w-full max-w-screen-2xl px-4 md:px-8 2xl:px-3 py-5 mt-12 overflow-visible">
          <section className="bg-vexa-tone-6 relative rounded-lg">
            <VexaImage src="/__l5e/assets-v1/0738c2d5-4cf2-49ef-993c-404497499804/9447e872077d_vexa-icon.svg" alt="vexa-icon" className="hidden sm:block absolute -left-9 -top-7 w-[123px] h-[123px] pointer-events-none"/>
            <VexaImage src="/assets/img/5be2284a8d07_vexa-icon-white.svg" alt="vexa white icon" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] opacity-5 pointer-events-none"/>
            <div className="container mx-auto px-4 md:px-0 py-16">
              <div className="mb-12 flex flex-wrap justify-center">
                <div className="w-full text-center">
                  <h3 className="font-bold text-3xl mb-3">Mengapa beli di vexagame ?</h3>
                </div>
              </div>
              <div className="grid md:grid-cols-2 xl:grid-cols-4 grid-cols-1 gap-10">
                {WHY_ITEMS.map((item) => (<div key={item.title} className="col-span-1 text-center md:py-16 py-0 px-8 z-10">
                    <VexaImage src={item.img} alt={item.title} className="h-32 w-auto mx-auto block mb-6 object-contain"/>
                    <h3 className="mb-4 font-bold text-lg">{item.title}</h3>
                    <p className="text-sm leading-6 text-foreground/90">{item.desc}</p>
                  </div>))}
              </div>
            </div>
            <VexaImage src="/assets/img/e6e68a908b6b_princess-chara-1.webp" alt="princess chara" className="hidden lg:block absolute -bottom-8 -right-16 w-[190px] h-[190px] object-contain pointer-events-none"/>
          </section>
        </div>
      </div>

      {/* 7. Artikel Terbaru (Grid layout identik situs asli) */}
      <section id="blog" className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-hidden px-4 md:px-8 2xl:px-3 mt-12 scroll-mt-24">
        <RibbonTitle title="Artikel Terbaru" variant="slim" iconSrc="/assets/img/e1310e27079a_newspaper.svg"/>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BLOG_DATA.slice(0, 4).map((blog) => {
            const excerptText = blog.excerpt || stripHtml(blog.content || '');
            return (<Link key={blog.id} href={`/blog/${blog.slug}`} className="group block h-full w-full rounded-lg border border-primary bg-neutral-950/90 p-2 transition-colors hover:bg-neutral-900 sm:p-3">
                <VexaImage src={blog.cover_url} alt={blog.title} className="w-full rounded-md h-[180px] object-cover transition-transform duration-200 group-hover:scale-[1.01] sm:h-[200px]"/>
                <h3 className="mt-3 line-clamp-2 text-sm font-semibold leading-snug text-foreground group-hover:text-vexa-tone-41 sm:text-base">
                  {blog.title}
                </h3>
                {excerptText && (<p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-neutral-300 sm:text-[13px]">
                    {excerptText}
                  </p>)}
                <time className="mt-2.5 block text-xs text-neutral-300">
                  {formatDateId(blog.post_date)}
                </time>
              </Link>);
        })}
        </div>

        <Link href="/blog" className="mx-auto mt-7 flex min-h-11 w-fit items-center justify-center rounded-md vexa-btn-gradient px-6 text-sm font-semibold text-foreground hover:brightness-90 active:brightness-75">
          Semua artikel
        </Link>
      </section>

      {/* 8. Testimoni (2 Kolom identik situs asli) */}
      <section id="testimony" className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-hidden px-4 md:px-8 2xl:px-3 my-12">
        <RibbonTitle title="Testimoni" iconSrc="/assets/img/7986fc595090_star.svg"/>

        <div className="mt-12 flex flex-wrap justify-between gap-y-4">
          {HOME_DATA.testimonials.map((t, idx) => (<div key={idx} className="var(--vexa-effect-24)">
              <div className="flex items-center gap-x-3">
                <VexaImage src={t.picture_url} alt={t.name} className="w-[35px] h-[35px] rounded-full object-cover shrink-0"/>
                <div className="flex items-center gap-x-2 ml-2">
                  {t.social_links?.instagram && (<a aria-label={`${t.name} Instagram`} href={t.social_links.instagram} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-brand-orange text-xs font-semibold">
                      IG
                    </a>)}
                  {t.social_links?.tiktok && (<a aria-label={`${t.name} TikTok`} href={t.social_links.tiktok} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-brand-orange text-xs font-semibold">
                      TT
                    </a>)}
                  {t.social_links?.youtube && (<a aria-label={`${t.name} YouTube`} href={t.social_links.youtube} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-brand-orange text-xs font-semibold">
                      YT
                    </a>)}
                </div>
              </div>

              <div className="flex items-center mt-3 gap-x-2 flex-wrap">
                <h3 className="text-xl font-semibold text-foreground">{t.name}</h3>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (<Star key={i} className="w-4 h-4 text-vexa-tone-60 fill-vexa-tone-60"/>))}
                </div>
              </div>

              <div className="mt-3 text-base font-normal text-foreground vexa-rich-text" dangerouslySetInnerHTML={{ __html: t.review }}/>
            </div>))}
        </div>
      </section>

      {/* 9. Liputan Media */}
      <section id="media-presence" className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-hidden px-4 md:px-8 2xl:px-3 my-12">
        <RibbonTitle title="Liputan Media" iconSrc="/assets/img/e1310e27079a_newspaper.svg"/>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-6">
          {MEDIA_OUTLETS.map((m) => (<a key={m.name} href={m.href} target="_blank" rel="noopener noreferrer" className="var(--vexa-effect-25)">
              <VexaImage src={m.logo} alt={m.name} fallbackLabel={m.name} className="max-h-6 sm:max-h-10 w-full object-contain"/>
            </a>))}
        </div>
      </section>

      {/* 10. FAQ Interaktif */}
      <section id="faq" className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-hidden px-4 md:px-8 2xl:px-3 mt-12 md:mt-24 scroll-mt-24">
        <RibbonTitle title="FAQ" iconSrc="/assets/img/e736ee070e40_question.svg"/>

        <div className="grid md:grid-cols-2 grid-cols-1 justify-between mt-9 gap-4">
          <h3 className="font-bold md:text-5xl text-2xl leading-[130%]">
            Punya Pertanyaan? <br /> Kami Punya <br />{' '}
            <span className="text-brand-orange">Jawabannya</span>
          </h3>
          <div className="mb-4 space-y-2 faq-content-body">
            <FaqAccordion items={HOME_DATA.homeFaqs}/>
          </div>
        </div>
      </section>
    </div>);
}
