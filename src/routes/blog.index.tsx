import {createFileRoute} from '@tanstack/react-router';
import {BlogPage} from '@/features/vexa/views/BlogPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/blog/')({head:()=>vexaHead('Berita & Panduan Game','Berita game, panduan bermain dan promo terbaru VexaGame.'),component:Page});
function Page(){return <BlogPage articleSlug={undefined}/>;}
