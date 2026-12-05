import { VexaControl } from './VexaControl';
import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
export function FaqAccordion({ items }) {
    const [openId, setOpenId] = useState(null);
    return (<div className="space-y-2 faq-content-body">
      {items.map((item) => {
            const isOpen = openId === item.id;
            return (<div key={item.id} className="backdrop-blur-[40px] border-2 rounded-xl px-4 py-3" style={{ backgroundImage: 'linear-gradient(180deg, var(--vexa-tone-4) 10%, var(--vexa-tone-5) 100%)', borderColor: 'var(--primary)' }}>
            <VexaControl type="button" onClick={() => setOpenId(isOpen ? null : item.id)} aria-expanded={isOpen} className="w-full flex justify-between items-center gap-3 text-left cursor-pointer">
              <h3 className="text-foreground text-base font-semibold leading-snug">
                {item.question}
              </h3>
              <span className={`text-foreground w-6 h-6 rounded-full flex items-center justify-center border border-foreground shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                {isOpen ? <Minus className="w-3.5 h-3.5"/> : <Plus className="w-3.5 h-3.5"/>}
              </span>
            </VexaControl>
            <div className={`grid transition-[grid-template-rows] duration-200 ease-in-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="min-h-0 overflow-hidden">
                <div className="mt-2 text-sm text-foreground leading-relaxed vexa-rich-text" dangerouslySetInnerHTML={{ __html: item.answerHtml }}/>
              </div>
            </div>
          </div>);
        })}
    </div>);
}
