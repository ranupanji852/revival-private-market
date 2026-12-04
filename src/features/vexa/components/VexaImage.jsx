import React, { useEffect, useState } from 'react';
import { Gamepad2 } from 'lucide-react';
import { resolveVexaImage } from '../lib/images';
export function VexaImage({ src, alt, className = '', fallbackLabel, fallbackClassName = '', ...props }) {
    const resolvedSrc = resolveVexaImage(src);
    const [failed, setFailed] = useState(false);
    useEffect(() => {
        setFailed(false);
    }, [src]);
    const unavailable = !resolvedSrc;
    if ((failed||unavailable) && /product mask|product overlay|princess chara/i.test(alt||''))return null;
    if (failed || unavailable || !src) {
        return (<div className={`flex flex-col items-center justify-center bg-gradient-to-br from-vexa-tone-18 via-vexa-tone-19 to-vexa-tone-20 text-foreground/80 p-3 text-center ${fallbackClassName || className}`} role="img" aria-label={alt || fallbackLabel || 'VexaGame'}>
        <Gamepad2 className="w-6 h-6 text-primary mb-1 shrink-0"/>
        {(fallbackLabel || alt) && (<span className="text-[11px] font-semibold leading-tight line-clamp-2">
            {fallbackLabel || alt}
          </span>)}
      </div>);
    }
    return (<img src={resolvedSrc} alt={alt || ''} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} className={className} {...props}/>);
}
