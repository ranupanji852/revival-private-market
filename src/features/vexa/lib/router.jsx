import React, {useCallback} from 'react';
import {useLocation, useNavigate} from '@tanstack/react-router';
export function useRouter(){
 const loc=useLocation();const go=useNavigate();
 const navigate=useCallback((to)=>{if(/^https?:/.test(to)){window.open(to,'_blank','noopener,noreferrer');return;}void go({to});},[go]);
 return {pathname:loc.pathname,search:loc.searchStr,hash:loc.hash,navigate};
}
export function Link({href,children,onClick,...props}){const {navigate}=useRouter();return <a href={href} {...props} onClick={e=>{onClick?.(e);if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||/^(https?:|mailto:|tel:)/.test(href))return;e.preventDefault();navigate(href);}}>{children}</a>}
