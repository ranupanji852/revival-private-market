import {createFileRoute} from '@tanstack/react-router';
import {BlogPage} from '@/features/vexa/views/BlogPage';
import {vexaHead} from '@/lib/vexa-head';
import {BLOG_DATA} from '@/features/vexa/data/blogData';

export const Route=createFileRoute('/blog/$articleSlug')({head:({params})=>{const article=BLOG_DATA.find(a=>a.slug===params.articleSlug);return vexaHead(article?.title??params.articleSlug,article?.excerpt??'Artikel game VexaGame.',article?.cover_url);},component:Page});
function Page(){return <BlogPage articleSlug={Route.useParams().articleSlug}/>;}
