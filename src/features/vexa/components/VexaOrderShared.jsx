import { VexaControl } from './VexaControl';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, CheckCircle2, Copy, X } from 'lucide-react';
import { calculateAdminFee, formatAdminBadge, formatRupiah, VEXA_CREDITS_METHOD, } from '../lib/format';
import { VexaImage } from './VexaImage';
import { Link } from '../lib/router';
import { useAuth } from '../lib/auth';
export const PROMO_CODES = {
    VEXAMURAH: {
        name: 'VEXAMURAH',
        description: 'Potongan langsung Rp 2.000 untuk semua game & akun',
        type: 'nominal',
        value: 2000,
    },
    HEMATML: {
        name: 'HEMATML',
        description: 'Potongan langsung Rp 3.000 spesial transaksi VexaGame',
        type: 'nominal',
        value: 3000,
    },
    HEMATFF: {
        name: 'HEMATFF',
        description: 'Potongan langsung Rp 2.500 spesial transaksi VexaGame',
        type: 'nominal',
        value: 2500,
    },
    VEXA5: {
        name: 'VEXA5',
        description: 'Diskon 5% hingga Rp 10.000 untuk semua metode bayar',
        type: 'percent',
        value: 5,
    },
};
export function GoldStarSvg({ className = 'w-4 h-4' }) {
    return (<svg className={className} viewBox="0 0 56 54" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M54.5725 24.7125L43.3225 34.42L46.75 48.9375C46.9391 49.7256 46.8904 50.552 46.61 51.3124C46.3297 52.0729 45.8302 52.7331 45.1748 53.2099C44.5194 53.6866 43.7374 53.9583 42.9276 53.9909C42.1178 54.0234 41.3165 53.8151 40.625 53.3925L28 45.6225L15.3675 53.3925C14.676 53.8127 13.8757 54.0189 13.0673 53.9852C12.2589 53.9515 11.4785 53.6794 10.8245 53.2031C10.1704 52.7268 9.67191 52.0676 9.39173 51.3085C9.11155 50.5495 9.06223 49.7245 9.24997 48.9375L12.69 34.42L1.43997 24.7125C0.828211 24.1837 0.385779 23.4865 0.167922 22.7078C-0.0499337 21.9292 -0.0335581 21.1036 0.215004 20.3341C0.463566 19.5647 0.933298 18.8856 1.56554 18.3815C2.19778 17.8775 2.96451 17.5709 3.76997 17.5L18.52 16.31L24.21 2.53996C24.518 1.7895 25.0421 1.14758 25.7159 0.695806C26.3896 0.24403 27.1825 0.00280762 27.9937 0.00280762C28.8049 0.00280762 29.5978 0.24403 30.2715 0.695806C30.9453 1.14758 31.4695 1.7895 31.7775 2.53996L37.465 16.31L52.215 17.5C53.022 17.5682 53.791 17.8731 54.4255 18.3765C55.0601 18.8798 55.532 19.5592 55.7821 20.3296C56.0322 21.1 56.0494 21.927 55.8316 22.7071C55.6137 23.4872 55.1705 24.1856 54.5575 24.715L54.5725 24.7125Z"/>
    </svg>);
}
export function VexaGlassCard({ children, className = '', active = false, blur = true, border = true, shadow = true, style, ...rest }) {
    return (<div {...rest} className={`rounded-lg ${border ? 'border-2 border-primary' : ''} ${className}`} style={{
            borderColor: border ? 'var(--primary)' : undefined,
            backgroundImage: active
                ? 'var(--vexa-effect-6)'
                : 'var(--vexa-effect-7)',
            backdropFilter: blur ? 'blur(100px)' : undefined,
            WebkitBackdropFilter: blur ? 'blur(100px)' : undefined,
            boxShadow: shadow ? 'var(--vexa-effect-8)' : undefined,
            ...style,
        }}>
      {children}
    </div>);
}
export function VexaButton({ variant = 'primary', pill = false, className = '', children, style, ...props }) {
    const variantStyles = {
        primary: {
            boxShadow: 'var(--vexa-effect-9)',
            backgroundImage: 'var(--vexa-effect-10)',
        },
        secondary: {
            borderWidth: '2px',
            borderColor: 'var(--primary)',
            borderStyle: 'solid',
            boxShadow: 'var(--vexa-effect-11)',
            backgroundImage: 'var(--vexa-effect-12)',
        },
        'outline-active': {
            borderWidth: '2px',
            borderColor: 'var(--primary)',
            borderStyle: 'solid',
            backgroundImage: 'var(--vexa-effect-13)',
        },
        outline: {
            borderWidth: '2px',
            borderColor: 'var(--primary)',
            borderStyle: 'solid',
            backgroundImage: 'var(--vexa-effect-14)',
        },
    };
    return (<VexaControl {...props} className={`px-4 py-2 cursor-pointer inline-flex shrink-0 text-sm gap-x-2 items-center disabled:opacity-40 disabled:hover:brightness-100 hover:brightness-90 active:brightness-75 transition-all text-foreground ${pill ? '!rounded-full py-1.5' : 'rounded-md'} ${className}`} style={{ ...variantStyles[variant], ...style }}>
      {children}
    </VexaControl>);
}
export function FormRibbonSection({ title, gridClass = 'grid-cols-1', children, }) {
    return (<div className="pb-9">
      <div className="rounded-md flex items-center bg-no-repeat bg-[length:100%_100%] bg-right-top w-[calc(100%+40px)] lg:w-[calc(100%+48px)] h-12 pl-4 lg:pl-10 mb-5 relative -left-8 lg:-left-12" style={{ backgroundImage: 'url(/__l5e/assets-v1/50728fea-5a34-4725-b09c-0350d034ea5b/861e9a0dc224_ribbon-banner.webp)' }}>
        <p className="font-extrabold text-sm text-foreground">{title}</p>
      </div>
      <div className={`grid gap-x-9 gap-y-6 ${gridClass}`}>{children}</div>
    </div>);
}
const LIVE_RATING_BARS = [
    { rating: 5, count: 38, total: 48 },
    { rating: 4, count: 2, total: 48 },
    { rating: 3, count: 1, total: 48 },
    { rating: 2, count: 0, total: 48 },
    { rating: 1, count: 0, total: 48 },
];
export function ReviewSection({ withTitle = false, rating = 4.9, }) {
    return (<div id="ulasan" className="rounded-lg p-6">
      {withTitle && (<>
          <h2 className="text-xl font-extrabold text-foreground">Ulasan</h2>
          <div className="flex gap-x-8 pt-8 pb-12 items-center">
            <GoldStarSvg className="fill-vexa-tone-30 w-11 h-11"/>
            <p className="text-3xl font-semibold text-foreground tabular-nums">
              <span>{rating}</span>
              <span className="text-2xl"> / 5.0</span>
            </p>
          </div>
        </>)}
      <p className="text-neutral-200 text-sm">Detail Ulasan</p>
      <div className="flex flex-col gap-y-2 pt-5">
        {LIVE_RATING_BARS.map((row) => (<div key={row.rating} className="flex items-center text-sm tabular-nums">
            <GoldStarSvg className="fill-vexa-tone-30 h-[14px] w-[15px] shrink-0"/>
            <span className="ml-1 inline-block">{row.rating}</span>
            <div className="relative ml-4 h-[6px] flex-grow rounded bg-foreground/25 overflow-hidden">
              <div className="h-full rounded" style={{
                width: `${(row.count / row.total) * 100}%`,
                backgroundImage: 'var(--vexa-effect-15)',
            }}/>
            </div>
          </div>))}
      </div>
      <p className="py-6 text-xs leading-6 text-foreground/90">
        Apakah kamu menyukai produk ini? Beri tahu kami dan calon pembeli lainnya tentang pengalamanmu.
      </p>
    </div>);
}
export function ProductDescriptionSection({ description }) {
    const contentRef = useRef(null);
    const [expanded, setExpanded] = useState(false);
    const [canExpand, setCanExpand] = useState(false);
    useEffect(() => {
        const el = contentRef.current;
        if (!el)
            return;
        const check = () => setCanExpand(el.scrollHeight > 426);
        check();
        const ro = new ResizeObserver(check);
        ro.observe(el);
        return () => ro.disconnect();
    }, [description]);
    if (!description)
        return null;
    return (<VexaGlassCard blur border shadow>
      <div className={`min-h-[490px] relative p-8 overflow-hidden ${expanded ? 'h-auto' : 'max-h-[490px]'}`}>
        <div ref={contentRef} id="blog-content-body" className="text-xs sm:text-sm text-foreground/90 vexa-rich-text" dangerouslySetInnerHTML={{ __html: description }}/>
      </div>
      {canExpand && (<div className="pt-6 pb-14 flex items-center justify-center">
          {expanded ? (<VexaButton type="button" variant="secondary" onClick={() => setExpanded(false)}>
              Sembunyikan
            </VexaButton>) : (<VexaButton type="button" variant="primary" onClick={() => setExpanded(true)}>
              Baca Selengkapnya
            </VexaButton>)}
        </div>)}
    </VexaGlassCard>);
}
export function VoucherFormItem({ voucherCode, appliedVoucherCode, discountAmount, error, onVoucherCodeChange, onApplyVoucherCode, onSelectAvailableVoucher, onCancelVoucherCode, }) {
    const [showList, setShowList] = useState(false);
    const availableList = Object.values(PROMO_CODES);
    return (<div className="space-y-3">
      {appliedVoucherCode ? (<div className="flex items-center justify-between bg-success-500/20 border border-success-500 rounded-lg p-3">
          <div className="flex items-center gap-2">
            <span className="text-success-400 font-semibold">{appliedVoucherCode}</span>
            {discountAmount > 0 && (<span className="text-success-400 text-sm tabular-nums">
                (-{formatRupiah(discountAmount)})
              </span>)}
          </div>
          <VexaControl type="button" onClick={onCancelVoucherCode} className="text-danger-400 text-sm hover:underline cursor-pointer">
            Batal
          </VexaControl>
        </div>) : (<div className="flex gap-2">
          <input type="text" value={voucherCode} onChange={(e) => onVoucherCodeChange(e.target.value)} placeholder="Masukkan kode voucher" className="flex-grow rounded-md bg-vexa-tone-14 px-4 py-3 text-sm text-foreground placeholder:text-vexa-tone-8 focus:outline-none focus:ring-2 focus:ring-primary uppercase"/>
          <VexaButton type="button" variant="secondary" onClick={onApplyVoucherCode} disabled={!voucherCode.trim()}>
            Pakai
          </VexaButton>
        </div>)}

      {error && <p className="text-xs text-danger-400 font-medium">{error}</p>}

      {availableList.length > 0 && (<div>
          <VexaControl type="button" className="text-sm text-brand-orange hover:underline cursor-pointer" onClick={() => setShowList((v) => !v)}>
            {showList ? 'Sembunyikan' : 'Lihat'} voucher tersedia ({availableList.length})
          </VexaControl>
          {showList && (<div className="mt-2 space-y-2">
              {availableList.map((v) => (<div key={v.name} className="flex items-center justify-between bg-vexa-tone-31 rounded-lg p-3 gap-3">
                  <div>
                    <p className="font-semibold text-sm text-foreground">{v.name}</p>
                    <p className="text-xs text-foreground/60">{v.description}</p>
                  </div>
                  <VexaButton type="button" variant="secondary" onClick={() => {
                        onSelectAvailableVoucher(v.name);
                        setShowList(false);
                    }} className="text-xs px-2 py-1">
                    Pilih
                  </VexaButton>
                </div>))}
            </div>)}
        </div>)}

      <div className="col-span-full">
        <a href="https://whatsapp.com/channel/0029Vb6Inhi59PwIRiX1nf2H" target="_blank" rel="noopener noreferrer" className="block w-full">
          <VexaButton type="button" variant="secondary" className="w-full justify-center items-center text-center">
            <span>Join Whatsapp Channel untuk mendapatkan kode promo lainnya</span>
          </VexaButton>
        </a>
      </div>
    </div>);
}
function RadioUnchecked() {
    return (<svg className="stroke-foreground" width="21" height="22" viewBox="0 0 21 22" fill="none">
      <circle cx="10.5" cy="11" r="9.5" stroke="white" strokeOpacity="0.44" strokeWidth="2"/>
    </svg>);
}
function RadioChecked() {
    return (<svg width="21" height="21" viewBox="0 0 21 21" fill="none">
      <circle cx="10.5" cy="10.5" r="9" stroke="var(--vexa-tone-32)" strokeWidth="3"/>
      <circle cx="10.5" cy="10.5" r="4.5" fill="var(--brand-hot)"/>
    </svg>);
}
function AccordionChevron({ open }) {
    return (<svg className={`stroke-foreground stroke-2 transition-transform ${open ? '' : 'rotate-90'}`} width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M16.25 12.5L10 6.25L3.75 12.5" stroke="white" strokeWidth="1.9703" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
export function PaymentMethodAccordion({ paymentMethods, selectedPayment, paymentAmount, onSelectPayment, showVexaCredits = true, }) {
    const { user } = useAuth();
    const groupedPayments = useMemo(() => {
        const groups = {};
        for (const pm of paymentMethods) {
            if (!groups[pm.category])
                groups[pm.category] = [];
            groups[pm.category].push(pm);
        }
        return groups;
    }, [paymentMethods]);
    const categories = Object.keys(groupedPayments);
    const firstCat = categories[0] || '';
    const [openMap, setOpenMap] = useState({});
    const vexaActive = selectedPayment.code === VEXA_CREDITS_METHOD.code;
    const enoughSaldo = user ? user.current_saldo >= paymentAmount : false;
    return (<div className="flex flex-col gap-y-7">
      {showVexaCredits && (<VexaGlassCard blur={false} border shadow={false} className="relative cursor-pointer rounded-md px-6 py-5" onClick={() => {
                if (user && enoughSaldo)
                    onSelectPayment(VEXA_CREDITS_METHOD);
            }}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex-none">
                {vexaActive ? <RadioChecked /> : <RadioUnchecked />}
              </div>
              <VexaImage src={VEXA_CREDITS_METHOD.picture_url} alt="Vexa Credits" className="w-10 h-10 object-contain shrink-0"/>
              <div>
                <p className="font-extrabold text-sm text-foreground">Vexa Credits</p>
                {user ? (<p className="text-xs text-foreground/75 tabular-nums">
                    Saldo Anda: <strong className="text-foreground">{formatRupiah(user.current_saldo)}</strong>
                    {paymentAmount > 0 && !enoughSaldo && (<>
                        <span className="text-vexa-tone-33 ml-1.5">(Saldo tidak mencukupi)</span>{' '}
                        <Link href="/dashboard/deposit" onClick={(e) => e.stopPropagation()} className="text-brand-orange underline font-semibold ml-1">
                          + Deposit
                        </Link>
                      </>)}
                  </p>) : (<p className="text-xs text-neutral-300">
                    Untuk menggunakan metode pembayaran ini, Kamu perlu login terlebih dahulu.
                  </p>)}
              </div>
            </div>

            {user ? (<div className="sm:text-right shrink-0 tabular-nums">
                {paymentAmount > 0 && (<p className="text-sm font-extrabold text-foreground">{formatRupiah(paymentAmount)}</p>)}
                <p className="text-[10px] font-semibold text-success-rich-400">Tanpa Biaya Admin</p>
              </div>) : (<Link href="/login" onClick={(e) => e.stopPropagation()} className="shrink-0">
                <VexaButton type="button" variant="primary" className="text-xs px-4 py-1.5">
                  Login
                </VexaButton>
              </Link>)}
          </div>
        </VexaGlassCard>)}

      {categories.map((cat) => {
            const isOpen = openMap[cat] ?? cat === firstCat;
            const items = groupedPayments[cat] || [];
            return (<VexaGlassCard key={cat} blur={false} border shadow={false} className={`${isOpen ? 'pb-11' : 'pb-6'} relative cursor-pointer rounded-md px-6 pt-6`} onClick={() => {
                    if (!isOpen)
                        setOpenMap((prev) => ({ ...prev, [cat]: true }));
                }}>
            <VexaControl type="button" aria-expanded={isOpen} className="w-full flex items-center justify-between text-left cursor-pointer" onClick={(e) => {
                    e.stopPropagation();
                    setOpenMap((prev) => ({ ...prev, [cat]: !(prev[cat] ?? cat === firstCat) }));
                }}>
              <p className="text-base font-medium capitalize text-foreground">{cat}</p>
              <div aria-label="Toggle section">
                <AccordionChevron open={isOpen}/>
              </div>
            </VexaControl>

            <div className={`duration-200 ease-in-out grid transition-[grid-template-rows] ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className={`overflow-hidden transition-[margin] duration-200 grid gap-y-7 ${isOpen ? 'mt-5' : ''}`}>
                {items.map((pm) => {
                    const active = selectedPayment.id === pm.id;
                    const fee = calculateAdminFee(paymentAmount, pm);
                    const total = paymentAmount + fee;
                    const belowMin = paymentAmount > 0 && pm.min_trx > 0 && paymentAmount < pm.min_trx;
                    return (<VexaControl key={pm.id} type="button" aria-pressed={active} aria-label={pm.account_name} onClick={(e) => {
                            e.stopPropagation();
                            onSelectPayment(pm);
                        }} className={`w-full text-left flex sm:items-center rounded-md gap-3 transition-opacity focus:outline-none cursor-pointer ${belowMin ? 'opacity-65' : ''}`}>
                      <div className="flex-none pt-2 sm:p-0">
                        {active ? <RadioChecked /> : <RadioUnchecked />}
                      </div>
                      <div className="grow flex flex-col justify-between sm:flex-row gap-3">
                        <div className="flex items-center gap-3">
                          <VexaImage src={pm.picture_url} alt={pm.account_name} fallbackLabel={pm.account_name} className="w-[90px] h-10 object-contain shrink-0"/>
                          <div>
                            <strong className="font-extrabold text-sm text-foreground block">
                              {pm.account_name}
                            </strong>
                            {belowMin && (<span className="text-[10px] text-warning-300 tabular-nums">
                                Minimal transaksi {formatRupiah(pm.min_trx)}
                              </span>)}
                          </div>
                        </div>
                        <div className="sm:text-right tabular-nums">
                          {paymentAmount > 0 && (<p className="text-sm font-extrabold text-foreground">
                              {formatRupiah(total)}
                            </p>)}
                          <p className="font-semibold">
                            <span className="text-[10px] font-semibold text-vexa-tone-33">
                              {pm.admin_fee > 0
                            ? `+Admin ${formatAdminBadge(pm)}`
                            : 'Tanpa Biaya Admin'}
                            </span>
                          </p>
                        </div>
                      </div>
                    </VexaControl>);
                })}
              </div>
            </div>
          </VexaGlassCard>);
        })}
    </div>);
}
function WalletOrderSvg() {
    return (<svg className="fill-foreground w-5 h-5 shrink-0" viewBox="0 0 28 28" fill="none">
      <path d="M23.625 4.375H4.375C3.91087 4.375 3.46575 4.55937 3.13756 4.88756C2.80937 5.21575 2.625 5.66087 2.625 6.125V21.875C2.625 22.3391 2.80937 22.7842 3.13756 23.1124C3.46575 23.4406 3.91087 23.625 4.375 23.625H23.625C24.0891 23.625 24.5342 23.4406 24.8624 23.1124C25.1906 22.7842 25.375 22.3391 25.375 21.875V6.125C25.375 5.66087 25.1906 5.21575 24.8624 4.88756C24.5342 4.55937 24.0891 4.375 23.625 4.375ZM14 17.5C12.6081 17.4986 11.2735 16.945 10.2893 15.9607C9.30504 14.9765 8.75145 13.6419 8.75 12.25C8.75 12.0179 8.84219 11.7954 9.00628 11.6313C9.17038 11.4672 9.39294 11.375 9.625 11.375C9.85706 11.375 10.0796 11.4672 10.2437 11.6313C10.4078 11.7954 10.5 12.0179 10.5 12.25C10.5 13.1783 10.8687 14.0685 11.5251 14.7249C12.1815 15.3813 13.0717 15.75 14 15.75C14.9283 15.75 15.8185 15.3813 16.4749 14.7249C17.1313 14.0685 17.5 13.1783 17.5 12.25C17.5 12.0179 17.5922 11.7954 17.7563 11.6313C17.9204 11.4672 18.1429 11.375 18.375 11.375C18.6071 11.375 18.8296 11.4672 18.9937 11.6313C19.1578 11.7954 19.25 12.0179 19.25 12.25C19.2486 13.6419 18.695 14.9765 17.7107 15.9607C16.7265 16.945 15.3919 17.4986 14 17.5ZM4.375 7.875V6.125H23.625V7.875H4.375Z"/>
    </svg>);
}
export function OrderSummaryBar({ formId, itemName, qty = 1, totalAmount, paymentMethod, iconUrl, disabled = false, }) {
    return (<div id="topup-summary" className="fixed bottom-0 left-0 w-full z-40 py-2 md:py-4 px-2 md:px-4 lg:px-8">
      <div className="relative flex flex-col lg:flex-row justify-between gap-x-8 md:gap-y-6 gap-y-3 border-2 border-primary rounded-lg px-5 sm:px-8 lg:pt-12 lg:pb-5 pt-10 pb-3 bg-center bg-no-repeat bg-cover" style={{
            backdropFilter: 'blur(100px)',
            WebkitBackdropFilter: 'blur(100px)',
            boxShadow: 'var(--vexa-effect-16)',
            backgroundImage: 'url(/__l5e/assets-v1/d29a457d-0154-478d-b72e-80bfb8910b1e/e22a0c1e094c_order-summary-bg.webp)',
        }}>
        {/* Top Ribbon Overlay + Mascot inside Summary Card */}
        <div className="pointer-events-none absolute top-0 left-0 right-0 flex justify-between h-10 lg:h-12 items-center px-5 sm:px-10 lg:px-12">
          <VexaImage src="/assets/img/7b5062e2dc20_princess-chara-7b-1.png" alt="princess-chara" className="w-[90px] h-auto absolute -top-[105px] left-3 hidden lg:block"/>
          <span className="text-xs sm:text-sm font-extrabold text-foreground">Ringkasan Pesanan</span>
          {paymentMethod && (<div className="text-xs sm:text-sm text-foreground">
              <span className="hidden lg:inline">Metode Pembayaran: </span>
              <span className="font-bold">{paymentMethod.account_name}</span>
            </div>)}
        </div>

        <div className="flex gap-x-4 sm:gap-x-6 items-center">
          {iconUrl && (<VexaImage src={iconUrl} alt={itemName} className="hidden sm:block w-12 h-12 rounded-md object-contain shrink-0"/>)}
          <div className="flex grow flex-col gap-y-1 min-w-0">
            <p className="text-sm lg:text-lg font-medium text-foreground truncate">
              <span className="lg:hidden font-bold">{qty} x </span>
              <span>{itemName}</span>
            </p>
            <p className="hidden lg:block text-sm text-foreground/85">
              Jumlah Pembelian: x {qty}
            </p>
            <p className="lg:hidden text-base text-foreground tabular-nums">
              <span>Total: </span>
              <span className="font-bold">{formatRupiah(totalAmount)}</span>
            </p>
          </div>
        </div>

        <div className="shrink-0 flex flex-col lg:flex-row gap-4 lg:gap-7 items-center">
          <div className="hidden lg:flex grow flex-col justify-between gap-y-1 text-right xl:flex-none xl:justify-start tabular-nums">
            <p className="text-lg text-foreground">
              <span>Total: </span>
              <span className="font-bold">{formatRupiah(totalAmount)}</span>
            </p>
          </div>
          <VexaButton type="submit" form={formId} disabled={disabled} variant="primary" className="justify-center w-full lg:w-auto md:text-sm text-xs md:py-2.5 py-2 font-bold">
            <WalletOrderSvg />
            <span>Order Sekarang</span>
          </VexaButton>
        </div>
      </div>
    </div>);
}
export function ConfirmOrderModal({ open, onClose, onConfirmPaid, simulatedPaid, invoiceId, itemName, whatsapp, email, accountDetails, itemPrice, adminFee, discountAmount, grandTotal, paymentMethodName, }) {
    const { user, loginWithGoogle } = useAuth();
    const [agreeTerms, setAgreeTerms] = useState(true);
    const [copiedCode, setCopiedCode] = useState(false);
    const [processing, setProcessing] = useState(false);
    if (!open)
        return null;
    const handleCopy = (txt) => {
        navigator.clipboard?.writeText(txt);
        setCopiedCode(true);
        setTimeout(() => setCopiedCode(false), 1800);
    };
    const handleConfirmClick = async () => {
        setProcessing(true);
        try {
            await onConfirmPaid();
        }
        finally {
            setProcessing(false);
        }
    };
    return (<div className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border-2 border-primary bg-vexa-tone-6 p-5 sm:p-6 shadow-2xl vexa-modal-enter">
        <div className="flex items-center justify-between pb-3 border-b border-foreground/15">
          <h3 className="text-lg font-extrabold text-foreground">Ringkasan Order</h3>
          <VexaControl type="button" disabled={processing} onClick={onClose} className="p-1.5 rounded-lg hover:bg-foreground/10 cursor-pointer text-foreground disabled:opacity-40">
            <X className="w-5 h-5"/>
          </VexaControl>
        </div>

        {simulatedPaid ? (<div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-success-rich-500/20 border-2 border-success-rich-400 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-success-rich-400"/>
            </div>
            <div>
              <h4 className="text-xl font-extrabold text-foreground">Pembayaran Terkonfirmasi!</h4>
              <p className="text-xs sm:text-sm text-foreground/75 mt-1">
                Pesanan <strong>{itemName}</strong> sedang diproses otomatis.
              </p>
            </div>
            <div className="rounded-lg bg-ink/40 border border-foreground/15 p-4 text-xs text-left space-y-1.5 tabular-nums">
              <div className="flex justify-between">
                <span className="text-foreground/60">No. Invoice</span>
                <span className="font-mono font-bold">{invoiceId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground/60">Status</span>
                <span className="text-success-rich-400 font-bold">Sukses · Instan</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground/60">Notifikasi WA</span>
                <span>{whatsapp}</span>
              </div>
            </div>
            {!user && (<p className="text-[11px] text-warning-300/90">
                Mode Tamu: pesanan tersimpan di Cloud dan hanya dapat dibuka dari browser ini.
              </p>)}
            <div className="flex gap-2.5">
              <Link href="/order" className="flex-1 py-2.5 rounded-md border border-foreground/25 text-xs sm:text-sm font-semibold hover:bg-foreground/10 text-center">
                Cek Pesanan
              </Link>
              <VexaButton type="button" variant="primary" onClick={onClose} className="flex-1 justify-center">
                Selesai
              </VexaButton>
            </div>
          </div>) : (<div className="mt-4 space-y-5">
            {!user && (<div className="rounded-lg bg-warning-500/15 border border-warning-400/40 p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
                <span className="text-warning-100">
                  Masuk dengan Google agar invoice langsung masuk ke server Admin?
                </span>
                <VexaControl type="button" onClick={() => loginWithGoogle()} className="shrink-0 font-bold text-brand-orange underline cursor-pointer">
                  Masuk Google
                </VexaControl>
              </div>)}

            <ul className="flex flex-col gap-y-4 text-sm tabular-nums">
              <li className="flex items-center justify-between gap-x-4">
                <p className="font-semibold text-foreground">Item</p>
                <p className="max-w-[60%] text-right text-foreground/90">{itemName}</p>
              </li>
              <li className="flex items-center justify-between gap-x-4">
                <p className="font-semibold text-foreground">No Whatsapp</p>
                <p className="max-w-[60%] text-right text-foreground/90">{whatsapp}</p>
              </li>
              {email && (<li className="flex items-center justify-between gap-x-4">
                  <p className="font-semibold text-foreground">Email</p>
                  <p className="max-w-[60%] text-right text-foreground/90">{email}</p>
                </li>)}
              {accountDetails.map(([label, val]) => (<li key={label} className="flex items-center justify-between gap-x-4">
                  <p className="font-semibold text-foreground">{label}</p>
                  <p className="max-w-[60%] text-right text-foreground/90">{val}</p>
                </li>))}
              <li className="border-t border-foreground/15 pt-1"/>
              <li className="flex items-center justify-between gap-x-4">
                <p className="font-semibold text-foreground">Harga Item</p>
                <p className="text-right text-foreground/90">{formatRupiah(itemPrice)}</p>
              </li>
              {adminFee > 0 && (<li className="flex items-center justify-between gap-x-4">
                  <p className="font-semibold text-foreground">Biaya Admin</p>
                  <p className="text-right text-danger-400">{formatRupiah(adminFee)}</p>
                </li>)}
              {discountAmount > 0 && (<li className="flex items-center justify-between gap-x-4">
                  <p className="font-semibold text-foreground">Potongan</p>
                  <p className="text-right text-success-rich-400">-{formatRupiah(discountAmount)}</p>
                </li>)}
              <li className="flex items-center justify-between gap-x-4">
                <p className="font-semibold text-foreground">Total Pembayaran</p>
                <p className="text-right font-bold text-foreground">{formatRupiah(grandTotal)}</p>
              </li>
              <li className="flex items-center justify-between gap-x-4">
                <p className="font-semibold text-foreground">Metode Pembayaran</p>
                <p className="max-w-[60%] text-right text-foreground/90">{paymentMethodName}</p>
              </li>

              <li className="rounded-lg bg-foreground/5 border border-primary/50 p-3.5 text-center space-y-1.5">
                {paymentMethodName === VEXA_CREDITS_METHOD.account_name ? (<p className="text-xs text-foreground/85">
                    Pembayaran instan menggunakan saldo <strong className="text-brand-orange">Vexa Credits</strong> · Invoice{' '}
                    <span className="font-mono font-bold text-foreground">{invoiceId}</span>
                  </p>) : (<>
                    <p className="text-[11px] text-foreground/75">
                      Kode Pembayaran Simulasi ({paymentMethodName}) · {invoiceId}
                    </p>
                    <div className="flex items-center justify-center gap-2">
                      <span className="font-mono text-sm sm:text-base font-extrabold tracking-wider text-foreground">
                        8808123490127741
                      </span>
                      <VexaControl type="button" onClick={() => handleCopy('8808123490127741')} className="p-1 rounded bg-foreground/10 hover:bg-foreground/20 cursor-pointer" aria-label="Salin kode">
                        {copiedCode ? <Check className="w-3.5 h-3.5 text-success-rich-400"/> : <Copy className="w-3.5 h-3.5"/>}
                      </VexaControl>
                    </div>
                  </>)}
              </li>

              <li className="flex items-start gap-3">
                <input id="agreeTerms" type="checkbox" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)} className="mt-0.5 w-4 h-4 accent-[var(--brand-orange)] cursor-pointer"/>
                <label htmlFor="agreeTerms" className="text-xs leading-relaxed text-foreground/90 cursor-pointer">
                  Dengan melanjutkan transaksi ini, saya telah menyetujui{' '}
                  <Link href="/page/syarat-dan-ketentuan" className="underline font-semibold">
                    Syarat &amp; Ketentuan
                  </Link>{' '}
                  yang berlaku.
                </label>
              </li>
            </ul>

            <div className="flex gap-3 pt-2">
              <VexaButton type="button" disabled={processing} variant="outline" onClick={onClose} className="flex-1 justify-center">
                Tutup
              </VexaButton>
              <VexaButton type="button" variant="primary" disabled={!agreeTerms || processing} onClick={handleConfirmClick} className="flex-1 justify-center font-bold">
                {processing ? 'Memproses...' : 'Beli Sekarang'}
              </VexaButton>
            </div>
          </div>)}
      </div>
    </div>);
}
