import {createFileRoute} from '@tanstack/react-router';
import {BeliAkunPage} from '@/features/vexa/views/BeliAkunPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/akun')({head:()=>vexaHead('Jual Beli Akun','Jual Beli Akun VexaGame: top up game dan akun terpercaya.'),component:Page});
function Page(){return <BeliAkunPage game="mobile-legends"/>;}
