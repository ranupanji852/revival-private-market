import { VexaControl } from './VexaControl';
import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
export function FaqAccordion({ items }) {
    const [openId, setOpenId] = useState(items[0]?.id ?? null);
    return (<div className="space-y-2.5 faq-content-body">
      {items.map((item) => {
            const isOpen = openId === item.id;
            return (<div key={item.id} className="var(--vexa-effect-0)">
            <VexaControl type="button" onClick={() => setOpenId(isOpen ? null : item.id)} aria-expanded={isOpen} className="w-full flex justify-between items-center gap-3 text-left cursor-pointer">
              <h3 className="text-foreground text-sm sm:text-base font-semibold leading-snug">
                {item.question}
              </h3>
              <span className={`text-foreground w-6 h-6 rounded-full flex items-center justify-center border border-foreground shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                {isOpen ? <Minus className="w-3.5 h-3.5"/> : <Plus className="w-3.5 h-3.5"/>}
              </span>
            </VexaControl>
            <div className={`grid transition-[grid-template-rows] duration-200 ease-in-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <div className="mt-2.5 pt-2.5 border-t border-foreground/15 text-xs sm:text-sm text-foreground/90 leading-relaxed vexa-rich-text" dangerouslySetInnerHTML={{ __html: item.answerHtml }}/>
              </div>
            </div>
          </div>);
        })}
    </div>);
}
