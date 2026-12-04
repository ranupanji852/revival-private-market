import {createFileRoute} from '@tanstack/react-router';
import {ErrorPage} from '@/features/vexa/views/StatusPages';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/error')({head:()=>vexaHead('Gangguan Layanan','Gangguan Layanan VexaGame: top up game dan akun terpercaya.'),component:Page});
function Page(){return <ErrorPage onRetry={undefined}/>;}
