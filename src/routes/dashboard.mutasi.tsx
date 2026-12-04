import {createFileRoute} from '@tanstack/react-router';
import {DashboardPage} from '@/features/vexa/views/DashboardPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/dashboard/mutasi')({head:()=>vexaHead('Dashboard Mutasi','Kelola akun, saldo dan transaksi VexaGame.'),component:Page});
function Page(){return <DashboardPage initialTab="mutasi"/>;}
