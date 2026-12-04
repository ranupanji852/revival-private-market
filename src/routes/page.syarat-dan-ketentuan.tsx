import {createFileRoute} from '@tanstack/react-router';
import {InfoPage} from '@/features/vexa/views/InfoPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/page/syarat-dan-ketentuan')({head:()=>vexaHead('Syarat Dan Ketentuan','Informasi syarat dan ketentuan VexaGame.'),component:Page});
function Page(){return <InfoPage slug="syarat-dan-ketentuan"/>;}
