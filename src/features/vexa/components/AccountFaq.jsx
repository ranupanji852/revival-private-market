import { RibbonTitle } from './RibbonTitle';
import { FaqAccordion } from './FaqAccordion';

export function AccountFaq({ items }) {
    if (!items?.length) return null;
    return <section id="faq" className="mt-12 md:mt-24">
        <RibbonTitle title="FAQ" iconSrc="/assets/img/e736ee070e40_question.svg" />
        <div className="grid md:grid-cols-2 grid-cols-1 gap-4 items-start mt-9">
            <h3 className="font-bold text-2xl md:text-5xl leading-[130%]">Punya Pertanyaan? <br /> Kami Punya <br /><span className="text-brand-orange">Jawabannya</span></h3>
            <FaqAccordion items={items} />
        </div>
    </section>;
}