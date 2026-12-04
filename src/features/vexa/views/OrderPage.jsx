import { VexaControl } from '../components/VexaControl';
import React, { useEffect, useState } from 'react';
import { ChevronRight, PackageSearch, CheckCircle2, Clock, Search, LogIn } from 'lucide-react';
import { Link } from '../lib/router';
import { findServerOrderById, useOrders } from '../lib/orders';
import { useAuth } from '../lib/auth';
import { resolveProductHref } from '../data/catalog';
import { formatDateId, formatRupiah } from '../lib/format';
import { RibbonTitle } from '../components/RibbonTitle';
export function OrderPage() {
    const { user, loginWithGoogle } = useAuth();
    const { orders, loading } = useOrders();
    const [invoiceQuery, setInvoiceQuery] = useState('');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [notFound, setNotFound] = useState(false);
    useEffect(() => {
        setSelectedOrder((prev) => prev ? orders.find((s) => s.id === prev.id) || orders[0] || null : orders[0] || null);
    }, [orders]);
    const handleTrack = async (e) => {
        e.preventDefault();
        const cleaned = invoiceQuery.trim().toUpperCase();
        if (!cleaned)
            return;
        const localMatch = orders.find((o) => o.id.toUpperCase() === cleaned);
        if (localMatch) {
            setSelectedOrder(localMatch);
            setNotFound(false);
            return;
        }
        const serverMatch = await findServerOrderById(cleaned);
        if (serverMatch) {
            setSelectedOrder(serverMatch);
            setNotFound(false);
        }
        else {
            setSelectedOrder(null);
            setNotFound(true);
        }
    };
    return (<div className="container relative z-10 mx-auto w-full max-w-screen-xl px-4 md:px-8 pt-6 pb-16">
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="flex items-center text-xs sm:text-sm">
          <li className="flex items-center">
            <Link href="/" className="text-vexa-tone-36 font-semibold hover:underline">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 mx-1.5 text-foreground/60"/>
          </li>
          <li className="text-foreground font-semibold">Cek Pesanan</li>
        </ol>
      </nav>

      <RibbonTitle title="Lacak Pesanan Kamu Sekarang!" iconNode={<PackageSearch className="w-6 h-6 lg:w-8 lg:h-8 text-foreground"/>}/>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Lacak Invoice */}
        <div className="lg:col-span-5 rounded-lg border-2 border-primary vexa-panel p-5 sm:p-6">
          <h1 className="text-lg sm:text-xl font-extrabold text-foreground">Cek Status Transaksi</h1>
          <p className="text-xs sm:text-sm text-foreground/75 mt-1">
            Masukkan nomor invoice VexaGame untuk melihat rincian dan status pengiriman otomatis.
          </p>

          <form onSubmit={handleTrack} className="mt-4 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-foreground/50 absolute left-3.5 top-1/2 -translate-y-1/2"/>
              <input type="text" value={invoiceQuery} onChange={(e) => setInvoiceQuery(e.target.value)} placeholder="Contoh: VXG-ML-882104" className="w-full rounded-lg bg-ink/45 border border-foreground/20 pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary uppercase font-mono"/>
            </div>
            <VexaControl type="submit" className="w-full py-2.5 rounded-lg vexa-btn-gradient font-bold text-sm text-foreground hover:brightness-110 cursor-pointer">
              Lacak Pesanan
            </VexaControl>
          </form>

          {!user && (<div className="mt-4 rounded-lg bg-ink/40 border border-foreground/15 p-3.5 space-y-2">
              <p className="text-[11px] text-foreground/75 leading-relaxed">
                Login dengan Google untuk melihat seluruh riwayat pesanan yang tersimpan di server
                dari semua perangkat Anda.
              </p>
              <VexaControl type="button" onClick={() => loginWithGoogle()} className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-orange hover:underline cursor-pointer">
                <LogIn className="w-3.5 h-3.5"/>
                <span>Masuk dengan Google</span>
              </VexaControl>
            </div>)}

          {/* Riwayat Transaksi Terakhir */}
          <div className="mt-6 pt-5 border-t border-foreground/15">
            <p className="text-xs font-bold text-foreground/80 mb-3">
              {user ? 'Riwayat Transaksi Server' : 'Transaksi Sesi Browser'} ({orders.length})
            </p>
            {loading ? (<p className="text-xs text-foreground/60">Memuat data pesanan...</p>) : orders.length === 0 ? (<p className="text-xs text-foreground/55">
                Belum ada transaksi tercatat. Pesanan baru Anda akan muncul di sini otomatis.
              </p>) : (<div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {orders.map((ord) => (<VexaControl key={ord.id} type="button" onClick={() => {
                    setInvoiceQuery(ord.id);
                    setSelectedOrder(ord);
                    setNotFound(false);
                }} className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${selectedOrder?.id === ord.id
                    ? 'border-brand-orange bg-primary/25'
                    : 'border-foreground/15 bg-ink/35 hover:border-primary/70'}`}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-foreground">{ord.id}</span>
                      <span className="text-brand-orange font-bold tabular-nums">
                        {formatRupiah(ord.grandTotal)}
                      </span>
                    </div>
                    <p className="text-[11px] text-foreground/70 mt-1 truncate">
                      {ord.productName} · {ord.itemName}
                    </p>
                  </VexaControl>))}
              </div>)}
          </div>
        </div>

        {/* Detail Status Pesanan */}
        <div className="lg:col-span-7 rounded-lg border-2 border-primary vexa-panel p-5 sm:p-6">
          {notFound ? (<div className="py-10 text-center">
              <p className="text-lg font-bold text-foreground">Invoice Tidak Ditemukan</p>
              <p className="text-xs sm:text-sm text-foreground/70 mt-1">
                Pastikan nomor invoice benar atau pastikan Anda login dengan akun yang digunakan saat
                membeli.
              </p>
            </div>) : selectedOrder ? (<div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-foreground/15">
                <div>
                  <p className="text-xs text-foreground/60">Nomor Invoice</p>
                  <h2 className="font-mono text-lg sm:text-xl font-extrabold text-foreground">
                    {selectedOrder.id}
                  </h2>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${selectedOrder.status.includes('Berhasil')
                ? 'bg-success-rich-500/20 text-success-rich-400 border border-success-rich-400/50'
                : selectedOrder.status === 'Dalam Proses'
                    ? 'bg-info-500/20 text-info-400 border border-info-400/50'
                    : selectedOrder.status === 'Gagal'
                        ? 'bg-danger-500/20 text-danger-400 border border-danger-400/50'
                        : 'bg-warning-500/20 text-warning-300 border border-warning-400/50'}`}>
                  {selectedOrder.status.includes('Berhasil') ? (<CheckCircle2 className="w-4 h-4"/>) : (<Clock className="w-4 h-4"/>)}
                  {selectedOrder.status}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm tabular-nums">
                <div className="p-3 rounded-lg bg-ink/35 border border-foreground/10">
                  <span className="text-foreground/60 block text-xs">Produk Game</span>
                  <span className="font-bold text-foreground">{selectedOrder.productName}</span>
                </div>
                <div className="p-3 rounded-lg bg-ink/35 border border-foreground/10">
                  <span className="text-foreground/60 block text-xs">Target Player / Zone ID</span>
                  <span className="font-mono font-bold text-brand-orange">
                    {selectedOrder.targetAccount}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-ink/35 border border-foreground/10">
                  <span className="text-foreground/60 block text-xs">Item Dibeli</span>
                  <span className="font-semibold text-foreground">{selectedOrder.itemName}</span>
                </div>
                <div className="p-3 rounded-lg bg-ink/35 border border-foreground/10">
                  <span className="text-foreground/60 block text-xs">Metode Pembayaran</span>
                  <span className="font-semibold text-foreground">{selectedOrder.paymentMethod}</span>
                </div>
              </div>

              <div className="rounded-lg bg-ink/45 border border-foreground/15 p-4 space-y-2 text-xs sm:text-sm tabular-nums">
                <div className="flex justify-between">
                  <span className="text-foreground/65">Tanggal Transaksi</span>
                  <span>{formatDateId(selectedOrder.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground/65">Harga Item</span>
                  <span>{formatRupiah(selectedOrder.itemPrice)}</span>
                </div>
                {selectedOrder.voucherDiscount > 0 && (<div className="flex justify-between text-success-rich-400">
                    <span>Diskon Voucher</span>
                    <span>-{formatRupiah(selectedOrder.voucherDiscount)}</span>
                  </div>)}
                <div className="flex justify-between">
                  <span className="text-foreground/65">Biaya Admin</span>
                  <span>{formatRupiah(selectedOrder.adminFee)}</span>
                </div>
                <div className="pt-2 border-t border-foreground/15 flex justify-between text-base font-extrabold">
                  <span>Total Dibayar</span>
                  <span className="text-brand-orange">{formatRupiah(selectedOrder.grandTotal)}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link href={selectedOrder.productSlug.startsWith('beli-akun/')
                ? `/${selectedOrder.productSlug}`
                : resolveProductHref(selectedOrder.productSlug)} className="px-5 py-2.5 rounded-lg vexa-btn-gradient text-xs sm:text-sm font-bold text-foreground hover:brightness-110">
                  Beli Lagi
                </Link>
              </div>
            </div>) : (<div className="py-10 text-center">
              <p className="text-base font-bold text-foreground">Belum Ada Pesanan Terpilih</p>
              <p className="text-xs sm:text-sm text-foreground/65 mt-1">
                Cari nomor invoice Anda di sebelah kiri atau buat pesanan baru di halaman Produk.
              </p>
            </div>)}
        </div>
      </div>
    </div>);
}
