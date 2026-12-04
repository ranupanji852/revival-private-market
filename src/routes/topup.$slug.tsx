import {createFileRoute} from '@tanstack/react-router';
import {TopUpPage} from '@/features/vexa/views/TopUpPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/topup/$slug')({head:()=>vexaHead('Top Up Game','Pilih nominal, masukkan data akun dan pesan produk VexaGame.'),component:Page});
function Page(){return <TopUpPage slug={Route.useParams().slug}/>;}
