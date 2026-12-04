import React from 'react';
import { Link } from '../lib/router';
import { HOME_DATA } from '../data/homeData';
import { VexaImage } from './VexaImage';
const FOOTER_PAYMENTS = [
    { alt: 'ShopeePay', src: '/__l5e/assets-v1/8eaec9c8-d9a0-407c-99eb-6707c7ddeb16/87a177a13398_payment-shopee.webp' },
    { alt: 'BCA', src: '/__l5e/assets-v1/d49e8efd-711a-4f09-b289-660a1e5a42ff/3a626da4dcd6_payment-bca.webp' },
    { alt: 'BNI', src: '/__l5e/assets-v1/da2f69e4-f46c-4a96-8327-a4cbac912545/a3071abb4a14_payment-bni.webp' },
    { alt: 'PermataBank', src: '/__l5e/assets-v1/3566b377-5f16-47b9-bdca-cd79e0a9261d/8a295f477768_payment-permatabank.webp' },
    { alt: 'LinkAja', src: '/__l5e/assets-v1/0be35204-846e-4edb-bc92-266a0887b334/5410416e6ec0_payment-linkaja.webp' },
    { alt: 'DANA', src: '/__l5e/assets-v1/75297f22-a343-432e-b460-193b585a3b90/988f1ce08595_payment-dana.webp' },
    { alt: 'QRIS', src: '/__l5e/assets-v1/1e352dd9-9a5f-4d81-af27-a21999e17474/8c6bfd52f02f_payment-qris.webp' },
    { alt: 'BRI', src: '/__l5e/assets-v1/300f23e7-6a7a-400e-ac3d-f77f6ef2b78a/174c6d014f99_payment-bri.webp' },
    { alt: 'Alfamart', src: '/__l5e/assets-v1/fd17f8e8-0799-40ee-9883-a4a1eabacfc2/b6180975ae7f_payment-alfamart.webp' },
    { alt: 'Mandiri', src: '/__l5e/assets-v1/5c80f0ec-1ad7-4219-a518-f784eb2398e8/3e51bee07383_payment-mandiri.webp' },
];
export function Footer({ descriptionHtml }) {
    return (<footer className="mt-12">
      <VexaImage src="/__l5e/assets-v1/55e5bfec-049a-4a1a-bb21-54bec7fd03c8/b7ff5d6120a7_vexagame-footer-bg.webp" alt="VexaGame Footer Banner" className="w-full min-h-20 lg:min-h-64 h-auto object-cover"/>
      <div className="bg-vexa-tone-6">
        <div className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-hidden px-4 md:px-8 2xl:px-6 py-12">
          {/* Deskripsi SEO Resmi */}
          <div className="lg:max-w-3xl xl:max-w-5xl mx-auto text-sm leading-7 text-foreground/80 vexa-rich-text border-b border-foreground/10 pb-10">
            <div dangerouslySetInnerHTML={{
            __html: descriptionHtml || HOME_DATA.homeFooterDesc,
        }}/>
          </div>

          <div className="mt-12 flex flex-col lg:flex-row gap-12 justify-between">
            {/* Brand & Legalitas Komdigi / PSE */}
            <div className="flex flex-col items-center lg:items-start gap-4 lg:max-w-xs">
              <VexaImage src="/__l5e/assets-v1/4b93242d-41d4-418d-838c-0cd0c1404569/2bba9d47b912_vexagame-logo.webp" alt="VexaGame Logo" className="h-9 w-auto object-contain"/>
              <p className="font-bold text-base sm:text-lg text-center lg:text-left leading-7">
                PT VEXA DIGITAL SOLUTIONS
              </p>
              <div className="flex gap-4 items-center justify-center lg:justify-start mt-1">
                <VexaImage src="/assets/img/57fca736bafd_komdigi-1x_mknjugzn5_.png" alt="Komdigi Logo" fallbackLabel="KOMDIGI" className="h-14 w-auto object-contain"/>
                <VexaImage src="/assets/img/a091ef57eda6_pse-1handi_10yulk.png" alt="PSE Logo" fallbackLabel="PSE Terdaftar" className="h-9 w-auto object-contain"/>
              </div>
              <p className="text-xs text-center lg:text-left mt-2 max-w-[280px] leading-relaxed text-foreground/75">
                VexaGame terdaftar dan diawasi oleh Komdigi &amp; Penyelenggara Sistem Elektronik (PSE).
              </p>
            </div>

            {/* Metode Pembayaran & Navigasi */}
            <div className="flex flex-col gap-10 flex-1">
              <div>
                <p className="text-xl sm:text-2xl font-semibold leading-8">Metode Pembayaran</p>
                <div className="mt-4 flex gap-2 flex-wrap">
                  {FOOTER_PAYMENTS.map((p) => (<VexaImage key={p.alt} src={p.src} alt={`Payment ${p.alt}`} fallbackLabel={p.alt} className="h-8 w-[82px] object-contain rounded bg-foreground/95 p-0.5"/>))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                <div className="flex flex-col gap-3">
                  <p className="font-semibold text-lg">Menu</p>
                  <ul className="flex flex-col gap-2.5 text-sm text-foreground/80">
                    <li>
                      <Link href="/" className="hover:text-primary transition-colors">
                        Home
                      </Link>
                    </li>
                    <li>
                      <Link href="/produk" className="hover:text-primary transition-colors">
                        Produk
                      </Link>
                    </li>
                    <li>
                      <Link href="/order" className="hover:text-primary transition-colors">
                        Cek Pesanan
                      </Link>
                    </li>
                    <li>
                      <Link href="/beli-akun/mobile-legends" className="hover:text-primary transition-colors">
                        Beli Akun
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col gap-3">
                  <p className="font-semibold text-lg">Kontak Kami</p>
                  <ul className="flex flex-col gap-2.5 text-sm text-foreground/80">
                    <li>
                      <a href="mailto:support@vexagame.com" className="hover:text-primary transition-colors">
                        support@vexagame.com
                      </a>
                    </li>
                    <li>
                      <a href="https://wa.me/6285385104907" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                        WhatsApp CS 24/7
                      </a>
                    </li>
                    <li>
                      <a href="https://t.me/vexagame" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                        Telegram
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col gap-3">
                  <p className="font-semibold text-lg">Informasi</p>
                  <ul className="flex flex-col gap-2.5 text-sm text-foreground/80">
                    <li>
                      <Link href="/page/tentang-kami" className="hover:text-primary transition-colors">
                        Tentang Kami
                      </Link>
                    </li>
                    <li>
                      <Link href="/page/syarat-dan-ketentuan" className="hover:text-primary transition-colors">
                        Syarat &amp; Ketentuan
                      </Link>
                    </li>
                    <li>
                      <Link href="/page/kebijakan-privasi" className="hover:text-primary transition-colors">
                        Kebijakan Privasi
                      </Link>
                    </li>
                    <li>
                      <Link href="/blog" className="hover:text-primary transition-colors">
                        Blog &amp; Artikel
                      </Link>
                    </li>
                    <li>
                      <Link href="/reseller" className="hover:text-primary transition-colors">
                        Program Reseller
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col gap-3">
                  <p className="font-semibold text-lg">Sosial Media</p>
                  <ul className="flex flex-col gap-2.5 text-sm text-foreground/80">
                    <li>
                      <a href="https://www.instagram.com/vexagame/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                        Instagram
                      </a>
                    </li>
                    <li>
                      <a href="https://www.tiktok.com/@vexagame" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                        TikTok
                      </a>
                    </li>
                    <li>
                      <a href="https://www.youtube.com/@vexagame" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                        YouTube
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-foreground/10 text-center text-xs text-foreground/60">
            &copy; 2026 PT VEXA DIGITAL SOLUTIONS · Vexa Game - Top Up Game, Jual Beli Akun, Joki Termurah &amp; Bergaransi
          </div>
        </div>
      </div>
    </footer>);
}
