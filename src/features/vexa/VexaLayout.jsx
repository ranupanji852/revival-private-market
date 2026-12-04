import React from 'react';
import {Outlet,useLocation} from '@tanstack/react-router';
import {Header} from './components/Header';
import {Footer} from './components/Footer';
import {FloatingContact} from './components/FloatingContact';
import {AuthProvider} from './lib/auth';
import {getCatalogProduct,getAccountPageMeta,useCatalogVersion} from './data/catalog';
import background from '@/assets/43d878853ae6_vexagame-bg.webp.asset.json';
export function VexaLayout(){useCatalogVersion();const {pathname}=useLocation();const hidden=/^\/(login|register|dashboard|admin|reset-password)/.test(pathname);let description;if(/^\/(topup|joki)\//.test(pathname))description=getCatalogProduct(pathname.split('/')[2])?.footerHtml;if(/^\/(beli-akun|akun)/.test(pathname))description=getAccountPageMeta(pathname.split('/')[2]||'mobile-legends').footerHtml;return <AuthProvider><div className="vexa-layout" style={{backgroundImage:`url(${background.url})`}}><Header/><main><Outlet/></main>{!hidden&&<Footer descriptionHtml={description}/>} {!hidden&&<FloatingContact/>}</div></AuthProvider>}
