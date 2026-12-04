import {createFileRoute} from '@tanstack/react-router';
import {LoginPage} from '@/features/vexa/views/LoginPage';
import {vexaHead} from '@/lib/vexa-head';

export const Route=createFileRoute('/register')({head:()=>vexaHead('Daftar','Daftar VexaGame: top up game dan akun terpercaya.'),component:Page});
function Page(){return <LoginPage initialMode="register"/>;}
