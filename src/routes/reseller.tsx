import {createFileRoute} from '@tanstack/react-router';
import {InfoPage} from '@/features/vexa/views/InfoPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/reseller')({head:()=>vexaHead('Reseller','Informasi reseller VexaGame.'),component:Page});
function Page(){return <InfoPage slug="reseller"/>;}
