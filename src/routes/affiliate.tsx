import {createFileRoute} from '@tanstack/react-router';
import {InfoPage} from '@/features/vexa/views/InfoPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/affiliate')({head:()=>vexaHead('Affiliate','Informasi affiliate VexaGame.'),component:Page});
function Page(){return <InfoPage slug="affiliate"/>;}
