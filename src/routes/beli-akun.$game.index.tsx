import {createFileRoute} from '@tanstack/react-router';
import {BeliAkunPage} from '@/features/vexa/views/BeliAkunPage';
import {vexaHead} from '@/lib/vexa-head';
import {getAccountPageMeta} from '@/features/vexa/data/catalog';

export const Route=createFileRoute('/beli-akun/$game/')({head:({params})=>{const page=getAccountPageMeta(params.game);return vexaHead(page.h1,`Katalog akun ${params.game}: ${page.desc}`,page.cover);},component:Page});
function Page(){return <BeliAkunPage game={Route.useParams().game}/>;}
