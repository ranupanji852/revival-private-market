import {createFileRoute} from '@tanstack/react-router';
import {InfoPage} from '@/features/vexa/views/InfoPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/page/kebijakan-privasi')({head:()=>vexaHead('Kebijakan Privasi','Informasi kebijakan privasi VexaGame.'),component:Page});
function Page(){return <InfoPage slug="kebijakan-privasi"/>;}
