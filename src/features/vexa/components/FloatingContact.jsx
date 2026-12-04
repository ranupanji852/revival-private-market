import { VexaControl } from './VexaControl';
import React, { useState } from 'react';
import { MessageCircle, Send, X, Headphones } from 'lucide-react';
import { VexaImage } from './VexaImage';
export function FloatingContact() {
    const [open, setOpen] = useState(false);
    return (<div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      {open && (<div className="w-64 rounded-2xl border-2 border-primary bg-vexa-tone-6 p-4 shadow-2xl">
          <div className="flex items-center justify-between pb-2.5 border-b border-foreground/15">
            <div className="flex items-center gap-2">
              <Headphones className="w-4 h-4 text-brand-orange"/>
              <span className="text-xs font-extrabold text-foreground">CS VexaGame 24/7</span>
            </div>
            <VexaControl type="button" onClick={() => setOpen(false)} className="p-1 rounded hover:bg-foreground/10 cursor-pointer" aria-label="Tutup kontak">
              <X className="w-4 h-4"/>
            </VexaControl>
          </div>
          <p className="text-[11px] text-foreground/75 mt-2.5 leading-relaxed">
            Butuh bantuan top-up, kendala pesanan, atau mau jual akun? Hubungi admin resmi kami:
          </p>
          <div className="mt-3 space-y-2">
            <a href="https://wa.me/6285385104907" target="_blank" rel="noopener noreferrer" className="w-full py-2 px-3 rounded-lg bg-success-rich-600 hover:bg-success-rich-500 text-foreground text-xs font-bold flex items-center justify-center gap-2 transition-colors">
              <MessageCircle className="w-4 h-4"/>
              <span>WhatsApp CS Resmi</span>
            </a>
            <a href="https://t.me/vexagame_cs" target="_blank" rel="noopener noreferrer" className="w-full py-2 px-3 rounded-lg bg-info-600 hover:bg-info-500 text-foreground text-xs font-bold flex items-center justify-center gap-2 transition-colors">
              <Send className="w-4 h-4"/>
              <span>Telegram CS</span>
            </a>
          </div>
        </div>)}

      <VexaControl type="button" onClick={() => setOpen((v) => !v)} aria-label="Hubungi CS VexaGame" className="w-14 h-14 sm:w-16 sm:h-16 rounded-full hover:scale-105 active:scale-95 transition-transform cursor-pointer drop-shadow-[0_4px_20px_var(--vexa-tone-7)]">
        <VexaImage src="/__l5e/assets-v1/dd370e48-4cc0-444e-872b-44ebfff267a9/946f0a4cdafa_vexagame-contact.webp" alt="CS VexaGame" fallbackLabel="CS 24/7" className="w-full h-full object-contain rounded-full"/>
      </VexaControl>
    </div>);
}
