import {createFileRoute} from '@tanstack/react-router';
import {BeliAkunPage} from '@/features/vexa/views/BeliAkunPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/beli-akun/$game/')({head:()=>vexaHead('Katalog Akun Game','Pilih akun game terpercaya dan bergaransi di VexaGame.'),component:Page});
function Page(){return <BeliAkunPage game={Route.useParams().game}/>;}
