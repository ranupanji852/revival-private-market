import {createFileRoute} from '@tanstack/react-router';
import {InfoPage} from '@/features/vexa/views/InfoPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/page/tentang-kami')({head:()=>vexaHead('Tentang Kami','Informasi tentang kami VexaGame.'),component:Page});
function Page(){return <InfoPage slug="tentang-kami"/>;}
