import {createFileRoute} from '@tanstack/react-router';
import {ProdukPage} from '@/features/vexa/views/ProdukPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/produk')({head:()=>vexaHead('Semua Produk','Semua Produk VexaGame: top up game dan akun terpercaya.'),component:Page});
function Page(){return <ProdukPage/>;}
