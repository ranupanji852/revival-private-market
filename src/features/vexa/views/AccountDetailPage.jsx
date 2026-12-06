import { VexaControl } from '../components/VexaControl';
import React, { useEffect, useMemo, useState } from 'react';
import { ChevronRight, MessageCircle, X, AlertCircle } from 'lucide-react';
import { getAccountBySlug, getAccountPageMeta, getAccountsByGame, } from '../data/catalog';
import { TOPUP_DATA } from '../data/topupData';
import { Link } from '../lib/router';
import { calculateAdminFee, formatRupiah, VEXA_CREDITS_METHOD, } from '../lib/format';
import { VexaImage } from '../components/VexaImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { RibbonTitle } from '../components/RibbonTitle';
import { saveOrder, updateOrderStatus } from '../lib/orders';
import { sanitizeOrderId } from '../lib/validation';
import { useAuth } from '../lib/auth';
import { ConfirmOrderModal, FormRibbonSection, OrderSummaryBar, PaymentMethodAccordion, PROMO_CODES, ReviewSection, VexaButton, VexaGlassCard, VoucherFormItem, } from '../components/VexaOrderShared';
const GAME_NAMES = {
    'mobile-legends': 'Mobile Legends',
    'free-fire': 'Free Fire',
    'e-football': 'eFootball',
    roblox: 'Roblox',
    'point-blank': 'Point Blank',
    'pubg-mobile': 'PUBG Mobile',
};
function StatusCheckBadgeSvg({ className = 'w-6 h-6 shrink-0' }) {
    return (<svg className={className} viewBox="0 0 24 25" fill="none">
      <path d="M12.0206 2.87415C10.1396 2.87415 8.30089 3.43192 6.73693 4.47692C5.17296 5.52193 3.954 7.00724 3.23419 8.74502C2.51437 10.4828 2.32604 12.395 2.693 14.2398C3.05995 16.0847 3.96572 17.7792 5.29577 19.1093C6.62581 20.4393 8.32039 21.3451 10.1652 21.712C12.01 22.079 13.9222 21.8907 15.66 21.1709C17.3978 20.451 18.8831 19.2321 19.9281 17.6681C20.9731 16.1042 21.5309 14.2654 21.5309 12.3845C21.5282 9.86299 20.5254 7.44555 18.7424 5.66259C16.9595 3.87964 14.5421 2.87681 12.0206 2.87415ZM16.196 10.7074L11.075 15.8283C11.0071 15.8963 10.9264 15.9503 10.8376 15.9871C10.7488 16.0239 10.6536 16.0429 10.5575 16.0429C10.4613 16.0429 10.3661 16.0239 10.2773 15.9871C10.1885 15.9503 10.1078 15.8963 10.0399 15.8283L7.84518 13.6336C7.70791 13.4963 7.63079 13.3102 7.63079 13.116C7.63079 12.9219 7.70791 12.7357 7.84518 12.5984C7.98245 12.4612 8.16863 12.3841 8.36276 12.3841C8.55689 12.3841 8.74307 12.4612 8.88034 12.5984L10.5575 14.2765L15.1608 9.6722C15.2288 9.60423 15.3095 9.55031 15.3983 9.51352C15.4871 9.47674 15.5823 9.45781 15.6784 9.45781C15.7745 9.45781 15.8697 9.47674 15.9585 9.51352C16.0473 9.55031 16.128 9.60423 16.196 9.6722C16.2639 9.74016 16.3179 9.82086 16.3546 9.90966C16.3914 9.99847 16.4104 10.0937 16.4104 10.1898C16.4104 10.2859 16.3914 10.3811 16.3546 10.4699C16.3179 10.5587 16.2639 10.6394 16.196 10.7074Z" fill="url(#vexa_akn_check_grad)"/>
      <defs>
        <linearGradient id="vexa_akn_check_grad" x1="20.4718" y1="3.54886" x2="11.8154" y2="30.7547" gradientUnits="userSpaceOnUse">
          <stop offset="0.07" stopColor="var(--brand-pink)"/>
          <stop offset="0.2" stopColor="var(--primary)"/>
          <stop offset="0.54" stopColor="var(--brand-hot)"/>
          <stop offset="0.72" stopColor="var(--brand-orange)"/>
        </linearGradient>
      </defs>
    </svg>);
}
function WhiteCheckSvg({ className = 'fill-foreground w-4 h-4' }) {
    return (<svg className={className} viewBox="0 0 14 14" fill="none">
      <path d="M7.28572 1.63391C6.25266 1.63391 5.24281 1.94025 4.38385 2.51418C3.5249 3.08812 2.85543 3.90387 2.4601 4.85829C2.06476 5.81271 1.96133 6.86292 2.16286 7.87612C2.3644 8.88933 2.86187 9.82002 3.59235 10.5505C4.32283 11.281 5.25351 11.7784 6.26672 11.98C7.27992 12.1815 8.33014 12.0781 9.28455 11.6827C10.239 11.2874 11.0547 10.6179 11.6287 9.75899C12.2026 8.90003 12.5089 7.89018 12.5089 6.85713C12.5075 5.47229 11.9567 4.1446 10.9775 3.16537C9.99825 2.18614 8.67055 1.63537 7.28572 1.63391ZM10.029 5.565L6.529 9.065C6.405 9.189 6.205 9.189 6.081 9.065L4.581 7.565C4.457 7.441 4.457 7.241 4.581 7.117C4.705 6.993 4.905 6.993 5.029 7.117L6.305 8.393L9.581 5.117C9.705 4.993 9.905 4.993 10.029 5.117C10.153 5.241 10.153 5.441 10.029 5.565Z"/>
    </svg>);
}
function AccountGallery({ account, photos, className = '', onOpenLightbox, }) {
    const mainUrl = photos[0] || account.picture_url;
    return (<div className={`flex flex-col gap-y-8 ${className}`}>
      <VexaImage src={mainUrl} alt={account.title} onClick={() => onOpenLightbox(mainUrl)} className="rounded-lg cursor-pointer w-full h-auto"/>
      {photos.length > 0 && (<div className="grid grid-cols-3 gap-4 w-full">
          {photos.slice(0, 6).map((url, idx) => (<VexaControl key={`${url}-${idx}`} type="button" onClick={() => onOpenLightbox(url)} className="rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity">
              <VexaImage src={url} alt={`${account.title} ${idx + 1}`} className="w-full h-auto rounded-lg"/>
            </VexaControl>))}
        </div>)}
    </div>);
}
export function AccountDetailPage({ game, accountSlug, }) {
    const account = useMemo(() => getAccountBySlug(game, accountSlug), [game, accountSlug]);
    const pageMeta = useMemo(() => getAccountPageMeta(game), [game]);
    const recommendations = useMemo(() => getAccountsByGame(game).filter((a) => a.slug !== account?.slug).slice(0, 4), [game, account?.slug]);
    const { user, deductSaldo } = useAuth();
    const [lightboxUrl, setLightboxUrl] = useState('');
    const [showAllTags, setShowAllTags] = useState(false);
    const paymentMethods = TOPUP_DATA.paymentMethods;
    const [selectedPayment, setSelectedPayment] = useState(paymentMethods[0]);
    const [voucherInput, setVoucherInput] = useState('');
    const [appliedVoucher, setAppliedVoucher] = useState(null);
    const [voucherError, setVoucherError] = useState(null);
    const [email, setEmail] = useState(() => user?.email || '');
    const [whatsapp, setWhatsapp] = useState(() => user?.phone || '');
    const [formError, setFormError] = useState('');
    useEffect(() => {
        if (user) {
            setEmail((prev) => prev || user.email || '');
            setWhatsapp((prev) => prev || user.phone || '');
        }
    }, [user]);
    const [confirmModalOpen, setConfirmModalOpen] = useState(false);
    const [simulatedPaid, setSimulatedPaid] = useState(false);
    const [invoiceId, setInvoiceId] = useState('');
    useEffect(() => {
        setLightboxUrl('');
        setShowAllTags(false);
        setFormError('');
        setConfirmModalOpen(false);
        setSimulatedPaid(false);
    }, [game, accountSlug]);
    const photos = useMemo(() => {
        if (!account)
            return [];
        const arr = (account.picture || []).map((p) => p.url).filter(Boolean);
        if (arr.length > 0)
            return arr;
        return account.picture_url ? [account.picture_url] : [];
    }, [account]);
    const basePrice = account?.total_price_raw || 0;
    const voucherDiscount = useMemo(() => {
        if (!appliedVoucher || basePrice <= 0)
            return 0;
        const rule = PROMO_CODES[appliedVoucher];
        if (!rule)
            return 0;
        if (rule.type === 'nominal')
            return Math.min(rule.value, Math.max(0, basePrice - 1000));
        return Math.min(10000, Math.floor((basePrice * rule.value) / 100));
    }, [appliedVoucher, basePrice]);
    const subtotalAfterVoucher = Math.max(0, basePrice - voucherDiscount);
    const adminFee = calculateAdminFee(subtotalAfterVoucher, selectedPayment);
    const grandTotal = subtotalAfterVoucher + adminFee;
    if (!account) {
        return (<div className="container mx-auto max-w-screen-md px-4 py-20 text-center">
        <VexaGlassCard blur border shadow className="p-8">
          <h1 className="text-2xl font-bold mb-2">Akun Tidak Ditemukan</h1>
          <p className="text-sm text-foreground/75 mb-6">
            Akun dengan slug &ldquo;{accountSlug}&rdquo; mungkin sudah terjual atau tidak tersedia.
          </p>
          <Link href={`/beli-akun/${game}`}>
            <VexaButton variant="primary">Lihat Katalog Akun {GAME_NAMES[game]}</VexaButton>
          </Link>
        </VexaGlassCard>
      </div>);
    }
    const isML = game === 'mobile-legends';
    const waChatUrl = `https://wa.me/6285385104907?text=${encodeURIComponent(`Halo Admin VexaGame, saya ingin minta Full Screenshot / info Akun ${GAME_NAMES[game]} (${account.code} - ${account.title})`)}`;
    const mlStats = isML
        ? [
            account.meta_data?.max_rank ? { label: 'Max Rank', value: account.meta_data.max_rank } : null,
            account.meta_data?.winrate
                ? {
                    label: 'Winrate',
                    value: String(account.meta_data.winrate).endsWith('%')
                        ? String(account.meta_data.winrate)
                        : `${account.meta_data.winrate}%`,
                }
                : null,
            account.meta_data?.hero_count ? { label: 'Total Heroes', value: account.meta_data.hero_count } : null,
            account.meta_data?.skin_count ? { label: 'Total Skin', value: account.meta_data.skin_count } : null,
        ].filter((x) => x !== null)
        : [];
    const handleApplyVoucher = (codeOverride) => {
        const code = (codeOverride ?? voucherInput).trim().toUpperCase();
        if (!code) {
            setVoucherError('Masukkan kode voucher terlebih dahulu.');
            return;
        }
        if (PROMO_CODES[code]) {
            setVoucherInput(code);
            setAppliedVoucher(code);
            setVoucherError(null);
        }
        else {
            setAppliedVoucher(null);
            setVoucherError('Kode voucher tidak ditemukan. Coba VEXAMURAH, HEMATML, HEMATFF, atau VEXA5.');
        }
    };
    const handleOrder = async (e) => {
        e.preventDefault();
        if (selectedPayment.code === VEXA_CREDITS_METHOD.code) {
            if (!user) {
                setFormError('Silakan login terlebih dahulu untuk membayar menggunakan Vexa Credits.');
                return;
            }
            if (user.current_saldo < subtotalAfterVoucher) {
                setFormError('Saldo Vexa Credits tidak mencukupi. Silakan Deposit saldo atau pilih metode lain.');
                return;
            }
        }
        else if (selectedPayment.min_trx > 0 && subtotalAfterVoucher < selectedPayment.min_trx) {
            setFormError(`Minimal transaksi metode ${selectedPayment.account_name} adalah ${formatRupiah(selectedPayment.min_trx)}.`);
            return;
        }
        if (!email.trim()) {
            setFormError('Silakan isi Email untuk pengiriman detail akun.');
            return;
        }
        if (!whatsapp.trim()) {
            setFormError('Silakan isi No Whatsapp aktif Anda.');
            return;
        }
        setFormError('');
        setSimulatedPaid(false);
        const newId = sanitizeOrderId(`VXG-AKN-${Math.floor(100000 + Math.random() * 900000)}`);
        setInvoiceId(newId);
        try {
            await saveOrder({
                id: newId,
                productName: `Akun ${GAME_NAMES[game]}`,
                productSlug: `beli-akun/${game}/${account.slug}`,
                targetAccount: `${account.code} · ${email.trim()}`,
                itemName: account.title,
                itemPrice: basePrice,
                voucherDiscount,
                paymentMethod: selectedPayment.account_name,
                adminFee,
                grandTotal,
                whatsapp: whatsapp.trim(),
                email: email.trim(),
                status: 'Menunggu Pembayaran',
                createdAt: new Date().toISOString(),
            });
            setConfirmModalOpen(true);
        }
        catch (err) {
            setFormError(err instanceof Error ? err.message : 'Gagal membuat pesanan. Silakan coba lagi.');
        }
    };
    return (<div className="container relative z-10 mx-auto w-full max-w-screen-2xl px-4 md:px-8 2xl:px-3 pt-6 lg:pt-14 pb-36 lg:pb-28">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-11">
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
          <li className="flex items-center">
            <Link href={`/beli-akun/${game}`} className="text-foreground/80 hover:text-foreground">
              {GAME_NAMES[game]}
            </Link>
            <ChevronRight className="w-4 h-4 mx-1.5 text-foreground/60 shrink-0"/>
          </li>
          <li className="text-foreground font-semibold truncate">{account.title}</li>
        </ol>
      </nav>

      {/* Main 2-Column Layout Matching Live VexaGame Account Detail Page */}
      <div className="flex flex-col-reverse gap-x-8 lg:gap-x-12 lg:flex-row">
        {/* LEFT COLUMN: Gallery (Desktop), Ulasan, Guides */}
        <div id="topup-section-left" className="flex shrink-0 grow flex-col gap-y-10 lg:w-[438px] lg:grow-0 mt-10 lg:mt-0">
          <AccountGallery account={account} photos={photos} className="hidden lg:flex" onOpenLightbox={setLightboxUrl}/>

          <VexaGlassCard blur border shadow>
            <ReviewSection withTitle rating={4.9}/>
          </VexaGlassCard>

          {pageMeta.productGuideHtml ? (<>
              <VexaGlassCard blur border shadow className="p-6 pb-10">
                <div className="text-sm text-foreground vexa-rich-text" dangerouslySetInnerHTML={{ __html: pageMeta.productGuideHtml }}/>
              </VexaGlassCard>
              {pageMeta.accountTypesHtml && (<VexaGlassCard blur border shadow className="p-6 pb-10">
                  <div className="text-sm text-foreground vexa-rich-text" dangerouslySetInnerHTML={{ __html: pageMeta.accountTypesHtml }}/>
                </VexaGlassCard>)}
            </>) : (<>
              <VexaGlassCard blur border shadow className="p-6 pb-10">
                <h2 className="text-lg font-extrabold text-foreground">🛡️ Beli akunnya sekarang juga!</h2>
                <ol className="list-decimal pl-6 space-y-2 pt-4 text-foreground">
                  <li>
                    <p className="font-semibold">Harga Kompetitif</p>
                    <p className="text-sm">
                      Hanya {account.total_price}
                      {account.original_price && account.original_price !== account.total_price
                ? ` (dari harga awal ${account.original_price})`
                : ''}{' '}
                      — harga terbaik untuk &quot;akun sultan.&quot;
                    </p>
                  </li>
                  <li>
                    <p className="font-semibold">Anti-Hackback Guarantee</p>
                    <p className="text-sm">Jaminan akun aman dari reclaim dalam 30 hari atau uang kembali.</p>
                  </li>
                </ol>
              </VexaGlassCard>
              <VexaGlassCard blur border shadow className="p-6 pb-10">
                <h2 className="text-lg font-extrabold text-foreground">🤝 Kenapa Beli Akun di Vexa</h2>
                <ol className="list-decimal pl-6 space-y-2 pt-4 text-foreground">
                  <li>
                    <p className="font-semibold">Berpengalaman Bertahun-Tahun</p>
                    <p className="text-sm">Marketplace game terpercaya yang telah membantu ribuan gamer setiap harinya.</p>
                  </li>
                  <li>
                    <p className="font-semibold">Layanan Pelanggan Responsif</p>
                    <p className="text-sm">Chat WA CS 24/7 — negosiasi dan bantuan instan.</p>
                  </li>
                  <li>
                    <p className="font-semibold">Pembayaran Fleksibel</p>
                    <p className="text-sm">
                      QRIS, GoPay, OVO, DANA &amp; transfer bank (BNI, BRI, Mandiri) — transparan, tanpa biaya tersembunyi.
                    </p>
                  </li>
                </ol>
              </VexaGlassCard>
            </>)}
        </div>

        {/* RIGHT COLUMN: Mobile Gallery, Specs & Description (J), Order Form */}
        <div id="topup-section-right" className="grow flex flex-col gap-12 min-w-0">
          <AccountGallery account={account} photos={photos} className="flex lg:hidden" onOpenLightbox={setLightboxUrl}/>

          {/* Account Detail Header & Specs matching J in chunk_akn2.js */}
          <div className="lg:p-8">
            <div className="flex flex-col xl:flex-row items-start gap-5">
              <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground">{account.title}</h2>
              <div className="py-1.5 px-4 gap-1 flex-none rounded-full bg-foreground flex items-center">
                {account.status.toLowerCase().includes('ready') && <StatusCheckBadgeSvg />}
                <span className="capitalize text-sm font-semibold text-brand-hot">
                  {account.status.toLowerCase().startsWith('akun')
            ? account.status
            : `Akun ${account.status}`}
                </span>
              </div>
            </div>

            <div className="pt-5 flex flex-wrap items-center gap-3">
              <p className="text-xl font-semibold text-foreground">Kode Akun: {account.code}</p>
            </div>

            <div className="pt-6 flex items-center gap-2 tabular-nums">
              {account.original_price && account.original_price !== account.total_price && (<p className="line-through text-sm font-semibold text-vexa-tone-37">
                  {account.original_price}
                </p>)}
              <p className="text-vexa-tone-38 text-2xl font-bold">{account.total_price}</p>
            </div>

            {mlStats.length > 0 && (<div className="flex gap-4 pt-6 items-center flex-wrap tabular-nums">
                {mlStats.map((stat, idx) => (<React.Fragment key={stat.label}>
                    <div className="flex flex-col gap-3 items-center">
                      <WhiteCheckSvg />
                      <div className="text-xs flex flex-col items-center">
                        <p className="text-foreground/80">{stat.label}</p>
                        <p className="capitalize font-semibold text-foreground">{stat.value}</p>
                      </div>
                    </div>
                    {idx < mlStats.length - 1 && <div className="border-r border-vexa-tone-39 h-8"/>}
                  </React.Fragment>))}
              </div>)}

            {/* Official Trust Badges */}
            <div className="flex gap-3 pt-8">
              <VexaImage src="/assets/img/eb78f9868a74_lifetime-guaranteed-1d6qa64_5ijl_.webp" alt="Lifetime Guaranteed" className="w-[109px] h-[109px] object-contain"/>
              <VexaImage src="/assets/img/2bdf2a8ec6f7_no-hack-3aj34gi8t00lq.webp" alt="No Hack" className="w-[109px] h-[109px] object-contain"/>
            </div>

            {/* Authentic Account Description */}
            <div className="pt-8 text-sm text-foreground/90 vexa-rich-text" dangerouslySetInnerHTML={{ __html: account.description }}/>

            <p className="pt-8 text-sm text-foreground/90">
              🔍 Sedang cari {account.title}? Inilah tempatnya! Detail lengkap, harga transparan, dan
              dukungan 24/7 siap mendampingi kamu. Stok terbatas — pesan sekarang!
            </p>

            <div className="pt-8">
              <a href={waChatUrl} target="_blank" rel="noopener noreferrer">
                <VexaButton type="button" variant="primary" className="text-sm py-3.5">
                  <MessageCircle className="w-4 h-4"/>
                  <span>Full Screenshot Chat Admin</span>
                </VexaButton>
              </a>
            </div>

            {account.tag && account.tag.length > 0 && (<div className="pt-8">
                <p className="text-xl font-semibold text-foreground">Tags</p>
                <div className="flex flex-wrap pt-3 gap-4">
                  {(showAllTags ? account.tag : account.tag.slice(0, 12)).map((t) => (<Link key={t.slug} href={`/beli-akun/${game}?search=${encodeURIComponent(t.name)}`}>
                      <VexaButton type="button" variant="outline" pill className="py-1.5">
                        {t.name}
                      </VexaButton>
                    </Link>))}
                </div>
                {account.tag.length > 12 && !showAllTags && (<VexaControl type="button" onClick={() => setShowAllTags(true)} className="cursor-pointer pt-4 underline text-sm text-foreground/85">
                    Lihat Selengkapnya
                  </VexaControl>)}
              </div>)}
          </div>

          {/* Order Form matching live VexaGame Account Checkout */}
          <form id="order-form" onSubmit={handleOrder} className="pt-0 lg:pl-5">
            <VexaGlassCard blur border shadow className="px-5 lg:px-8 py-9">
              {formError && (<div className="mb-6 p-3 rounded-lg bg-primary/25 border border-primary text-xs font-semibold text-foreground flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-warning-300"/>
                  <span>{formError}</span>
                </div>)}

              <FormRibbonSection title="Kode Voucher">
                <VoucherFormItem voucherCode={voucherInput} appliedVoucherCode={appliedVoucher} discountAmount={voucherDiscount} error={voucherError} onVoucherCodeChange={(v) => {
            setVoucherInput(v);
            setVoucherError(null);
        }} onApplyVoucherCode={() => handleApplyVoucher()} onSelectAvailableVoucher={(code) => handleApplyVoucher(code)} onCancelVoucherCode={() => {
            setAppliedVoucher(null);
            setVoucherInput('');
            setVoucherError(null);
        }}/>
              </FormRibbonSection>

              <FormRibbonSection title="Metode Pembayaran">
                <PaymentMethodAccordion paymentMethods={paymentMethods} selectedPayment={selectedPayment} paymentAmount={subtotalAfterVoucher} onSelectPayment={setSelectedPayment}/>
              </FormRibbonSection>

              <FormRibbonSection title="Masukkan Data Diri (Email dan Nomor WhatsApp)" gridClass="xl:grid-cols-2">
                <div className="flex flex-col gap-y-2">
                  <label className="text-sm font-semibold text-foreground">Email</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded-md bg-vexa-tone-14 px-4 py-3 text-sm text-foreground placeholder:text-vexa-tone-8 focus:outline-none focus:ring-2 focus:ring-primary"/>
                </div>
                <div className="flex flex-col gap-y-2">
                  <label className="text-sm font-semibold text-foreground">No Whatsapp</label>
                  <input type="number" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="No Whatsapp" className="w-full rounded-md bg-vexa-tone-14 px-4 py-3 text-sm text-foreground placeholder:text-vexa-tone-8 focus:outline-none focus:ring-2 focus:ring-primary"/>
                </div>
              </FormRibbonSection>
            </VexaGlassCard>
          </form>
        </div>
      </div>

      {/* Rekomendasi Akun (Clean Live Account Card Layout) */}
      {recommendations.length > 0 && (<section className="pt-12 pb-6">
          <RibbonTitle title="Rekomendasi Akun" iconSrc="/__l5e/assets-v1/8fb0c068-907c-4326-a7c0-02dadf2f0e33/64a100a29f52_icon-user.webp"/>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {recommendations.map((rec) => (<Link key={rec.code} href={`/beli-akun/${game}/${rec.slug}`} className="rounded-lg bg-glassy hover-glassy border-2 border-primary p-3 sm:p-4 flex flex-col justify-between group">
                <div>
                  <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-ink/40">
                    <VexaImage src={rec.picture_url} alt={rec.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
                  </div>
                  <h3 className="mt-3 text-xs sm:text-sm font-bold text-foreground line-clamp-2 leading-snug">
                    {rec.title}
                  </h3>
                </div>
                <div className="mt-3 pt-2 border-t border-foreground/15 tabular-nums">
                  {rec.original_price && rec.original_price !== rec.total_price && (<p className="text-[11px] text-foreground/50 line-through">{rec.original_price}</p>)}
                  <p className="text-sm font-extrabold text-brand-orange">{rec.total_price}</p>
                </div>
              </Link>))}
          </div>
        </section>)}

      {/* FAQ Section */}
      {pageMeta.faqs && pageMeta.faqs.length > 0 && (<section id="faq" className="mt-12 md:mt-24">
          <RibbonTitle title="FAQ" iconSrc="/assets/img/e736ee070e40_question.svg"/>
          <div className="grid md:grid-cols-2 grid-cols-1 gap-4 items-start mt-9">
            <h3 className="font-bold text-2xl md:text-5xl leading-[130%]">
              Punya Pertanyaan? <br /> Kami Punya <br />
              <span className="text-brand-orange">Jawabannya</span>
            </h3>
            <FaqAccordion items={pageMeta.faqs}/>
          </div>
        </section>)}

      {/* Sticky Bottom Order Summary Bar */}
      {!confirmModalOpen && (<OrderSummaryBar formId="order-form" itemName={account.title} qty={1} totalAmount={grandTotal} paymentMethod={selectedPayment} iconUrl={account.picture_url}/>)}

      {/* Fullscreen Lightbox */}
      {lightboxUrl && (<div className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/90 backdrop-blur-sm p-4" onClick={() => setLightboxUrl('')}>
          <div className="w-full max-w-4xl vexa-modal-enter" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-end mb-2">
              <VexaControl type="button" onClick={() => setLightboxUrl('')} className="p-2 rounded-full bg-foreground/10 hover:bg-primary text-foreground cursor-pointer">
                <X className="w-5 h-5"/>
              </VexaControl>
            </div>
            <div className="rounded-lg overflow-hidden bg-ink border border-foreground/20">
              <VexaImage src={lightboxUrl} alt={account.title} className="w-full max-h-[80vh] object-contain"/>
            </div>
          </div>
        </div>)}

      {/* Confirm Order Modal */}
      <ConfirmOrderModal open={confirmModalOpen} onClose={() => setConfirmModalOpen(false)} simulatedPaid={simulatedPaid} invoiceId={invoiceId} itemName={account.title} whatsapp={whatsapp} email={email} accountDetails={[['Kode Akun', account.code]]} itemPrice={basePrice} adminFee={adminFee} discountAmount={voucherDiscount} grandTotal={grandTotal} paymentMethodName={selectedPayment.account_name} onConfirmPaid={async () => {
            if (selectedPayment.code === VEXA_CREDITS_METHOD.code) {
                const deducted = await deductSaldo(grandTotal, `Akun ${GAME_NAMES[game]} · ${account.code}`);
                if (!deducted) {
                    setFormError('Saldo Vexa Credits tidak mencukupi.');
                    setConfirmModalOpen(false);
                    return;
                }
            }
            await updateOrderStatus(invoiceId, 'Berhasil · Terkirim Instan');
            setSimulatedPaid(true);
        }}/>
    </div>);
}
