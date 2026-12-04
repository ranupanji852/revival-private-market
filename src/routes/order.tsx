import {createFileRoute} from '@tanstack/react-router';
import {OrderPage} from '@/features/vexa/views/OrderPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/order')({head:()=>vexaHead('Cek Pesanan','Cek Pesanan VexaGame: top up game dan akun terpercaya.'),component:Page});
function Page(){return <OrderPage/>;}
