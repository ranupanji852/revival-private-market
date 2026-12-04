import {createFileRoute} from '@tanstack/react-router';
import {DashboardPage} from '@/features/vexa/views/DashboardPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/admin')({head:()=>vexaHead('Admin','Admin VexaGame: top up game dan akun terpercaya.'),component:Page});
function Page(){return <DashboardPage/>;}
