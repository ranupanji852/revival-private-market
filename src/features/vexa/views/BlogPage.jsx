import { VexaControl } from '../components/VexaControl';
import React, { useMemo, useState } from 'react';
import { ChevronRight, ArrowLeft } from 'lucide-react';
import { BLOG_DATA } from '../data/blogData';
import { Link } from '../lib/router';
import { formatDateId, stripHtml } from '../lib/format';
import { VexaImage } from '../components/VexaImage';
export function BlogPage({ articleSlug }) {
    const [selectedCategory, setSelectedCategory] = useState('Semua');
    const [sortBy, setSortBy] = useState('latest');
    const [searchQuery, setSearchQuery] = useState('');
    const activeArticle = useMemo(() => {
        if (!articleSlug)
            return null;
        return BLOG_DATA.find((b) => b.slug === articleSlug) || null;
    }, [articleSlug]);
    const categories = useMemo(() => {
        const cats = Array.from(new Set(BLOG_DATA.map((b) => b.category)));
        return ['Semua', ...cats];
    }, []);
    const filteredBlogs = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        let list = BLOG_DATA.filter((b) => {
            if (selectedCategory !== 'Semua' && b.category !== selectedCategory)
                return false;
            if (q) {
                return (b.title.toLowerCase().includes(q) ||
                    b.excerpt.toLowerCase().includes(q) ||
                    b.category.toLowerCase().includes(q));
            }
            return true;
        });
        if (sortBy === 'popular') {
            list = [...list].sort((a, b) => (b.views || 0) - (a.views || 0));
        }
        else {
            list = [...list].sort((a, b) => new Date(b.post_date).getTime() - new Date(a.post_date).getTime());
        }
        return list;
    }, [selectedCategory, sortBy, searchQuery]);
    const relatedArticles = useMemo(() => {
        if (!activeArticle)
            return [];
        const sameCat = BLOG_DATA.filter((b) => b.slug !== activeArticle.slug && b.category === activeArticle.category);
        const others = BLOG_DATA.filter((b) => b.slug !== activeArticle.slug && b.category !== activeArticle.category);
        return [...sameCat, ...others].slice(0, 4);
    }, [activeArticle]);
    const tocHeadings = useMemo(() => {
        if (!activeArticle?.content)
            return [];
        const matches = Array.from(activeArticle.content.matchAll(/<h2[^>]*>(.*?)<\/h2>/gi));
        return matches
            .map((m, idx) => ({
            id: `section-${idx + 1}`,
            text: stripHtml(m[1]),
        }))
            .filter((h) => h.text.length > 0);
    }, [activeArticle]);
    if (articleSlug && activeArticle) {
        return (<div className="container relative z-10 mx-auto w-full max-w-screen-xl px-4 md:px-8 pt-6 pb-16">
        <nav aria-label="breadcrumb" className="mb-6">
          <ol className="flex items-center text-xs sm:text-sm overflow-x-auto whitespace-nowrap">
            <li className="flex items-center">
              <Link href="/" className="text-vexa-tone-36 font-semibold hover:underline">
                Beranda
              </Link>
              <ChevronRight className="w-4 h-4 mx-1.5 text-foreground/60 shrink-0"/>
            </li>
            <li className="flex items-center">
              <Link href="/blog" className="text-foreground/80 hover:text-foreground">
                Artikel
              </Link>
              <ChevronRight className="w-4 h-4 mx-1.5 text-foreground/60 shrink-0"/>
            </li>
            <li className="text-foreground font-semibold truncate">{activeArticle.title}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <article className="lg:col-span-8 rounded-2xl border-2 border-primary vexa-panel p-5 sm:p-8">
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-orange hover:underline mb-4">
              <ArrowLeft className="w-4 h-4"/>
              <span>Semua Artikel</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2 text-xs text-foreground/70 mb-2">
              <span className="font-semibold text-vexa-tone-41">{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <time>{formatDateId(activeArticle.post_date)}</time>
            </div>

            <h1 className="text-xl sm:text-3xl font-extrabold text-foreground leading-snug mb-5">
              {activeArticle.title}
            </h1>

            <div className="rounded-lg overflow-hidden mb-6 border border-foreground/15">
              <VexaImage src={activeArticle.cover_url} alt={activeArticle.title} className="w-full max-h-[440px] object-cover"/>
            </div>

            {tocHeadings.length > 0 && (<div className="mb-6 rounded-lg border border-foreground/15 bg-ink/40 p-4">
                <p className="text-sm font-bold text-foreground mb-2">Daftar Isi Artikel</p>
                <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm text-foreground/80">
                  {tocHeadings.map((h) => (<li key={h.id}>{h.text}</li>))}
                </ol>
              </div>)}

            <div id="blog-content-body" className="text-sm sm:text-base text-foreground/90 vexa-rich-text" dangerouslySetInnerHTML={{
                __html: activeArticle.content ||
                    '<p>Baca tips & berita game terkini bersama VexaGame.</p>',
            }}/>
          </article>

          {/* Sidebar: Rekomendasi Top Up + Artikel Lain */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="rounded-2xl border-2 border-primary vexa-panel p-5">
              <h2 className="text-base font-extrabold text-foreground mb-3">
                Top Up Hemat di VexaGame
              </h2>
              <p className="text-xs text-foreground/75 leading-relaxed mb-4">
                Nikmati top up Diamond, UC, Genesis Crystal, Robux, dan produk digital tercepat
                dengan garansi resmi 24 jam nonstop.
              </p>
              <Link href="/produk" className="inline-flex w-full justify-center items-center py-2.5 px-4 rounded-md vexa-btn-gradient text-xs sm:text-sm font-bold text-foreground hover:brightness-90 transition-all">
                Jelajahi Semua Produk
              </Link>
            </div>

            <div className="rounded-2xl border-2 border-primary vexa-panel p-5">
              <h2 className="text-base font-extrabold text-foreground mb-4">Artikel Terkait</h2>
              <div className="space-y-3">
                {relatedArticles.map((rel) => (<Link key={rel.id} href={`/blog/${rel.slug}`} className="flex gap-3 p-2 rounded-lg hover:bg-foreground/10 transition-colors group">
                    <VexaImage src={rel.cover_url} alt={rel.title} className="w-20 h-14 rounded object-cover shrink-0"/>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-foreground line-clamp-2 group-hover:text-vexa-tone-41">
                        {rel.title}
                      </p>
                      <time className="text-[11px] text-foreground/60 block mt-1">
                        {formatDateId(rel.post_date)}
                      </time>
                    </div>
                  </Link>))}
              </div>
            </div>
          </aside>
        </div>
      </div>);
    }
    return (<div className="container relative z-10 mx-auto w-full max-w-screen-2xl px-4 md:px-8 2xl:px-3 pt-6 pb-16">
      <nav aria-label="breadcrumb" className="mb-4 shadow-none">
        <ol className="list-none text-sm p-0 inline-flex items-center whitespace-nowrap">
          <li className="flex items-center">
            <Link href="/" className="text-vexa-tone-36 font-medium hover:underline">
              Beranda
            </Link>
            <ChevronRight className="w-4 h-4 mx-2 text-foreground/75"/>
          </li>
          <li className="flex items-center">
            <Link href="/blog" className="text-foreground hover:text-danger-500">
              Artikel
            </Link>
          </li>
        </ol>
      </nav>

      {/* Live Heading + Underline + Sort Selector */}
      <div className="mb-6 mt-7 grid gap-4 sm:mb-8 sm:mt-9 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
        <div className="min-w-0">
          <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl text-foreground">
            Artikel VexaGame: Berita, Panduan, dan Tips
          </h1>
          <VexaImage src="/__l5e/assets-v1/08856a86-8547-4a4e-b5a1-43764608c596/4e4d48c152fe_category-title-underline.svg" alt="" className="mt-3 h-1 w-[min(399px,100%)] object-contain"/>
        </div>

        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3">
          <input type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Cari artikel..." aria-label="Cari artikel" className="rounded-sm border border-foreground/20 bg-neutral-950 px-3 py-2 text-sm text-foreground placeholder:text-foreground/45 focus:outline-none focus:border-primary w-44 sm:w-52"/>
          <label className="flex items-center gap-2 whitespace-nowrap text-sm text-foreground">
            <span>Urutkan</span>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="rounded-sm border border-foreground/20 bg-neutral-950 px-3 py-2 text-foreground focus:outline-none cursor-pointer">
              <option value="latest">Terbaru</option>
              <option value="popular">Terpopuler</option>
            </select>
          </label>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-7">
        {categories.map((cat) => (<VexaControl key={cat} type="button" onClick={() => setSelectedCategory(cat)} className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${selectedCategory === cat
                ? 'vexa-btn-gradient border-brand-orange text-foreground'
                : 'border-foreground/20 bg-neutral-950/80 text-foreground/80 hover:border-primary hover:text-foreground'}`}>
            {cat}
          </VexaControl>))}
      </div>

      {/* Latest Updates Ribbon & Cards Grid matching live /blog */}
      <section aria-labelledby="latest-updates" className="mb-8">
        <div className="relative flex items-center w-full bg-no-repeat bg-[length:100%_100%] bg-right-top mb-4 h-11 rounded-sm px-4 sm:mb-5 sm:h-12 sm:px-6 lg:h-12" style={{ backgroundImage: 'url(/__l5e/assets-v1/c1664a9f-ac80-4718-9418-dc61fe442f6f/a5098b9313f2_ribbon.webp)' }}>
          <VexaImage src="/__l5e/assets-v1/7315f2db-8810-4de2-9a0d-2933d149017b/d507d88d1e7b_latest-updates.svg" alt="" className="mr-3 h-6 w-6 object-contain"/>
          <h2 className="text-base font-bold sm:text-lg text-foreground">
            <span id="latest-updates">Artikel Terbaru</span>
          </h2>
        </div>

        {filteredBlogs.length > 0 ? (<div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {filteredBlogs.map((blog) => {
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
          </div>) : (<div className="rounded-lg border border-foreground/15 bg-neutral-950/80 p-8 text-center text-sm text-foreground/70">
            Artikel dengan kata kunci tersebut tidak ditemukan.
          </div>)}
      </section>
    </div>);
}
