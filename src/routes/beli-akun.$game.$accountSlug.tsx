import {createFileRoute} from '@tanstack/react-router';
import {AccountDetailPage} from '@/features/vexa/views/AccountDetailPage';
import {vexaHead} from '@/lib/vexa-head';
import {getAccountBySlug} from '@/features/vexa/data/catalog';

export const Route=createFileRoute('/beli-akun/$game/$accountSlug')({head:({params})=>{const account=getAccountBySlug(params.game,params.accountSlug);return vexaHead(account?.title??params.accountSlug,`Detail dan harga akun ${account?.title??params.accountSlug} di VexaGame.`,account?.picture_url);},component:Page});
function Page(){return <AccountDetailPage game={Route.useParams().game} accountSlug={Route.useParams().accountSlug}/>;}
