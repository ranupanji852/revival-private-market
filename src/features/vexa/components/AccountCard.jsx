import { Link } from '../lib/router';
import { VexaImage } from './VexaImage';

export function AccountCard({ account, game }) {
    return <Link href={`/beli-akun/${game}/${account.slug}`} className="bg-glassy hover-glassy px-3 py-3 sm:px-5 sm:py-4 rounded-md border border-primary w-full h-full block" style={{ borderColor: 'var(--primary)' }}>
        <VexaImage src={account.picture_url} alt={account.title} className="rounded-md w-full h-auto" />
        <h3 className="mt-3 text-sm sm:text-base md:text-lg font-semibold break-words">{account.title}</h3>
        {account.original_price && account.original_price !== account.total_price && <p className="text-xs my-2 font-semibold text-brand-hot line-through">{account.original_price}</p>}
        <p className="text-sm sm:text-base md:text-lg font-semibold">{account.total_price}</p>
    </Link>;
}