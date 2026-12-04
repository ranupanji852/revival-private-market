import { VexaControl } from '../components/VexaControl';
import React, { useEffect, useMemo, useState } from 'react';
import { LayoutGrid, ShoppingBag, Tag, ReceiptText, Wallet, BookOpen, Users, User as UserIcon, Settings, ChevronLeft, Plus, LogOut, Pencil, CheckCircle2, ShieldCheck, Search, PackagePlus, Loader2, } from 'lucide-react';
import { useAuth } from '../lib/auth';
import { Link, useRouter } from '../lib/router';
import { formatDateId, formatRupiah } from '../lib/format';
import { updateOrderStatus, useOrders, } from '../lib/orders';
import { getAllCatalogProducts, useCatalogVersion } from '../data/catalog';
import { VexaImage } from '../components/VexaImage';
import { VexaButton } from '../components/VexaOrderShared';
import { AdminCatalogCrud } from '../components/AdminCatalogCrud';
const DEPOSIT_AMOUNTS = [25000, 50000, 100000, 250000, 500000, 1000000];
export function DashboardPage({ initialTab = 'overview' }) {
    const { user, authReady, mutations, loginWithGoogle, logout, depositSaldo, updateProfile } = useAuth();
    const { orders } = useOrders();
    const { navigate } = useRouter();
    const [tab, setTab] = useState(initialTab);
    const [compact, setCompact] = useState(false);
    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
    const [orderSearch, setOrderSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('Semua');
    // Deposit state
    const [depositAmount, setDepositAmount] = useState(100000);
    const [depositMethod, setDepositMethod] = useState('QRIS');
    const [depositSuccess, setDepositSuccess] = useState('');
    const [depositing, setDepositing] = useState(false);
    // Profile edit state
    const [editName, setEditName] = useState(user?.name || '');
    const [editPhone, setEditPhone] = useState(user?.phone || '');
    const [profileSaved, setProfileSaved] = useState('');
    const [savingProfile, setSavingProfile] = useState(false);
    useEffect(() => {
        setTab(initialTab);
    }, [initialTab]);
    useEffect(() => {
        if (user) {
            setEditName(user.name);
            setEditPhone(user.phone);
        }
    }, [user]);
    const catalogVersion = useCatalogVersion();
    const catalogCount = useMemo(() => {
        void catalogVersion;
        return getAllCatalogProducts().length;
    }, [catalogVersion]);
    const stats = useMemo(() => {
        let totalSpent = 0;
        let pending = 0;
        let onProcess = 0;
        let success = 0;
        let failed = 0;
        for (const o of orders) {
            if (o.status === 'Menunggu Pembayaran')
                pending++;
            else if (o.status === 'Dalam Proses')
                onProcess++;
            else if (o.status === 'Gagal')
                failed++;
            else {
                success++;
                totalSpent += o.grandTotal;
            }
        }
        return { totalSpent, totalCount: orders.length, pending, onProcess, success, failed };
    }, [orders]);
    const filteredOrders = useMemo(() => {
        const q = orderSearch.trim().toLowerCase();
        return orders.filter((o) => {
            if (statusFilter !== 'Semua' && o.status !== statusFilter)
                return false;
            if (!q)
                return true;
            return (o.id.toLowerCase().includes(q) ||
                o.productName.toLowerCase().includes(q) ||
                o.itemName.toLowerCase().includes(q) ||
                o.targetAccount.toLowerCase().includes(q));
        });
    }, [orders, orderSearch, statusFilter]);
    if (!authReady) {
        return (<div className="container mx-auto max-w-lg px-4 py-20 text-center">
        <div className="p-8 bg-card border border-foreground/20 rounded-lg flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-primary"/>
          <p className="text-sm text-foreground/75">Memuat sesi akun Lovable Cloud...</p>
        </div>
      </div>);
    }
    // Must sign in with Google if unauthenticated
    if (!user) {
        return (<div className="container mx-auto max-w-lg px-4 py-16 text-center">
        <div className="p-6 sm:p-8 bg-card border border-foreground/20 rounded-lg space-y-5">
          <VexaImage src="/assets/img/33a4474e0c9a_vexa_princess_ava.webp" alt="princess chara avatar" className="w-20 h-20 mx-auto rounded-full object-cover"/>
          <div>
            <h1 className="text-2xl font-extrabold text-foreground">Masuk ke Dashboard VexaGame</h1>
            <p className="text-xs sm:text-sm text-foreground/70 mt-1.5">
              Masuk dengan Google untuk mengakses saldo Vexa Credits, riwayat transaksi cloud, atau
              panel Admin VexaGame.
            </p>
          </div>
          <VexaButton type="button" variant="primary" onClick={() => loginWithGoogle()} className="w-full justify-center font-bold py-3">
            Masuk dengan Google
          </VexaButton>
          <Link href="/login" className="block text-xs text-brand-orange underline">
            Buka Halaman Login
          </Link>
        </div>
      </div>);
    }
    const isAdmin = user.role === 'Admin';
    const handleStatusChange = async (invoiceId, nextStatus) => {
        try {
            await updateOrderStatus(invoiceId, nextStatus);
        }
        catch {
            // error logged by handleLovable CloudError
        }
    };
    const handleDepositSubmit = async (e) => {
        e.preventDefault();
        if (depositAmount < 10000 || depositAmount > 10000000)
            return;
        setDepositing(true);
        try {
            await depositSaldo(depositAmount, depositMethod);
            setDepositSuccess(`Deposit ${formatRupiah(depositAmount)} via ${depositMethod} tersimpan ke server Vexa Credits!`);
            setTimeout(() => setDepositSuccess(''), 4000);
        }
        finally {
            setDepositing(false);
        }
    };
    const handleProfileSave = async (e) => {
        e.preventDefault();
        setSavingProfile(true);
        try {
            await updateProfile({ name: editName, phone: editPhone });
            setProfileSaved('Profil berhasil disimpan ke server.');
            setTimeout(() => setProfileSaved(''), 3000);
        }
        finally {
            setSavingProfile(false);
        }
    };
    const navItemClass = (active) => `group flex items-center w-full py-2.5 px-3 rounded-lg border transition-colors text-sm cursor-pointer ${active
        ? 'text-foreground bg-primary/20 border-primary font-semibold'
        : 'text-foreground/80 border-transparent hover:text-primary hover:bg-primary/10 hover:border-vexa-tone-42'} ${compact ? 'justify-center px-2' : 'gap-3'}`;
    const renderStatusBadge = (status) => {
        if (status === 'Menunggu Pembayaran') {
            return <span className="text-xs font-semibold text-vexa-tone-30">{status}</span>;
        }
        if (status === 'Dalam Proses') {
            return <span className="text-xs font-semibold text-vexa-tone-43">{status}</span>;
        }
        if (status === 'Gagal') {
            return <span className="text-xs font-semibold text-vexa-tone-44">{status}</span>;
        }
        return <span className="text-xs font-semibold text-vexa-tone-45">{status}</span>;
    };
    const SidebarContent = (<div className="h-full flex flex-col justify-between overflow-hidden">
      <div className="flex-1 flex flex-col overflow-y-auto pb-6 px-2">
        {/* Vexa Credits Balance Block */}
        <div className={`flex items-center gap-x-3 overflow-hidden transition-all duration-300 pt-8 ${compact ? 'max-h-0 opacity-0 pt-2 pb-0' : 'max-h-32 opacity-100 px-3 pb-8'}`}>
          <VexaImage src="/__l5e/assets-v1/56c1d18d-c9af-4c75-8773-4f9597a1183d/81400a9b3630_vexa-coin.webp" alt="Vexa Credits Sidebar" className="w-[48px] h-auto shrink-0"/>
          <div className="flex-shrink-0 flex flex-col">
            <p className="text-xs text-foreground/70">Vexa Credits</p>
            <p className="font-semibold text-base text-foreground tabular-nums">
              {formatRupiah(user.current_saldo)}
            </p>
          </div>
        </div>

        <nav className="space-y-1.5 mt-2">
          <VexaControl type="button" onClick={() => {
            setTab('overview');
            setMobileDrawerOpen(false);
        }} className={navItemClass(tab === 'overview')}>
            <LayoutGrid className="w-5 h-5 shrink-0"/>
            {!compact && <span>Dashboard</span>}
          </VexaControl>

          <Link href="/produk" className={navItemClass(false)}>
            <ShoppingBag className="w-5 h-5 shrink-0"/>
            {!compact && <span>Produk</span>}
          </Link>

          <Link href="/reseller" className={navItemClass(false)}>
            <Tag className="w-5 h-5 shrink-0"/>
            {!compact && <span>Harga</span>}
          </Link>

          <VexaControl type="button" onClick={() => {
            setTab('orders');
            setMobileDrawerOpen(false);
        }} className={navItemClass(tab === 'orders')}>
            <ReceiptText className="w-5 h-5 shrink-0"/>
            {!compact && <span>Transaksi</span>}
          </VexaControl>

          {isAdmin && (<VexaControl type="button" onClick={() => {
                setTab('admin-products');
                setMobileDrawerOpen(false);
            }} className={navItemClass(tab === 'admin-products')}>
              <PackagePlus className="w-5 h-5 shrink-0 text-brand-orange"/>
              {!compact && <span>Kelola Produk</span>}
            </VexaControl>)}

          <VexaControl type="button" onClick={() => {
            setTab('deposit');
            setMobileDrawerOpen(false);
        }} className={navItemClass(tab === 'deposit')}>
            <Wallet className="w-5 h-5 shrink-0"/>
            {!compact && <span>Deposit</span>}
          </VexaControl>

          <VexaControl type="button" onClick={() => {
            setTab('mutasi');
            setMobileDrawerOpen(false);
        }} className={navItemClass(tab === 'mutasi')}>
            <BookOpen className="w-5 h-5 shrink-0"/>
            {!compact && <span>Mutasi</span>}
          </VexaControl>

          <VexaControl type="button" onClick={() => {
            setTab('affiliate');
            setMobileDrawerOpen(false);
        }} className={navItemClass(tab === 'affiliate')}>
            <Users className="w-5 h-5 shrink-0"/>
            {!compact && <span>Affiliate</span>}
          </VexaControl>
        </nav>
      </div>

      <div className="border-t border-foreground/20 shrink-0 py-3 px-2 space-y-1.5">
        <VexaControl type="button" onClick={() => setCompact((c) => !c)} className={`hidden md:flex ${navItemClass(false)}`}>
          <ChevronLeft className={`w-5 h-5 shrink-0 transition-transform ${compact ? 'rotate-180' : ''}`}/>
          {!compact && <span>Tutup Menu</span>}
        </VexaControl>

        <VexaControl type="button" onClick={() => {
            setTab('profile');
            setMobileDrawerOpen(false);
        }} className={navItemClass(tab === 'profile')}>
          <UserIcon className="w-5 h-5 shrink-0"/>
          {!compact && <span>Profile</span>}
        </VexaControl>

        <VexaControl type="button" onClick={() => {
            setTab('settings');
            setMobileDrawerOpen(false);
        }} className={navItemClass(tab === 'settings')}>
          <Settings className="w-5 h-5 shrink-0"/>
          {!compact && <span>Pengaturan</span>}
        </VexaControl>

        <VexaControl type="button" onClick={() => {
            logout();
            navigate('/login');
        }} className={`flex items-center w-full py-2.5 px-3 rounded-lg text-sm text-danger-400 hover:bg-danger-500/10 cursor-pointer ${compact ? 'justify-center px-2' : 'gap-3'}`}>
          <LogOut className="w-5 h-5 shrink-0"/>
          {!compact && <span>Keluar</span>}
        </VexaControl>
      </div>
    </div>);
    return (<div className="flex-1 flex relative min-h-[calc(100vh-90px)] bg-vexa-tone-46">
      {/* Desktop Sidebar */}
      <aside id="dashboard-sidebar" className={`hidden md:block shrink-0 bg-card border-r border-foreground/20 transition-all duration-300 ease-out ${compact ? 'w-16' : 'w-64'}`}>
        {SidebarContent}
      </aside>

      {/* Mobile Sidebar Floating Toggle + Drawer */}
      <VexaControl type="button" aria-label="Buka Menu Dashboard" onClick={() => setMobileDrawerOpen(true)} className="md:hidden fixed left-0 top-1/2 -translate-y-1/2 z-40 bg-card text-foreground border border-l-0 border-foreground/20 shadow-2xl p-3 rounded-r-md cursor-pointer">
        <LayoutGrid className="w-5 h-5"/>
      </VexaControl>

      {mobileDrawerOpen && (<div className="md:hidden fixed inset-0 z-50 bg-ink/65" onClick={() => setMobileDrawerOpen(false)}>
          <aside onClick={(e) => e.stopPropagation()} className="w-64 h-full bg-card border-r border-foreground/20">
            {SidebarContent}
          </aside>
        </div>)}

      {/* Main Content */}
      <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-10">
        {/* Role Switcher & Quick Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">
              {tab === 'overview'
            ? 'Dashboard'
            : tab === 'orders'
                ? 'Riwayat Transaksi'
                : tab === 'admin-products'
                    ? 'Kelola Produk (Admin)'
                    : tab === 'deposit'
                        ? 'Deposit Vexa Credits'
                        : tab === 'mutasi'
                            ? 'Mutasi Saldo'
                            : tab === 'affiliate'
                                ? 'Program Affiliate'
                                : tab === 'profile'
                                    ? 'Profil Akun'
                                    : 'Pengaturan Akun'}
            </h1>
            <p className="text-xs sm:text-sm text-foreground/70 mt-1">
              Selamat datang abangku di halaman dashboard vexagame 🤙
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold border ${isAdmin
            ? 'bg-brand-orange/20 border-brand-orange text-brand-orange'
            : 'bg-primary/20 border-primary text-foreground'}`}>
              <ShieldCheck className="w-3.5 h-3.5"/>
              <span>{isAdmin ? 'Admin Terverifikasi' : 'Member VexaGame'}</span>
            </span>
          </div>
        </div>

        {/* OVERVIEW TAB */}
        {tab === 'overview' && (<div className="flex flex-col gap-y-10">
            {/* Profile + Vexa Credits Card */}
            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              <div className="p-4 xl:p-6 bg-card border border-foreground/20 rounded-lg flex flex-col gap-y-5">
                <div className="flex gap-5">
                  <VexaImage src="/assets/img/33a4474e0c9a_vexa_princess_ava.webp" alt="princess chara avatar" className="w-14 h-14 rounded-full object-cover shrink-0"/>
                  <div className="flex-1 flex justify-between items-start">
                    <div className="flex flex-col items-start gap-y-1.5">
                      <span className="text-vexa-tone-47 border border-vexa-tone-47/60 rounded-[20px] px-2.5 py-0.5 text-xs font-semibold">
                        {user.role}
                      </span>
                      <p className="font-bold text-base text-foreground">{user.name}</p>
                    </div>
                    <VexaControl type="button" onClick={() => setTab('profile')} aria-label="Edit Profil" className="p-2 rounded-lg hover:bg-foreground/10 text-foreground/75 hover:text-foreground cursor-pointer">
                      <Pencil className="w-4 h-4"/>
                    </VexaControl>
                  </div>
                </div>
                <p className="text-sm text-foreground/80">{user.email}</p>
              </div>

              <div className="flex flex-col sm:flex-row p-6 items-center justify-between border border-foreground/20 rounded-lg gap-4" style={{
                backgroundImage: 'var(--vexa-effect-17)',
            }}>
                <div className="flex items-center gap-x-3">
                  <VexaImage src="/__l5e/assets-v1/56c1d18d-c9af-4c75-8773-4f9597a1183d/81400a9b3630_vexa-coin.webp" alt="Vexa Credits Balance" className="w-[52px] h-auto shrink-0"/>
                  <div>
                    <p className="text-xs text-foreground/85">Vexa Credits</p>
                    <p className="text-2xl font-bold text-foreground tabular-nums">
                      {formatRupiah(user.current_saldo)}
                    </p>
                  </div>
                </div>

                <VexaButton type="button" variant="primary" onClick={() => setTab('deposit')} className="font-semibold">
                  <Plus className="w-4 h-4"/>
                  <span>Deposit</span>
                </VexaButton>
              </div>
            </div>

            {/* Admin Management Summary */}
            {isAdmin && (<div className="p-5 bg-card border border-brand-orange/50 rounded-lg space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-brand-orange"/>
                    <h2 className="text-base font-extrabold text-foreground">Panel Kontrol Admin</h2>
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-xs text-foreground/70 tabular-nums">
                      {catalogCount} Produk Aktif · 12 Metode Bayar
                    </span>
                    <VexaButton type="button" variant="primary" onClick={() => setTab('admin-products')} className="text-xs py-1.5 px-3 font-bold">
                      <PackagePlus className="w-3.5 h-3.5"/>
                      <span>Tambah / Kelola Produk</span>
                    </VexaButton>
                  </div>
                </div>
                <p className="text-xs text-foreground/75">
                  Sebagai Admin, Anda dapat menambah/edit/hapus produk &amp; nominal harga di menu{' '}
                  <strong>Kelola Produk</strong>, serta mengubah status setiap pesanan secara langsung
                  di tabel Transaksi Terkini di bawah ini.
                </p>
              </div>)}

            {/* Transaksi Hari Ini */}
            <div className="flex flex-col gap-y-4">
              <h2 className="text-lg font-extrabold text-foreground">Transaksi Hari Ini</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-5 bg-card border border-foreground/20 rounded-lg flex flex-col gap-y-3 items-center tabular-nums">
                  <p className="font-extrabold text-3xl text-foreground">
                    {formatRupiah(stats.totalSpent)}
                  </p>
                  <p className="text-sm text-foreground/75">Transaksi Hari Ini</p>
                </div>
                <div className="p-5 bg-card border border-foreground/20 rounded-lg flex flex-col gap-y-3 items-center tabular-nums">
                  <p className="font-extrabold text-3xl text-foreground">{stats.totalCount}</p>
                  <p className="text-sm text-foreground/75">Jumlah Pembelian</p>
                </div>
              </div>
            </div>

            {/* Status Transaksi Hari Ini */}
            <div className="flex flex-col gap-y-4">
              <h2 className="text-lg font-extrabold text-foreground">Status Transaksi Hari Ini</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
                <div className="flex flex-col items-center gap-y-3 text-vexa-tone-30 bg-vexa-tone-30/20 border border-foreground/10 pt-6 pb-4 px-5 rounded-lg">
                  <p className="font-extrabold text-3xl">{stats.pending}</p>
                  <p className="text-sm">Menunggu Pembayaran</p>
                </div>
                <div className="flex flex-col items-center gap-y-3 text-vexa-tone-43 bg-vexa-tone-43/20 border border-foreground/10 pt-6 pb-4 px-5 rounded-lg">
                  <p className="font-extrabold text-3xl">{stats.onProcess}</p>
                  <p className="text-sm">Dalam Proses</p>
                </div>
                <div className="flex flex-col items-center gap-y-3 text-vexa-tone-45 bg-vexa-tone-54 border border-foreground/10 pt-6 pb-4 px-5 rounded-lg">
                  <p className="font-extrabold text-3xl">{stats.success}</p>
                  <p className="text-sm">Sukses</p>
                </div>
                <div className="flex flex-col items-center gap-y-3 text-vexa-tone-44 bg-vexa-tone-55 border border-foreground/10 pt-6 pb-4 px-5 rounded-lg">
                  <p className="font-extrabold text-3xl">{stats.failed}</p>
                  <p className="text-sm">Gagal</p>
                </div>
              </div>
            </div>

            {/* Transaksi Terkini Table */}
            <div className="flex flex-col gap-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-foreground">Transaksi Terkini</h2>
                <VexaControl type="button" onClick={() => setTab('orders')} className="text-xs text-brand-orange hover:underline cursor-pointer">
                  Lihat Semua
                </VexaControl>
              </div>
              <div className="bg-card border border-foreground/20 rounded-lg overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm tabular-nums">
                  <thead className="border-b border-foreground/15 text-foreground/60 text-xs">
                    <tr>
                      <th className="py-3.5 px-4">No. Invoice</th>
                      <th className="py-3.5 px-4">Produk</th>
                      <th className="py-3.5 px-4">Target</th>
                      <th className="py-3.5 px-4">Metode</th>
                      <th className="py-3.5 px-4 text-right">Total</th>
                      <th className="py-3.5 px-4">Status</th>
                      {isAdmin && <th className="py-3.5 px-4">Kelola Admin</th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-foreground/10">
                    {orders.slice(0, 10).map((ord) => (<tr key={ord.id} className="hover:bg-foreground/5 transition-colors">
                        <td className="py-3.5 px-4 font-mono font-bold text-foreground whitespace-nowrap">
                          {ord.id}
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-foreground">{ord.productName}</p>
                          <p className="text-xs text-foreground/60">{ord.itemName}</p>
                        </td>
                        <td className="py-3.5 px-4 text-foreground/80 font-mono text-xs">
                          {ord.targetAccount || '-'}
                        </td>
                        <td className="py-3.5 px-4 text-foreground/80 whitespace-nowrap">
                          {ord.paymentMethod}
                        </td>
                        <td className="py-3.5 px-4 text-right font-bold text-foreground whitespace-nowrap">
                          {formatRupiah(ord.grandTotal)}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          {renderStatusBadge(ord.status)}
                        </td>
                        {isAdmin && (<td className="py-3.5 px-4 whitespace-nowrap">
                            <select value={ord.status} onChange={(e) => handleStatusChange(ord.id, e.target.value)} className="rounded border border-foreground/20 bg-ink px-2 py-1 text-xs text-foreground cursor-pointer">
                              <option value="Menunggu Pembayaran">Menunggu Pembayaran</option>
                              <option value="Dalam Proses">Dalam Proses</option>
                              <option value="Berhasil · Terkirim Instan">Sukses</option>
                              <option value="Gagal">Gagal</option>
                            </select>
                          </td>)}
                      </tr>))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>)}

        {/* ORDERS TAB */}
        {tab === 'orders' && (<div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 justify-between">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 text-foreground/50 absolute left-3 top-1/2 -translate-y-1/2"/>
                <input type="search" value={orderSearch} onChange={(e) => setOrderSearch(e.target.value)} placeholder="Cari invoice, game, item..." className="w-full rounded-lg bg-card border border-foreground/20 pl-9 pr-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"/>
              </div>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg bg-card border border-foreground/20 px-3 py-2 text-sm text-foreground cursor-pointer">
                <option value="Semua">Semua Status</option>
                <option value="Menunggu Pembayaran">Menunggu Pembayaran</option>
                <option value="Dalam Proses">Dalam Proses</option>
                <option value="Berhasil · Terkirim Instan">Sukses</option>
                <option value="Gagal">Gagal</option>
              </select>
            </div>

            <div className="bg-card border border-foreground/20 rounded-lg overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm tabular-nums">
                <thead className="border-b border-foreground/15 text-foreground/60 text-xs">
                  <tr>
                    <th className="py-3.5 px-4">Tanggal</th>
                    <th className="py-3.5 px-4">Invoice</th>
                    <th className="py-3.5 px-4">Produk &amp; Item</th>
                    <th className="py-3.5 px-4">Metode</th>
                    <th className="py-3.5 px-4 text-right">Total</th>
                    <th className="py-3.5 px-4">Status</th>
                    {isAdmin && <th className="py-3.5 px-4">Aksi Admin</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-foreground/10">
                  {filteredOrders.map((ord) => (<tr key={ord.id} className="hover:bg-foreground/5">
                      <td className="py-3.5 px-4 text-foreground/65 whitespace-nowrap">
                        {formatDateId(ord.createdAt)}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-foreground whitespace-nowrap">
                        {ord.id}
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-foreground">{ord.productName}</p>
                        <p className="text-xs text-foreground/60">
                          {ord.itemName} · {ord.targetAccount}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-foreground/80 whitespace-nowrap">
                        {ord.paymentMethod}
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-foreground whitespace-nowrap">
                        {formatRupiah(ord.grandTotal)}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {renderStatusBadge(ord.status)}
                      </td>
                      {isAdmin && (<td className="py-3.5 px-4 whitespace-nowrap">
                          <select value={ord.status} onChange={(e) => handleStatusChange(ord.id, e.target.value)} className="rounded border border-foreground/20 bg-ink px-2 py-1 text-xs text-foreground cursor-pointer">
                            <option value="Menunggu Pembayaran">Menunggu Pembayaran</option>
                            <option value="Dalam Proses">Dalam Proses</option>
                            <option value="Berhasil · Terkirim Instan">Sukses</option>
                            <option value="Gagal">Gagal</option>
                          </select>
                        </td>)}
                    </tr>))}
                </tbody>
              </table>
            </div>
          </div>)}

        {/* ADMIN PRODUCTS CRUD TAB */}
        {tab === 'admin-products' && <AdminCatalogCrud />}

        {/* DEPOSIT TAB */}
        {tab === 'deposit' && (<div className="max-w-xl bg-card border border-foreground/20 rounded-lg p-6 space-y-5">
            <div className="flex items-center gap-3 pb-4 border-b border-foreground/15">
              <VexaImage src="/__l5e/assets-v1/56c1d18d-c9af-4c75-8773-4f9597a1183d/81400a9b3630_vexa-coin.webp" alt="Vexa Credits" className="w-11 h-11 object-contain"/>
              <div>
                <p className="text-xs text-foreground/65">Saldo Saat Ini</p>
                <p className="text-xl font-extrabold text-foreground tabular-nums">
                  {formatRupiah(user.current_saldo)}
                </p>
              </div>
            </div>

            {depositSuccess && (<div className="rounded-lg bg-success-rich-500/20 border border-success-rich-400 p-3 text-xs text-success-rich-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0"/>
                <span>{depositSuccess}</span>
              </div>)}

            <form onSubmit={handleDepositSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-foreground/80 mb-2">
                  Pilih Nominal Deposit Cepat
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {DEPOSIT_AMOUNTS.map((amt) => (<VexaControl key={amt} type="button" onClick={() => setDepositAmount(amt)} className={`py-2 px-3 rounded-md border text-xs font-bold tabular-nums cursor-pointer ${depositAmount === amt
                    ? 'border-primary bg-primary/25 text-foreground'
                    : 'border-foreground/15 bg-ink/40 text-foreground/75 hover:border-foreground/40'}`}>
                      {formatRupiah(amt)}
                    </VexaControl>))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground/80 mb-1.5">
                  Nominal Custom (Min. Rp 10.000 · Maks. Rp 10.000.000)
                </label>
                <input type="number" min={10000} max={10000000} step={5000} value={depositAmount} onChange={(e) => setDepositAmount(Number(e.target.value) || 0)} className="w-full rounded-md bg-ink/50 border border-foreground/20 px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary tabular-nums"/>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground/80 mb-1.5">
                  Metode Pembayaran
                </label>
                <select value={depositMethod} onChange={(e) => setDepositMethod(e.target.value)} className="w-full rounded-md bg-ink border border-foreground/20 px-4 py-2.5 text-sm text-foreground">
                  <option value="QRIS">QRIS (Instan 24 Jam)</option>
                  <option value="BCA VA">BCA Virtual Account</option>
                  <option value="BNI VA">BNI Virtual Account</option>
                  <option value="MANDIRI VA">Mandiri Virtual Account</option>
                </select>
              </div>

              <VexaButton type="submit" disabled={depositing} variant="primary" className="w-full justify-center py-2.5 font-bold">
                {depositing ? 'Menyimpan ke Server...' : 'Konfirmasi Deposit Vexa Credits'}
              </VexaButton>
            </form>
          </div>)}

        {/* MUTASI TAB */}
        {tab === 'mutasi' && (<div className="bg-card border border-foreground/20 rounded-lg overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm tabular-nums">
              <thead className="border-b border-foreground/15 text-foreground/60 text-xs">
                <tr>
                  <th className="py-3.5 px-4">Tanggal</th>
                  <th className="py-3.5 px-4">ID</th>
                  <th className="py-3.5 px-4">Tipe</th>
                  <th className="py-3.5 px-4">Keterangan</th>
                  <th className="py-3.5 px-4 text-right">Nominal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-foreground/10">
                {mutations.map((m) => (<tr key={m.id} className="hover:bg-foreground/5">
                    <td className="py-3.5 px-4 text-foreground/65">{formatDateId(m.createdAt)}</td>
                    <td className="py-3.5 px-4 font-mono">{m.id}</td>
                    <td className="py-3.5 px-4">{m.type}</td>
                    <td className="py-3.5 px-4 text-foreground/85">{m.description}</td>
                    <td className={`py-3.5 px-4 text-right font-bold ${m.amount >= 0 ? 'text-vexa-tone-45' : 'text-vexa-tone-44'}`}>
                      {m.amount >= 0 ? `+${formatRupiah(m.amount)}` : formatRupiah(m.amount)}
                    </td>
                  </tr>))}
              </tbody>
            </table>
          </div>)}

        {/* AFFILIATE TAB */}
        {tab === 'affiliate' && (<div className="max-w-2xl bg-card border border-foreground/20 rounded-lg p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-foreground">Program Affiliate VexaGame</h2>
            <p className="text-sm text-foreground/75 leading-relaxed">
              Bagikan link referral Anda dan dapatkan komisi Vexa Credits dari setiap transaksi sukses
              pengguna baru.
            </p>
            <div className="p-4 rounded-lg bg-ink/50 border border-foreground/15 flex items-center justify-between gap-3">
              <span className="font-mono text-xs sm:text-sm text-brand-orange truncate">
                https://vexagame.com/?ref={user.id}
              </span>
              <Link href="/affiliate">
                <VexaButton type="button" variant="secondary" className="text-xs">
                  Info Program
                </VexaButton>
              </Link>
            </div>
          </div>)}

        {/* PROFILE TAB */}
        {tab === 'profile' && (<form onSubmit={handleProfileSave} className="max-w-xl bg-card border border-foreground/20 rounded-lg p-6 space-y-4">
            {profileSaved && (<div className="rounded-lg bg-success-rich-500/20 border border-success-rich-400 p-3 text-xs text-success-rich-300">
                {profileSaved}
              </div>)}
            <div>
              <label className="block text-xs font-semibold text-foreground/80 mb-1.5">Email</label>
              <input type="email" disabled value={user.email} className="w-full rounded-md bg-ink/30 border border-foreground/10 px-4 py-2.5 text-sm text-foreground/60"/>
            </div>
            <div>
              <label className="block text-xs font-semibold text-foreground/80 mb-1.5">Nama Lengkap</label>
              <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full rounded-md bg-ink/50 border border-foreground/20 px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary"/>
            </div>
            <div>
              <label className="block text-xs font-semibold text-foreground/80 mb-1.5">No WhatsApp</label>
              <input type="tel" value={editPhone} onChange={(e) => setEditPhone(e.target.value)} className="w-full rounded-md bg-ink/50 border border-foreground/20 px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary"/>
            </div>
            <VexaButton type="submit" disabled={savingProfile} variant="primary" className="font-bold">
              {savingProfile ? 'Menyimpan...' : 'Simpan Perubahan'}
            </VexaButton>
          </form>)}

        {/* SETTINGS TAB */}
        {tab === 'settings' && (<div className="max-w-xl bg-card border border-foreground/20 rounded-lg p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-foreground">Pengaturan Keamanan Akun</h2>
            <p className="text-sm text-foreground/75">
              Status Role Terverifikasi: <strong className="text-brand-orange">{user.role}</strong>
            </p>
            <p className="text-xs text-foreground/65 leading-relaxed">
              Akun Anda diamankan melalui Lovable Cloud Google Authentication dan Lovable Cloud Security
              Rules. Seluruh mutasi Vexa Credits dan pesanan tersinkron langsung di server cloud.
            </p>
          </div>)}
      </div>
    </div>);
}
