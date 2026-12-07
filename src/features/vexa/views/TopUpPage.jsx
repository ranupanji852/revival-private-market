import { VexaControl } from '../components/VexaControl';
import React, { useEffect, useMemo, useState } from 'react';
import { HelpCircle, ChevronRight, X, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { getAllCatalogProducts, getCatalogProduct, resolveProductHref, useCatalogVersion, } from '../data/catalog';
import { TOPUP_DATA } from '../data/topupData';
import { Link, useRouter } from '../lib/router';
import { calculateAdminFee, formatRupiah, VEXA_CREDITS_METHOD } from '../lib/format';
import { VexaImage } from '../components/VexaImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { RibbonTitle } from '../components/RibbonTitle';
import { saveOrder, updateOrderStatus } from '../lib/orders';
import { sanitizeOrderId } from '../lib/validation';
import { useAuth } from '../lib/auth';
import { initialProductItem, formatProductOrderCount } from '../lib/product-detail';
import { ConfirmOrderModal, FormRibbonSection, OrderSummaryBar, PaymentMethodAccordion, PROMO_CODES, ProductDescriptionSection, ReviewSection, VexaButton, VexaGlassCard, VoucherFormItem, } from '../components/VexaOrderShared';
function WhiteStarSvg({ className = 'fill-foreground w-4 h-4' }) {
    return (<svg className={className} viewBox="0 0 56 54" fill="none">
      <path d="M54.5725 24.7125L43.3225 34.42L46.75 48.9375C46.9391 49.7256 46.8904 50.552 46.61 51.3124C46.3297 52.0729 45.8302 52.7331 45.1748 53.2099C44.5194 53.6866 43.7374 53.9583 42.9276 53.9909C42.1178 54.0234 41.3165 53.8151 40.625 53.3925L28 45.6225L15.3675 53.3925C14.676 53.8127 13.8757 54.0189 13.0673 53.9852C12.2589 53.9515 11.4785 53.6794 10.8245 53.2031C10.1704 52.7268 9.67191 52.0676 9.39173 51.3085C9.11155 50.5495 9.06223 49.7245 9.24997 48.9375L12.69 34.42L1.43997 24.7125C0.828211 24.1837 0.385779 23.4865 0.167922 22.7078C-0.0499337 21.9292 -0.0335581 21.1036 0.215004 20.3341C0.463566 19.5647 0.933298 18.8856 1.56554 18.3815C2.19778 17.8775 2.96451 17.5709 3.76997 17.5L18.52 16.31L24.21 2.53996C24.518 1.7895 25.0421 1.14758 25.7159 0.695806C26.3896 0.24403 27.1825 0.00280762 27.9937 0.00280762C28.8049 0.00280762 29.5978 0.24403 30.2715 0.695806C30.9453 1.14758 31.4695 1.7895 31.7775 2.53996L37.465 16.31L52.215 17.5C53.022 17.5682 53.791 17.8731 54.4255 18.3765C55.0601 18.8798 55.532 19.5592 55.7821 20.3296C56.0322 21.1 56.0494 21.927 55.8316 22.7071C55.6137 23.4872 55.1705 24.1856 54.5575 24.715L54.5725 24.7125Z"/>
    </svg>);
}
function PackageSvg({ className = 'fill-foreground w-4 h-4' }) {
    return (<svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M17.4344 5.34482L16.1844 2.84482C16.1324 2.74099 16.0526 2.65368 15.9538 2.59268C15.855 2.53169 15.7411 2.49943 15.625 2.49951H4.375C4.25889 2.49943 4.14505 2.53169 4.04625 2.59268C3.94744 2.65368 3.86758 2.74099 3.81562 2.84482L2.56563 5.34482C2.52254 5.43177 2.50009 5.52748 2.5 5.62451V16.2495C2.5 16.581 2.6317 16.899 2.86612 17.1334C3.10054 17.3678 3.41848 17.4995 3.75 17.4995H16.25C16.5815 17.4995 16.8995 17.3678 17.1339 17.1334C17.3683 16.899 17.5 16.581 17.5 16.2495V5.62451C17.4999 5.52748 17.4775 5.43177 17.4344 5.34482ZM12.9422 12.3167L10.4422 14.8167C10.3841 14.8748 10.3152 14.9209 10.2393 14.9524C10.1635 14.9838 10.0821 15 10 15C9.91786 15 9.83654 14.9838 9.76066 14.9524C9.68479 14.9209 9.61586 14.8748 9.55781 14.8167L7.05781 12.3167C6.94054 12.1994 6.87465 12.0404 6.87465 11.8745C6.87465 11.7087 6.94054 11.5496 7.05781 11.4323C7.17509 11.315 7.33415 11.2492 7.5 11.2492C7.66585 11.2492 7.82491 11.315 7.94219 11.4323L9.375 12.8659V8.12451C9.375 7.95875 9.44085 7.79978 9.55806 7.68257C9.67527 7.56536 9.83424 7.49951 10 7.49951C10.1658 7.49951 10.3247 7.56536 10.4419 7.68257C10.5592 7.79978 10.625 7.95875 10.625 8.12451V12.8659L12.0578 11.4323C12.1751 11.315 12.3341 11.2492 12.5 11.2492C12.6659 11.2492 12.8249 11.315 12.9422 11.4323C13.0595 11.5496 13.1253 11.7087 13.1253 11.8745C13.1253 12.0404 13.0595 12.1994 12.9422 12.3167ZM4.13594 4.99951L4.76094 3.74951H15.2391L15.8641 4.99951H4.13594Z"/>
    </svg>);
}
function ShieldCheckSvg({ className = 'fill-foreground w-4 h-4' }) {
    return (<svg className={className} width="21" height="20" viewBox="0 0 21 20" fill="none">
      <path d="M16.75 3.12451H4.25C3.91848 3.12451 3.60054 3.25621 3.36612 3.49063C3.1317 3.72505 3 4.04299 3 4.37451V8.74951C3 12.8683 4.99375 15.3644 6.66641 16.7331C8.46797 18.2065 10.2602 18.7065 10.3383 18.7276C10.4457 18.7569 10.559 18.7569 10.6664 18.7276C10.7445 18.7065 12.5344 18.2065 14.3383 16.7331C16.0062 15.3644 18 12.8683 18 8.74951V4.37451C18 4.04299 17.8683 3.72505 17.6339 3.49063C17.3995 3.25621 17.0815 3.12451 16.75 3.12451ZM14.0687 8.5667L9.69375 12.9417C9.6357 12.9998 9.56677 13.0459 9.4909 13.0774C9.41503 13.1088 9.3337 13.125 9.25156 13.125C9.16943 13.125 9.0881 13.1088 9.01222 13.0774C8.93635 13.0459 8.86742 12.9998 8.80937 12.9417L6.93437 11.0667C6.8171 10.9494 6.75121 10.7904 6.75121 10.6245C6.75121 10.4587 6.8171 10.2996 6.93437 10.1823C7.05165 10.065 7.21071 9.99916 7.37656 9.99916C7.54241 9.99916 7.70147 10.065 7.81875 10.1823L9.25 11.6159L13.1828 7.68232C13.2409 7.62425 13.3098 7.57819 13.3857 7.54677C13.4616 7.51534 13.5429 7.49916 13.625 7.49916C13.7071 7.49916 13.7884 7.51534 13.8643 7.54677C13.9402 7.57819 14.0091 7.62425 14.0672 7.68232C14.1253 7.74039 14.1713 7.80933 14.2027 7.8852C14.2342 7.96107 14.2503 8.04239 14.2503 8.12451C14.2503 8.20663 14.2342 8.28795 14.2027 8.36382C14.1713 8.43969 14.1253 8.50863 14.0672 8.5667H14.0687Z"/>
    </svg>);
}
function ProductHeaderBlock({ name, subTitle, pictureUrl, rating, orderCount, className = '', }) {
    return (<div className={`py-10 px-4 sm:pl-8 sm:pb-20 lg:pb-10 ${className}`}>
      <div className="flex flex-col sm:flex-row items-center md:items-end gap-20 lg:gap-6">
        <div className="shrink relative sm:self-start">
          <VexaImage src="/assets/img/e60ed400b3ca_product-mask.webp" alt="product mask" className="absolute -bottom-16 h-auto w-[90px] pointer-events-none"/>
          <VexaImage src={pictureUrl} alt={name} className="relative w-[90px] h-[90px] border-2 border-primary rounded-md object-cover shadow-[0px_2.76px_11.02px_0px_#FFFFFF4D_inset]"/>
          <VexaImage src="/assets/img/98a2d0f84fdd_product-overlay.webp" alt="product overlay" className="absolute top-1 w-[90px] h-auto pointer-events-none"/>
        </div>
        <div className="text-center sm:text-left flex flex-col gap-2 grow sm:pl-4">
          <h2 className="grow font-extrabold text-xl sm:text-2xl leading-8 text-foreground">{name}</h2>
          <p className="text-xs text-neutral-300 font-medium">
            {subTitle || `Jaminan Top Up ${name} Paling Murah Se-Indonesia!`}
          </p>
          <div className="w-full justify-around hidden sm:flex gap-2 mt-3">
            <div className="flex flex-col items-center">
              <WhiteStarSvg />
              <div className="pt-3 text-center tabular-nums">
                <span className="text-xs lg:text-sm font-semibold">{rating || '4.9'}</span>
                <span className="text-[10px] lg:text-xs font-semibold"> / 5.0</span>
              </div>
            </div>
            <div className="border-l border-foreground/30"/>
            <div className="flex flex-col items-center">
              <PackageSvg />
              <div className="pt-3 text-center">
                <span className="text-[10px]">{formatProductOrderCount(orderCount)}</span>
              </div>
            </div>
            <div className="border-l border-foreground/30"/>
            <div className="flex flex-col items-center">
              <ShieldCheckSvg />
              <div className="pt-3 text-center">
                <span className="text-[10px]">100% Terpercaya</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile < sm stats strip */}
      <div className="w-full justify-around flex pt-10 sm:hidden">
        <div className="flex flex-col items-center">
          <WhiteStarSvg />
          <div className="pt-3 text-center tabular-nums">
            <span className="text-xs font-semibold">{rating || '4.9'}</span>
            <span className="text-[10px] font-semibold"> / 5.0</span>
          </div>
        </div>
        <div className="border-l border-foreground/30"/>
        <div className="flex flex-col items-center">
          <PackageSvg />
          <div className="pt-3 text-center">
            <span className="text-[10px]">{formatProductOrderCount(orderCount)}</span>
          </div>
        </div>
        <div className="border-l border-foreground/30"/>
        <div className="flex flex-col items-center">
          <ShieldCheckSvg />
          <div className="pt-3 text-center">
            <span className="text-[10px]">100% Terpercaya</span>
          </div>
        </div>
      </div>
    </div>);
}
function isFieldOptional(field) {
    const n = field.name.toLowerCase();
    return (n === 'note' ||
        n === 'note_2' ||
        n === 'note_3' ||
        n.includes('opsional') ||
        field.label.toLowerCase().includes('opsional'));
}
export function TopUpPage({ slug }) {
    const { search, navigate } = useRouter();
    const { user, deductSaldo } = useAuth();
    const catalogVersion = useCatalogVersion();
    const productData = useMemo(() => {
        void catalogVersion;
        return getCatalogProduct(slug);
    }, [slug, catalogVersion]);
    const isML = slug === 'mobile-legends';
    const isFF = slug === 'free-fire';
    const [formValues, setFormValues] = useState({});
    const [showSecrets, setShowSecrets] = useState({});
    const [helpModalOpen, setHelpModalOpen] = useState(false);
    const [activeCategoryId, setActiveCategoryId] = useState(undefined);
    const [selectedItem, setSelectedItem] = useState(null);
    const [qty, setQty] = useState(1);
    useEffect(() => {
        if (slug.endsWith('-akun')) {
            navigate(resolveProductHref(slug));
            return;
        }
        setActiveCategoryId(undefined);
        setSelectedItem(initialProductItem(productData?.items, search));
        setQty(1);
        setFormValues({});
        setShowSecrets({});
        setHelpModalOpen(false);
        setItemDescModalOpen(false);
        setConfirmModalOpen(false);
        setFormError('');
    }, [slug, productData, search, navigate]);
    const paymentMethods = TOPUP_DATA.paymentMethods;
    const [selectedPayment, setSelectedPayment] = useState(paymentMethods[0]);
    const [voucherInput, setVoucherInput] = useState('');
    const [appliedVoucher, setAppliedVoucher] = useState(null);
    const [voucherError, setVoucherError] = useState(null);
    const [whatsapp, setWhatsapp] = useState(() => user?.phone || '');
    const [email, setEmail] = useState(() => user?.email || '');
    const [formError, setFormError] = useState('');
    useEffect(() => {
        if (user) {
            setWhatsapp((prev) => prev || user.phone || '');
            setEmail((prev) => prev || user.email || '');
        }
    }, [user]);
    const [confirmModalOpen, setConfirmModalOpen] = useState(false);
    const [simulatedPaid, setSimulatedPaid] = useState(false);
    const [invoiceId, setInvoiceId] = useState('');
    const [itemDescModalOpen, setItemDescModalOpen] = useState(false);
    const groupedItemSections = useMemo(() => {
        if (!productData)
            return [];
        const byCat = new Map();
        for (const item of productData.items) {
            const key = item.category_id || item.category_name || 'umum';
            if (!byCat.has(key)) {
                byCat.set(key, {
                    id: item.category_id || undefined,
                    name: item.category_name || 'Item',
                    icon_url: item.icon_url,
                    items: [],
                });
            }
            byCat.get(key)?.items.push(item);
        }
        return Array.from(byCat.values());
    }, [productData]);
    const categoryPills = useMemo(() => {
        return groupedItemSections.filter((s) => !!s.id);
    }, [groupedItemSections]);
    const visibleItemSections = useMemo(() => {
        if (!activeCategoryId)
            return groupedItemSections;
        return groupedItemSections.filter((s) => s.id === activeCategoryId);
    }, [groupedItemSections, activeCategoryId]);
    const moreProducts = useMemo(() => {
        if (!productData)
            return [];
        return getAllCatalogProducts()
            .filter((p) => p.category_slug === productData.category_slug && p.slug !== productData.slug)
            .slice(0, 6);
    }, [productData]);
    const itemTotal = (selectedItem?.total_price ?? 0) * qty;
    const voucherDiscount = useMemo(() => {
        if (!appliedVoucher || itemTotal <= 0)
            return 0;
        const rule = PROMO_CODES[appliedVoucher];
        if (!rule)
            return 0;
        if (rule.type === 'nominal')
            return Math.min(rule.value, Math.max(0, itemTotal - 1000));
        return Math.min(10000, Math.floor((itemTotal * rule.value) / 100));
    }, [appliedVoucher, itemTotal]);
    const subtotalAfterVoucher = Math.max(0, itemTotal - voucherDiscount);
    const adminFee = calculateAdminFee(subtotalAfterVoucher, selectedPayment);
    const grandTotal = subtotalAfterVoucher + adminFee;
    if (!productData) {
        return (<div className="container mx-auto max-w-screen-md px-4 py-20 text-center">
        <VexaGlassCard blur border shadow className="p-8">
          <h1 className="text-2xl font-bold mb-2">Produk Tidak Ditemukan</h1>
          <p className="text-sm text-foreground/75 mb-6">
            Produk dengan slug &ldquo;{slug}&rdquo; belum tersedia saat ini.
          </p>
          <Link href="/produk">
            <VexaButton variant="primary">Jelajahi Semua Produk</VexaButton>
          </Link>
        </VexaGlassCard>
      </div>);
    }
    const inputFields = productData.input_format || [];
    const hasAccountStep = inputFields.length > 0;
    const isVoucherCat = productData.category_slug === 'voucher';
    let stepNum = 1;
    const stepVariantNum = stepNum++;
    const stepAccountNum = hasAccountStep ? stepNum++ : 0;
    const stepItemNum = stepNum++;
    const stepQtyNum = stepNum++;
    const stepVoucherNum = stepNum++;
    const stepPaymentNum = stepNum++;
    const stepBuyerNum = stepNum++;
    const accountDetailsList = hasAccountStep
        ? inputFields
            .map((f) => {
            const val = (formValues[f.name] || '').trim();
            if (!val)
                return null;
            return [f.label, f.type === 'password' ? '********' : val];
        })
            .filter((x) => x !== null)
        : [];
    const targetSummary = isML && formValues.player_id && formValues.server_id
        ? `${formValues.player_id.trim()} (${formValues.server_id.trim()})`
        : accountDetailsList.map(([, v]) => v).join(' · ') || whatsapp.trim();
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
    const handleCheckout = async (e) => {
        e.preventDefault();
        for (const field of inputFields) {
            if (!isFieldOptional(field) && !(formValues[field.name] || '').trim()) {
                setFormError(`Harap lengkapi kolom ${field.label} terlebih dahulu.`);
                return;
            }
        }
        if (!selectedItem) {
            setFormError('Harap pilih nominal item terlebih dahulu.');
            return;
        }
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
            setFormError(`Minimal transaksi metode ${selectedPayment.account_name} adalah ${formatRupiah(selectedPayment.min_trx)}. Silakan pilih QRIS atau nominal lebih besar.`);
            return;
        }
        if ((!hasAccountStep || isVoucherCat) && !email.trim()) {
            setFormError('Harap masukkan Email aktif untuk menerima kode voucher.');
            return;
        }
        if (!whatsapp.trim()) {
            setFormError('Silakan masukkan nomor WhatsApp aktif Anda.');
            return;
        }
        setFormError('');
        setSimulatedPaid(false);
        const rawPrefix = isML ? 'ML' : isFF ? 'FF' : slug.slice(0, 2).toUpperCase().replace(/[^A-Z0-9]/g, 'X');
        const newId = sanitizeOrderId(`VXG-${rawPrefix}-${Math.floor(100000 + Math.random() * 900000)}`);
        setInvoiceId(newId);
        try {
            await saveOrder({
                id: newId,
                productName: productData.name,
                productSlug: productData.slug,
                targetAccount: targetSummary,
                itemName: qty > 1 ? `${qty}x ${selectedItem.name}` : selectedItem.name,
                itemPrice: itemTotal,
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
    const guideHtml = productData.description_public ||
        `<p><strong>Cara Top Up ${productData.name} di Vexa Game:</strong></p><ol><li>Masukkan data akun atau nomor tujuan dengan benar.</li><li>Pilih nominal item yang diinginkan.</li><li>Pilih metode pembayaran resmi dan masukkan nomor WhatsApp aktif.</li><li>Selesaikan pembayaran dan pesanan diproses otomatis 24 jam!</li></ol>`;
    return (<div className="relative">
      {/* Live Cover Backdrop */}
      {productData.cover_url && (<div id="coverImage" className="hidden md:block absolute top-0 left-0 right-0 w-full h-[2000px] pointer-events-none overflow-hidden">
          <VexaImage src={productData.cover_url} alt={productData.name} className="w-full h-auto object-top opacity-40"/>
        </div>)}

      <div className="container relative z-10 mx-auto w-full max-w-screen-2xl px-4 md:px-8 2xl:px-3 pt-6 lg:pt-14 pb-36 lg:pb-28">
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
              <Link href="/produk" className="text-foreground/80 hover:text-foreground">
                Top Up
              </Link>
              <ChevronRight className="w-4 h-4 mx-1.5 text-foreground/60 shrink-0"/>
            </li>
            <li className="text-foreground font-semibold truncate">{productData.name}</li>
          </ol>
        </nav>

        {/* Main 2-Column Layout matching live VexaGame */}
        <div className="flex flex-col-reverse gap-x-8 lg:gap-x-12 lg:flex-row">
          {/* LEFT COLUMN */}
          <div id="topup-section-left" className="flex flex-shrink-0 flex-grow flex-col gap-y-14 lg:w-[438px] lg:flex-grow-0 mt-10 lg:mt-0">
            {/* Card 1: Desktop Product Header + Review Section */}
            <VexaGlassCard blur border shadow>
              <ProductHeaderBlock name={productData.name} subTitle={productData.sub_title} pictureUrl={productData.picture_url} rating={productData.rating} orderCount={productData.order_count} className="hidden lg:block"/>
              <ReviewSection withTitle={false} rating={productData.rating || 4.9}/>
            </VexaGlassCard>

            {/* Card 2: Collapsible 490px Product Description */}
            <ProductDescriptionSection description={guideHtml}/>
          </div>

          {/* RIGHT COLUMN */}
          <div id="topup-section-right" className="flex-grow flex flex-col gap-12 min-w-0">
            {/* Mobile Product Header Card */}
            <VexaGlassCard blur border shadow className="block lg:hidden">
              <ProductHeaderBlock name={productData.name} subTitle={productData.sub_title} pictureUrl={productData.picture_url} rating={productData.rating} orderCount={productData.order_count}/>
            </VexaGlassCard>

            <form id="order-form" onSubmit={handleCheckout} className="pt-0 lg:pl-5">
              <VexaGlassCard blur border shadow className="px-5 lg:px-8 py-9">
                {formError && (<div className="mb-6 p-3 rounded-lg bg-primary/25 border border-primary text-xs font-semibold text-foreground flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-warning-300"/>
                    <span>{formError}</span>
                  </div>)}

                {/* 1. Pilih Varian Produk */}
                <FormRibbonSection title={`${stepVariantNum}. Pilih Varian Produk`}>
                  <div className="flex flex-nowrap gap-2 lg:gap-4 scrollbar-hide overflow-x-auto">
                    <VexaButton type="button" pill variant="outline-active" className="py-1.5">
                      <VexaImage src={productData.picture_url} alt={productData.name} className="rounded-sm object-cover w-6 h-6 shrink-0"/>
                      <span>{productData.name}</span>
                    </VexaButton>
                    {(productData.children || []).map((child) => (<Link key={child.slug} href={resolveProductHref(child.slug)} className="shrink-0">
                        <VexaButton type="button" pill variant="outline" className="py-1.5">
                          <VexaImage src={child.picture_url} alt={child.name} className="rounded-sm object-cover w-6 h-6 shrink-0"/>
                          <span>{child.name}</span>
                        </VexaButton>
                      </Link>))}
                  </div>
                </FormRibbonSection>

                {/* 2. Data Akun */}
                {hasAccountStep && (<FormRibbonSection title={`${stepAccountNum}. ${isVoucherCat ? 'Data Voucher' : 'Data Akun'}`} gridClass="xl:grid-cols-2">
                    {inputFields.map((field) => {
                const val = formValues[field.name] ?? '';
                const isPass = field.type === 'password';
                const isNum = field.type === 'number';
                const isOption = field.type === 'option' && Array.isArray(field.data) && field.data.length > 0;
                const visible = !!showSecrets[field.name];
                return (<div key={field.name} className="flex flex-col gap-y-2">
                          <label className="text-sm font-semibold text-foreground">
                            {field.label}
                          </label>
                          {isOption ? (<select value={val} onChange={(e) => setFormValues((prev) => ({ ...prev, [field.name]: e.target.value }))} className="w-full rounded-md bg-vexa-tone-40 border border-foreground/15 px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                              <option value="">{field.placeholder || `Pilih ${field.label}`}</option>
                              {field.data?.map((opt) => (<option key={opt.value} value={opt.value}>
                                  {opt.text}
                                </option>))}
                            </select>) : isPass ? (<div className="relative">
                              <input type={visible ? 'text' : 'password'} value={val} onChange={(e) => setFormValues((prev) => ({
                            ...prev,
                            [field.name]: e.target.value,
                        }))} placeholder={field.placeholder || field.label} className="w-full rounded-md bg-vexa-tone-14 pl-4 pr-11 py-3 text-sm text-foreground placeholder:text-vexa-tone-8 focus:outline-none focus:ring-2 focus:ring-primary"/>
                              <VexaControl type="button" onClick={() => setShowSecrets((prev) => ({
                            ...prev,
                            [field.name]: !prev[field.name],
                        }))} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-foreground/60 hover:text-foreground cursor-pointer">
                                {visible ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
                              </VexaControl>
                            </div>) : (<input type={isNum ? 'number' : 'text'} inputMode={isNum ? 'numeric' : 'text'} value={val} onChange={(e) => setFormValues((prev) => ({ ...prev, [field.name]: e.target.value }))} placeholder={field.placeholder || field.label} className="w-full rounded-md bg-vexa-tone-14 px-4 py-3 text-sm text-foreground placeholder:text-vexa-tone-8 focus:outline-none focus:ring-2 focus:ring-primary"/>)}
                        </div>);
            })}

                    {productData.hasGuide && <div className="col-span-full">
                      <VexaButton type="button" variant="secondary" onClick={() => setHelpModalOpen(true)}>
                        <HelpCircle className="w-4 h-4"/>
                        <span>Petunjuk</span>
                      </VexaButton>
                    </div>}
                  </FormRibbonSection>)}

                {/* 3. Pilih Item */}
                <FormRibbonSection title={`${stepItemNum}. Pilih Item`}>
                  {categoryPills.length > 0 && (<div className="sticky top-[90px] z-20 -mx-5 px-5 py-3 lg:-mx-8 lg:px-8 flex flex-nowrap scrollbar-hide overflow-x-auto gap-2 lg:gap-4 backdrop-blur-md" style={{ background: 'var(--vexa-tone-65)' }}>
                      <VexaButton type="button" pill variant={activeCategoryId ? 'outline' : 'outline-active'} className="py-1.5 shrink-0" onClick={() => setActiveCategoryId(undefined)}>
                        Semua Kategori
                      </VexaButton>
                      {categoryPills.map((cat) => (<VexaButton key={cat.id} type="button" pill variant={activeCategoryId === cat.id ? 'outline-active' : 'outline'} className="py-1.5 shrink-0" onClick={() => {
                    setActiveCategoryId(cat.id);
                    const el = document.getElementById(`item-category-${cat.id}`);
                    if (el)
                        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }}>
                          {cat.icon_url && (<VexaImage src={cat.icon_url} alt={cat.name} className="w-6 h-6 object-contain shrink-0"/>)}
                          <span>{cat.name}</span>
                        </VexaButton>))}
                    </div>)}

                  {visibleItemSections.length > 0 ? (<div id="diamond-cards" role="listbox" aria-label="Pilihan item produk" className="flex flex-col gap-y-6">
                      {visibleItemSections.map((sec) => (<div key={sec.id ?? sec.name} id={sec.id ? `item-category-${sec.id}` : undefined} className="flex flex-col gap-y-4 scroll-mt-24 px-1">
                          <div className="flex items-center gap-x-2 py-2">
                            <p className="text-lg font-bold text-foreground">{sec.name}</p>
                          </div>
                          <div className="grid snap-y snap-mandatory grid-cols-2 gap-x-3 gap-y-7 xl:grid-cols-3 2xl:grid-cols-4">
                            {sec.items.map((item) => {
                    const active = selectedItem?.id === item.id;
                    const selectItem = () => {
                            setSelectedItem(item);
                            if (item.description)
                                setItemDescModalOpen(true);
                        };
                    return (<VexaGlassCard key={item.id} id={`product-item-${item.id}`} role="option" tabIndex={0} aria-selected={active} active={active} blur={false} border={false} shadow={false} onClick={selectItem} onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                                event.preventDefault();
                                selectItem();
                            }
                        }} className="relative snap-start snap-normal diamond-card group flex h-[205px] cursor-pointer items-center justify-center rounded-xl focus:outline-none focus:brightness-90 hover:brightness-90 px-3">
                                  <div className="flex flex-col items-center gap-y-2">
                                    {item.icon_url && (<VexaImage src={item.icon_url} alt="Item" className="w-12 h-12 object-contain"/>)}
                                    <p className="text-center text-xs font-medium lg:text-sm text-foreground line-clamp-2">
                                      {item.name}
                                    </p>
                                    <div className="flex flex-col items-center tabular-nums">
                                      {item.discount_price > 0 && (<p className={`text-[10px] font-bold line-through ${active ? 'text-foreground' : 'text-brand-pink'}`}>
                                          {formatRupiah(item.original_price)}
                                        </p>)}
                                      <p className="text-xs font-bold lg:text-base text-foreground">
                                        {formatRupiah(item.total_price)}
                                      </p>
                                    </div>
                                  </div>

                                  {item.discount_percentage > 0 && (<div className={`absolute px-2 text-sm italic -right-1 top-2 rounded-sm ${active ? 'text-brand-pink' : 'text-foreground'}`} style={{
                                backgroundImage: active
                                    ? 'var(--vexa-effect-26)'
                                    : 'var(--vexa-effect-27)',
                            }}>
                                      -{item.discount_percentage}%
                                    </div>)}
                                </VexaGlassCard>);
                })}
                          </div>
                        </div>))}
                    </div>) : (<div className="p-6 rounded-lg bg-ink/40 border border-foreground/15 text-center text-xs text-foreground/75">
                      Stok nominal untuk produk ini sedang diperbarui.
                    </div>)}
                </FormRibbonSection>

                {/* 4. Jumlah Pembelian */}
                <FormRibbonSection title={`${stepQtyNum}. Jumlah Pembelian`}>
                  <div className="flex flex-col gap-y-2">
                    <div className="flex items-center rounded-md bg-ink py-2 px-3 w-fit">
                      <VexaControl type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="text-foreground rounded cursor-pointer px-2 font-bold">
                        -
                      </VexaControl>
                      <span className="w-16 text-center text-foreground font-semibold tabular-nums">
                        {qty}
                      </span>
                      <VexaControl type="button" disabled={qty >= 10} onClick={() => setQty((q) => Math.min(10, q + 1))} className="text-foreground rounded cursor-pointer px-2 font-bold disabled:opacity-40">
                        +
                      </VexaControl>
                    </div>
                  </div>
                </FormRibbonSection>

                {/* 5. Kode Voucher */}
                <FormRibbonSection title={`${stepVoucherNum}. Kode Voucher`}>
                  <VoucherFormItem voucherCode={voucherInput} appliedVoucherCode={appliedVoucher} discountAmount={voucherDiscount} error={voucherError} onVoucherCodeChange={(v) => {
            setVoucherInput(v);
            setVoucherError(null);
        }} onApplyVoucherCode={() => handleApplyVoucher()} onSelectAvailableVoucher={(code) => handleApplyVoucher(code)} onCancelVoucherCode={() => {
            setAppliedVoucher(null);
            setVoucherInput('');
            setVoucherError(null);
        }}/>
                </FormRibbonSection>

                {/* 6. Metode Pembayaran */}
                <FormRibbonSection title={`${stepPaymentNum}. Metode Pembayaran`}>
                  <PaymentMethodAccordion paymentMethods={paymentMethods} selectedPayment={selectedPayment} paymentAmount={subtotalAfterVoucher} onSelectPayment={setSelectedPayment}/>
                </FormRibbonSection>

                {/* 7. Masukkan Data Diri */}
                <FormRibbonSection title={`${stepBuyerNum}. Masukkan Data Diri (Email dan Nomor WhatsApp)`} gridClass="xl:grid-cols-2">
                  <div className="flex flex-col gap-y-2">
                    <label className="text-sm font-semibold text-foreground">
                      {!hasAccountStep || isVoucherCat ? 'Email (Wajib diisi)' : 'Email (Optional)'}
                    </label>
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

        {/* Top Up Game Lainnya */}
        {!isVoucherCat && moreProducts.length > 0 && (<section className="pt-12 pb-6">
            <RibbonTitle title="Top Up Game Lainnya" iconSrc="/assets/img/cat_9a24d8bc7-GameController.svg"/>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mt-4">
              {moreProducts.map((p) => (<Link key={p.id} href={resolveProductHref(p.slug)} className="vexa-topup-card flex flex-col justify-between gap-2.5 p-2.5 rounded-lg bg-glassy border-2 border-primary">
                  <VexaImage src={p.picture_url} alt={p.name} className="w-full aspect-square object-cover rounded-lg"/>
                  <div className="text-center pb-1">
                    <p className="text-xs sm:text-sm font-bold text-foreground line-clamp-1">
                      {p.name}
                    </p>
                  </div>
                </Link>))}
            </div>
          </section>)}

        {/* Product FAQ */}
        {productData.faqs && productData.faqs.length > 0 && (<section className="mt-14">
            <RibbonTitle title="FAQ" iconSrc="/assets/img/e736ee070e40_question.svg"/>
            <div className="grid md:grid-cols-2 grid-cols-1 gap-4 items-start mt-9">
              <div>
                <h3 className="font-bold text-2xl md:text-5xl leading-[130%]">
                  Punya Pertanyaan? <br /> Kami Punya <br />
                  <span className="text-brand-orange">Jawabannya</span>
                </h3>
              </div>
              <FaqAccordion items={productData.faqs}/>
            </div>
          </section>)}
      </div>

      {/* Sticky Order Summary Bar */}
      {selectedItem && !confirmModalOpen && (<OrderSummaryBar formId="order-form" itemName={selectedItem.name} qty={qty} totalAmount={grandTotal} paymentMethod={selectedPayment} iconUrl={selectedItem.icon_url || productData.picture_url}/>)}

      {/* Petunjuk Modal */}
      {helpModalOpen && (<div className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/80 backdrop-blur-sm p-4" onClick={() => setHelpModalOpen(false)}>
          <div className="w-full max-w-md rounded-lg border-2 border-primary bg-vexa-tone-6 p-6 shadow-2xl vexa-modal-enter" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-foreground">Menemukan Informasi Akun</h3>
              <VexaControl type="button" onClick={() => setHelpModalOpen(false)} className="p-1.5 rounded-lg hover:bg-foreground/10 cursor-pointer text-foreground">
                <X className="w-5 h-5"/>
              </VexaControl>
            </div>
            <div className="text-sm text-foreground/85 leading-relaxed">
              {isML ? (<p>
                  Untuk menemukan Player ID &amp; Server ID Anda, klik avatar profil di pojok kiri
                  atas lobby Mobile Legends. Contoh: <strong>123456789 (2145)</strong>.
                </p>) : isFF ? (<p>
                  Buka game Free Fire, klik ikon profil di pojok kiri atas layar. Salin angka Player
                  ID yang tertera di bawah nickname akun Anda.
                </p>) : (<p>
                  Pastikan semua data yang dimasukkan sesuai dengan akun atau nomor tujuan{' '}
                  {productData.name} agar pesanan dapat diproses instan tanpa kendala.
                </p>)}
            </div>
            <div className="mt-5 flex justify-end">
              <VexaButton type="button" onClick={() => setHelpModalOpen(false)}>
                Tutup
              </VexaButton>
            </div>
          </div>
        </div>)}

      {/* Item Description Modal when item has extra description */}
      {itemDescModalOpen && selectedItem?.description && (<div className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/80 backdrop-blur-sm p-4" onClick={() => setItemDescModalOpen(false)}>
          <div className="w-full max-w-md rounded-lg border-2 border-primary bg-vexa-tone-6 p-6 shadow-2xl vexa-modal-enter" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-foreground">Deskripsi</h3>
              <VexaControl type="button" onClick={() => setItemDescModalOpen(false)} className="p-1.5 rounded-lg hover:bg-foreground/10 cursor-pointer text-foreground">
                <X className="w-5 h-5"/>
              </VexaControl>
            </div>
            <div className="text-sm text-foreground/85 vexa-rich-text max-h-[60vh] overflow-y-auto" dangerouslySetInnerHTML={{ __html: selectedItem.description }}/>
            <div className="mt-5 flex justify-end">
              <VexaButton type="button" onClick={() => setItemDescModalOpen(false)}>
                Tutup
              </VexaButton>
            </div>
          </div>
        </div>)}

      {/* Confirm Order Modal */}
      {selectedItem && (<ConfirmOrderModal open={confirmModalOpen} onClose={() => setConfirmModalOpen(false)} simulatedPaid={simulatedPaid} invoiceId={invoiceId} itemName={qty > 1 ? `${qty}x ${selectedItem.name}` : selectedItem.name} whatsapp={whatsapp} email={email} accountDetails={accountDetailsList} itemPrice={itemTotal} adminFee={adminFee} discountAmount={voucherDiscount} grandTotal={grandTotal} paymentMethodName={selectedPayment.account_name} onConfirmPaid={async () => {
                if (selectedPayment.code === VEXA_CREDITS_METHOD.code) {
                    const deducted = await deductSaldo(grandTotal, `${productData.name} · ${qty > 1 ? `${qty}x ` : ''}${selectedItem.name}`);
                    if (!deducted) {
                        setFormError('Saldo Vexa Credits tidak mencukupi.');
                        setConfirmModalOpen(false);
                        return;
                    }
                }
                await updateOrderStatus(invoiceId, 'Berhasil · Terkirim Instan');
                setSimulatedPaid(true);
            }}/>)}
    </div>);
}
