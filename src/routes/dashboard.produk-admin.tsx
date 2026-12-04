import {createFileRoute} from '@tanstack/react-router';
import {DashboardPage} from '@/features/vexa/views/DashboardPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/dashboard/produk-admin')({head:()=>vexaHead('Dashboard Admin-Products','Kelola akun, saldo dan transaksi VexaGame.'),component:Page});
function Page(){return <DashboardPage initialTab="admin-products"/>;}
