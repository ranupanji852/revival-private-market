import {createFileRoute} from '@tanstack/react-router';
import {TopUpPage} from '@/features/vexa/views/TopUpPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/joki/$slug')({head:()=>vexaHead('Joki Game','Pilih nominal, masukkan data akun dan pesan produk VexaGame.'),component:Page});
function Page(){return <TopUpPage slug={Route.useParams().slug}/>;}
