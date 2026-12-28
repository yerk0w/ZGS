import type { Metadata, Viewport } from 'next';
import './globals.css';

const title = 'ZetGlobalSupport: поставка электрооборудования в Атырау';
const description = 'Кабель, щиты, автоматика, освещение, СКС, ИБП и средства защиты одной поставкой. ТОО «ZetGlobalSupport», Атырау, с 2012 года.';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || 'https://zgs.kz'), title, description, alternates: { canonical: '/' },
  openGraph: { title, description, type: 'website', locale: 'ru_KZ', url: '/', images: [{ url: '/img/zavod-800.webp' }] },
};
export const viewport: Viewport = { themeColor: '#ffffff', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ru"><body>{children}</body></html>;
}
