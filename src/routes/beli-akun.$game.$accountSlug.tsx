import {createFileRoute} from '@tanstack/react-router';
import {AccountDetailPage} from '@/features/vexa/views/AccountDetailPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/beli-akun/$game/$accountSlug')({head:()=>vexaHead('Detail Akun Game','Detail akun game, harga dan pembelian di VexaGame.'),component:Page});
function Page(){return <AccountDetailPage game={Route.useParams().game} accountSlug={Route.useParams().accountSlug}/>;}
