import {createFileRoute} from '@tanstack/react-router';
import {BlogPage} from '@/features/vexa/views/BlogPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/blog/$articleSlug')({head:()=>vexaHead('Artikel Game','Berita dan panduan game dari VexaGame.'),component:Page});
function Page(){return <BlogPage articleSlug={Route.useParams().articleSlug}/>;}
