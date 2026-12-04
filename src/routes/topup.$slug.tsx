import {createFileRoute} from '@tanstack/react-router';
import {TopUpPage} from '@/features/vexa/views/TopUpPage';
import {vexaHead} from '@/lib/vexa-head';
import {getCatalogProduct} from '@/features/vexa/data/catalog';

export const Route=createFileRoute('/topup/$slug')({head:({params})=>{const product=getCatalogProduct(params.slug);return vexaHead(product?.name??params.slug,`Pesan ${product?.name??params.slug} dengan harga terbaik di VexaGame.`,product?.cover_url);},component:Page});
function Page(){return <TopUpPage slug={Route.useParams().slug}/>;}
