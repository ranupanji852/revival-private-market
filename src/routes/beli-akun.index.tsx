import {createFileRoute} from '@tanstack/react-router';
import {BeliAkunPage} from '@/features/vexa/views/BeliAkunPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/beli-akun/')({head:()=>vexaHead('Jual Beli Akun Mobile Legends','Akun Mobile Legends bergaransi dengan harga terbaik.'),component:Page});
function Page(){return <BeliAkunPage game="mobile-legends"/>;}
