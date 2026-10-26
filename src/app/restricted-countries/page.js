import RestrictedCountries from '@/renderning/restrictedCountries';

export const metadata = {
    title: 'Restricted Countries & Jurisdictions | FIFO Markets Compliance',
    description: 'Review the list of restricted countries and jurisdictions where FIFO Markets does not provide online trading and brokerage services due to regulatory, sanctions, or legal constraints.',
};

export default function Page() {
    return <RestrictedCountries />;
}
