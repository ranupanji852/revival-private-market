import {createFileRoute} from '@tanstack/react-router';
import {HomePage} from '@/features/vexa/views/HomePage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/')({head:()=>vexaHead('Top Up Game, Jual Beli Akun & Joki','Top up game, akun bergaransi dan joki dengan harga terbaik di VexaGame.'),component:Page});
function Page(){return <HomePage/>;}
