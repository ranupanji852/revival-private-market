import {createFileRoute} from '@tanstack/react-router';
import {DashboardPage} from '@/features/vexa/views/DashboardPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/dashboard/profile')({head:()=>vexaHead('Dashboard Profile','Kelola akun, saldo dan transaksi VexaGame.'),component:Page});
function Page(){return <DashboardPage initialTab="profile"/>;}
