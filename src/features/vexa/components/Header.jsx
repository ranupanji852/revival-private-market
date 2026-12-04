import { VexaControl } from './VexaControl';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { X, LayoutGrid, LogOut, ChevronDown, ReceiptText, Wallet } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { getAllCatalogProducts, resolveProductHref, useCatalogVersion } from '../data/catalog';
import { VexaImage } from './VexaImage';
import { useAuth } from '../lib/auth';
import { formatRupiah } from '../lib/format';
function NavSearchSvg({ className = 'stroke-vexa-tone-8' }) {
    return (<svg className={className} width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 12.5C9.76142 12.5 12 10.2614 12 7.5C12 4.73858 9.76142 2.5 7 2.5C4.23858 2.5 2 4.73858 2 7.5C2 10.2614 4.23858 12.5 7 12.5Z" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10.5356 11.0356L14 14.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function HamburgerSvg({ className = '' }) {
    return (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className={`size-6 ${className}`}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/>
    </svg>);
}
function HomeGradientIcon() {
    return (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12.6953 2.3125C12.2852 1.98047 11.7148 1.98047 11.3047 2.3125L3.30469 8.8125C3.11133 8.96875 3 9.20508 3 9.45508V20C3 20.5527 3.44727 21 4 21H9C9.55273 21 10 20.5527 10 20V15H14V20C14 20.5527 14.4473 21 15 21H20C20.5527 21 21 20.5527 21 20V9.45508C21 9.20508 20.8887 8.96875 20.6953 8.8125L12.6953 2.3125Z" fill="url(#vexa_nav_home_grad)"/>
      <defs>
        <linearGradient id="vexa_nav_home_grad" x1="20" y1="2" x2="10" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0.07" stopColor="var(--brand-pink)"/>
          <stop offset="0.2" stopColor="var(--primary)"/>
          <stop offset="0.54" stopColor="var(--brand-hot)"/>
          <stop offset="0.72" stopColor="var(--brand-orange)"/>
        </linearGradient>
      </defs>
    </svg>);
}
function ProdukGradientIcon() {
    return (<svg width="20" height="20" viewBox="0 0 23 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.0962 6.44313L12.19 2.11716C11.9788 2.00043 11.7413 1.93921 11.5 1.93921C11.2587 1.93921 11.0212 2.00043 10.81 2.11716L2.90375 6.44493C2.67796 6.56847 2.48948 6.75036 2.358 6.97162C2.22652 7.19288 2.15678 7.44542 2.15601 7.70281V16.2972C2.15678 16.5546 2.22652 16.8071 2.358 17.0284C2.48948 17.2496 2.67796 17.4315 2.90375 17.5551L10.81 21.8828C11.0212 21.9996 11.2587 22.0608 11.5 22.0608C11.7413 22.0608 11.9788 21.9996 12.19 21.8828L20.0962 17.5551C20.322 17.4315 20.5105 17.2496 20.642 17.0284C20.7735 16.8071 20.8432 16.5546 20.844 16.2972V7.70281C20.8432 7.44542 20.7735 7.19288 20.642 6.97162C20.5105 6.75036 20.322 6.56847 20.0962 6.44493V6.44313Z" fill="url(#vexa_nav_prod_grad)"/>
      <defs>
        <linearGradient id="vexa_nav_prod_grad" x1="20" y1="2" x2="10" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0.07" stopColor="var(--brand-pink)"/>
          <stop offset="0.2" stopColor="var(--primary)"/>
          <stop offset="0.54" stopColor="var(--brand-hot)"/>
          <stop offset="0.72" stopColor="var(--brand-orange)"/>
        </linearGradient>
      </defs>
    </svg>);
}
function ActiveNavGradientDot() {
    return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="7" fill="url(#vexa_nav_dot_grad)"/>
      <defs>
        <linearGradient id="vexa_nav_dot_grad" x1="18" y1="5" x2="6" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0.07" stopColor="var(--brand-pink)"/>
          <stop offset="0.2" stopColor="var(--primary)"/>
          <stop offset="0.54" stopColor="var(--brand-hot)"/>
          <stop offset="0.72" stopColor="var(--brand-orange)"/>
        </linearGradient>
      </defs>
    </svg>);
}
export function Header() {
    const { pathname, navigate } = useRouter();
    const { user, logout } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchModalOpen, setSearchModalOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
    const desktopSearchRef = useRef(null);
    const accountMenuRef = useRef(null);
    useEffect(() => {
        const handlePointerDown = (e) => {
            if (desktopSearchRef.current && !desktopSearchRef.current.contains(e.target)) {
                setSearchOpen(false);
            }
            if (accountMenuRef.current && !accountMenuRef.current.contains(e.target)) {
                setAccountDropdownOpen(false);
            }
        };
        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setSearchModalOpen(true);
            }
            if (e.key === 'Escape') {
                setSearchOpen(false);
                setSearchModalOpen(false);
                setMobileMenuOpen(false);
                setAccountDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);
    const catalogVersion = useCatalogVersion();
    const allSearchProducts = useMemo(() => {
        void catalogVersion;
        return getAllCatalogProducts().map((p) => ({
            id: p.id,
            name: p.name,
            slug: p.slug,
            picture_url: p.picture_url,
            cat: p.category_name,
        }));
    }, [catalogVersion]);
    const searchResults = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q)
            return allSearchProducts.slice(0, 12);
        return allSearchProducts.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 12);
    }, [searchQuery, allSearchProducts]);
    const handleProductClick = (slug) => {
        setSearchOpen(false);
        setSearchModalOpen(false);
        setSearchQuery('');
        setMobileMenuOpen(false);
        navigate(resolveProductHref(slug));
    };
    const handleLogout = () => {
        setAccountDropdownOpen(false);
        setMobileMenuOpen(false);
        logout();
        navigate('/login');
    };
    const isHomeActive = pathname === '/';
    const isProdukActive = pathname === '/produk' || pathname.startsWith('/topup/') || pathname.startsWith('/joki/');
    const isOrderActive = pathname === '/order';
    const isBlogActive = pathname.startsWith('/blog');
    const isAkunActive = pathname.startsWith('/beli-akun');
    const navLinkClass = (active) => active
        ? 'inline-flex items-center gap-1 py-2 px-3 rounded-md bg-vexa-tone-11 text-foreground'
        : 'text-foreground/95 hover:text-foreground transition-colors';
    return (<>
      <nav id="top-nav" className="shrink-0 flex relative z-50" style={{
            backgroundImage: 'var(--vexa-effect-1)',
            height: 90,
        }}>
        <div className="container relative z-10 mx-auto w-full max-w-screen-2xl px-4 md:px-8 2xl:px-3 flex items-center justify-between">
          {/* Left: Logo + Inline Search */}
          <div className="flex items-center gap-5">
            <Link href="/" className="shrink-0">
              <picture>
                <source media="(min-width: 768px)" srcSet="/__l5e/assets-v1/b4685c25-c19a-410b-9e16-930c4a14e783/685ad2173f59_vexagame-logo-animated.webp"/>
                <VexaImage src="/__l5e/assets-v1/4b93242d-41d4-418d-838c-0cd0c1404569/2bba9d47b912_vexagame-logo.webp" alt="VexaGame Logo" className="w-[176px] h-auto"/>
              </picture>
            </Link>

            {/* Desktop Search */}
            <div ref={desktopSearchRef} className="relative bg-vexa-tone-14 flex-grow rounded-md hidden md:flex md:w-[448px] lg:max-xl:hidden xl:w-[384px]">
              <div className="flex items-center justify-center py-3 px-3">
                <NavSearchSvg />
              </div>
              <input type="search" id="nav-search-product" value={searchQuery} onChange={(e) => {
            setSearchQuery(e.target.value);
            setSearchOpen(true);
        }} onFocus={() => setSearchOpen(true)} placeholder="Cari produk di sini" className="flex-grow bg-transparent px-4 py-3 pl-0 text-sm text-foreground placeholder:text-vexa-tone-8 focus:outline-none"/>
              {searchOpen && (<div className="absolute left-0 right-0 top-full mt-2 w-[32rem] max-w-[90vw] z-[99999] rounded-md bg-ink/85 backdrop-blur-sm border border-foreground/15 shadow-2xl p-3 vexa-modal-enter">
                  {searchResults.length > 0 ? (<ul className="space-y-1 max-h-80 overflow-y-auto">
                      {searchResults.map((item) => (<li key={item.id}>
                          <VexaControl type="button" onClick={() => handleProductClick(item.slug)} className="w-full flex items-center gap-3 px-2.5 py-2 rounded hover:bg-foreground/15 text-left transition-colors cursor-pointer">
                            <VexaImage src={item.picture_url} alt={item.name} className="w-10 h-10 rounded object-cover shrink-0"/>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-foreground truncate">{item.name}</p>
                              <p className="text-xs text-foreground/60">{item.cat}</p>
                            </div>
                          </VexaControl>
                        </li>))}
                    </ul>) : (<div className="p-4 text-sm text-foreground/70">Produk tidak ditemukan...</div>)}
                </div>)}
            </div>
          </div>

          {/* Mobile & Tablet Right Controls */}
          <div className="flex items-center gap-x-6 lg:hidden">
            <VexaControl type="button" onClick={() => setSearchModalOpen(true)} aria-label="Cari Produk" className="md:hidden cursor-pointer text-foreground hover:opacity-80 transition-opacity">
              <NavSearchSvg className="stroke-foreground w-6 h-6"/>
            </VexaControl>
            <VexaControl type="button" aria-label="Open Menu" aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((v) => !v)} className="lg:hidden cursor-pointer text-foreground hover:opacity-80 transition-opacity">
              <HamburgerSvg />
            </VexaControl>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:block">
            <ul className="flex items-center gap-4 text-sm">
              <li>
                <Link href="/" className={navLinkClass(isHomeActive)}>
                  {isHomeActive && <HomeGradientIcon />}
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link href="/produk" className={navLinkClass(isProdukActive)}>
                  {isProdukActive && <ProdukGradientIcon />}
                  <span>Produk</span>
                </Link>
              </li>
              <li>
                <Link href="/order" className={navLinkClass(isOrderActive)}>
                  {isOrderActive && <ActiveNavGradientDot />}
                  <span>Cek Pesanan</span>
                </Link>
              </li>
              <li>
                <Link href="/blog" className={navLinkClass(isBlogActive)}>
                  {isBlogActive && <ActiveNavGradientDot />}
                  <span>Artikel</span>
                </Link>
              </li>
              <li>
                <Link href="/produk?category=akun" className={navLinkClass(isAkunActive)}>
                  {isAkunActive && <ActiveNavGradientDot />}
                  <span>Beli Akun</span>
                </Link>
              </li>
              <li>
                <a href="https://t.me/vexagame_cs?text=Min%20Vexa%20Mau%20Jual%20Akun" target="_blank" rel="noopener noreferrer" className={navLinkClass(false)}>
                  <span>Jual Akun</span>
                </a>
              </li>
              <li className="lg:max-xl:block hidden">
                <VexaControl type="button" onClick={() => setSearchModalOpen(true)} className="flex items-center justify-center gap-x-2 cursor-pointer text-foreground">
                  <NavSearchSvg className="stroke-foreground w-6 h-6"/>
                  <span>Cari</span>
                </VexaControl>
              </li>
              <li className="flex items-center justify-between gap-x-3">
                {user ? (<div ref={accountMenuRef} className="relative">
                    <VexaControl type="button" onClick={() => setAccountDropdownOpen((v) => !v)} className="flex items-center gap-2 rounded-full bg-ink/35 border border-foreground/15 py-1 pl-1 pr-3 hover:border-primary transition-colors cursor-pointer">
                      <VexaImage src="/assets/img/33a4474e0c9a_vexa_princess_ava.webp" alt="princess chara avatar" className="w-8 h-8 rounded-full object-cover"/>
                      <span className="text-xs font-semibold text-foreground max-w-[110px] truncate">
                        {user.name}
                      </span>
                      <ChevronDown className={`w-3.5 h-3.5 text-foreground/75 transition-transform duration-150 ${accountDropdownOpen ? 'rotate-180' : ''}`}/>
                    </VexaControl>

                    {accountDropdownOpen && (<div className="absolute right-0 top-full mt-2 w-60 rounded-lg bg-card border border-foreground/20 shadow-2xl p-2 z-50 vexa-modal-enter">
                        <div className="px-3 py-2 border-b border-foreground/10 mb-1">
                          <p className="text-xs font-bold text-foreground truncate">
                            {user.name}{' '}
                            <span className="text-brand-orange">({user.role})</span>
                          </p>
                          <p className="text-[11px] text-foreground/60 truncate">{user.email}</p>
                          <p className="text-[11px] text-success-rich-400 font-semibold mt-1 tabular-nums">
                            Saldo: {formatRupiah(user.current_saldo)}
                          </p>
                        </div>

                        <Link href="/dashboard" onClick={() => setAccountDropdownOpen(false)} className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs text-foreground/85 hover:bg-foreground/10 hover:text-foreground transition-colors">
                          <LayoutGrid className="w-4 h-4"/>
                          <span>Dashboard</span>
                        </Link>
                        <Link href="/dashboard/order" onClick={() => setAccountDropdownOpen(false)} className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs text-foreground/85 hover:bg-foreground/10 hover:text-foreground transition-colors">
                          <ReceiptText className="w-4 h-4"/>
                          <span>Transaksi</span>
                        </Link>
                        <Link href="/dashboard/deposit" onClick={() => setAccountDropdownOpen(false)} className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs text-foreground/85 hover:bg-foreground/10 hover:text-foreground transition-colors">
                          <Wallet className="w-4 h-4"/>
                          <span>Deposit Saldo</span>
                        </Link>
                        <VexaControl type="button" onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2 mt-1 rounded-lg text-xs text-danger-400 hover:bg-danger-500/10 transition-colors cursor-pointer">
                          <LogOut className="w-4 h-4"/>
                          <span>Sign Out</span>
                        </VexaControl>
                      </div>)}
                  </div>) : (<Link href="/login" className="px-4 py-2 cursor-pointer inline-flex shrink-0 text-sm gap-x-2 items-center rounded-md text-foreground hover:brightness-90 active:brightness-75 transition-all" style={{
                boxShadow: 'var(--vexa-effect-2)',
                backgroundImage: 'var(--vexa-effect-3)',
            }}>
                    <span>Login</span>
                  </Link>)}
              </li>
            </ul>
          </nav>
        </div>

        {/* Left Slide-In Mobile Drawer (#collapse-nav) */}
        <div className={`z-[100] lg:hidden fixed inset-0 bg-ink/50 transition-opacity duration-150 ${mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setMobileMenuOpen(false)}>
          <nav id="collapse-nav" onClick={(e) => e.stopPropagation()} className={`h-full bg-vexa-tone-17 w-[80%] transform transition-transform duration-150 overflow-y-auto ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <ul className="flex flex-col gap-y-6 px-6 py-6 text-sm text-foreground">
              <li>
                <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/produk" onClick={() => setMobileMenuOpen(false)}>
                  Produk
                </Link>
              </li>
              <li>
                <Link href="/order" onClick={() => setMobileMenuOpen(false)}>
                  Cek Pesanan
                </Link>
              </li>
              <li>
                <Link href="/blog" onClick={() => setMobileMenuOpen(false)}>
                  Artikel
                </Link>
              </li>
              <li>
                <Link href="/produk?category=akun" onClick={() => setMobileMenuOpen(false)}>
                  Beli Akun
                </Link>
              </li>
              <li>
                <a href="https://t.me/vexagame_cs?text=Min%20Vexa%20Mau%20Jual%20Akun" target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}>
                  Jual Akun
                </a>
              </li>

              {/* Exact AccountMenuMobile matching live site */}
              <li className="flex flex-col gap-3">
                {user ? (<div className="flex flex-col p-3 bg-ink/30 rounded-lg border border-foreground/10">
                    <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 hover:opacity-80 transition-opacity pb-3 border-b border-foreground/10">
                      <VexaImage src="/assets/img/33a4474e0c9a_vexa_princess_ava.webp" alt="princess chara avatar" className="w-10 h-10 rounded-full object-cover shrink-0"/>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{user.name}</p>
                        <p className="text-xs text-foreground/60 truncate">{user.email}</p>
                      </div>
                    </Link>
                    <VexaControl type="button" onClick={handleLogout} className="flex items-center gap-3 px-3 py-2 mt-3 rounded-lg text-sm text-danger-400 hover:bg-danger-500/10 transition-colors cursor-pointer">
                      <LogOut className="w-5 h-5"/>
                      <span>Sign Out</span>
                    </VexaControl>
                  </div>) : (<Link href="/login" onClick={() => setMobileMenuOpen(false)} className="px-4 py-2 cursor-pointer inline-flex justify-center text-sm gap-x-2 items-center rounded-md text-foreground w-full hover:brightness-90 active:brightness-75 transition-all" style={{
                boxShadow: 'var(--vexa-effect-4)',
                backgroundImage: 'var(--vexa-effect-5)',
            }}>
                    <span>Login</span>
                  </Link>)}
              </li>
            </ul>
          </nav>
        </div>
      </nav>

      {/* Search Modal (Mobile & Ctrl+K) */}
      {searchModalOpen && (<div className="fixed inset-0 z-[110] flex items-start justify-center bg-ink/80 backdrop-blur-sm p-4 pt-14" onClick={() => setSearchModalOpen(false)}>
          <div className="w-full max-w-lg max-h-[80vh] flex flex-col rounded-lg border-2 border-primary bg-vexa-tone-6 p-5 shadow-2xl vexa-modal-enter" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-extrabold text-foreground">Search</h3>
              <VexaControl type="button" onClick={() => {
                setSearchModalOpen(false);
                setSearchQuery('');
            }} className="p-1.5 rounded-lg hover:bg-foreground/10 cursor-pointer text-foreground">
                <X className="w-5 h-5"/>
              </VexaControl>
            </div>
            <input type="search" autoFocus value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Cari produk" className="w-full rounded-md bg-vexa-tone-14 px-4 py-3 text-sm text-foreground placeholder:text-vexa-tone-8 focus:outline-none focus:ring-2 focus:ring-primary mb-4"/>
            <div className="flex-1 space-y-4 overflow-y-auto pr-1">
              {searchResults.length > 0 ? (searchResults.map((item) => (<VexaControl key={item.id} type="button" onClick={() => handleProductClick(item.slug)} className="w-full flex cursor-pointer items-center gap-x-4 rounded p-1.5 hover:bg-foreground/15 text-left transition-colors">
                    <VexaImage src={item.picture_url} alt={item.name} className="h-16 w-16 rounded object-cover shrink-0"/>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">{item.name}</p>
                      <p className="text-xs text-foreground/60">{item.cat}</p>
                    </div>
                  </VexaControl>))) : (<p className="text-sm text-foreground/60 py-4 text-center">Produk tidak ditemukan...</p>)}
            </div>
          </div>
        </div>)}
    </>);
}
