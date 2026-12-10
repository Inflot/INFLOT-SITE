import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { notFound } from 'next/navigation';

import '../ui/globals.css';
import { hasLocale } from 'next-intl';
import Script from 'next/script';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import Footer from '../components/footer/footer';
import HeaderSection from '../components/header-section/header-section';
import LibsLoader from '../components/libs-loader/libs-loader';
import DesktopAutoplayAudio from '../components/audio/audio';
import { isChristmasIconSeason } from '../lib/christmas-icons';

const inter = Inter({ subsets: ['latin'] });

export const dynamic = 'force-dynamic';

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

type LocaleParams = Promise<{ locale: string }>;

type LayoutProps = {
  children: React.ReactNode;
  params: LocaleParams;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: LocaleParams;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'meta' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'meta' });
  const christmasIcons = isChristmasIconSeason();
  const iconPath = christmasIcons ? '/icons/christmas' : '/icons';

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": `${t('title')}`,
    "url": "https://inflot.com"
  };

  return (
    <html
      lang={t('lang')}
      className='scroll-smooth'
      data-scroll-behavior='smooth'
    >
      <head>
        <Script
          async
          src='https://www.googletagmanager.com/gtag/js?id=G-F8X0TZPMRL'
        ></Script>
        <Script id='google-analytics'>
          {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-F8X0TZPMRL');
        `}
        </Script>
        <meta name="google-site-verification" content="xHOU1GPAZTqSxhHcdukiA_c9PuwxFEpkNpWzm7anL-8" />

        {/* openSearch */}
        <link
          rel='search'
          type='application/opensearchdescription+xml'
          href={`/meta/opensearch_${t('lang')}.xml`}
          title={t('title')}
        />

        {/* favicons */}
        <link rel="apple-touch-icon-precomposed" sizes="57x57" href={`${iconPath}/apple-touch-icon-57x57.png`} />
        <link rel="apple-touch-icon-precomposed" sizes="114x114" href={`${iconPath}/apple-touch-icon-114x114.png`} />
        <link rel="apple-touch-icon-precomposed" sizes="72x72" href={`${iconPath}/apple-touch-icon-72x72.png`} />
        <link rel="apple-touch-icon-precomposed" sizes="144x144" href={`${iconPath}/apple-touch-icon-144x144.png`} />
        <link rel="apple-touch-icon-precomposed" sizes="60x60" href={`${iconPath}/apple-touch-icon-60x60.png`} />
        <link rel="apple-touch-icon-precomposed" sizes="120x120" href={`${iconPath}/apple-touch-icon-120x120.png`} />
        <link rel="apple-touch-icon-precomposed" sizes="76x76" href={`${iconPath}/apple-touch-icon-76x76.png`} />
        <link rel="apple-touch-icon-precomposed" sizes="152x152" href={`${iconPath}/apple-touch-icon-152x152.png`} />
        <link rel="icon" type="image/x-icon" href={`${iconPath}/favicon.ico`} />
        <link rel="icon" type="image/png" href={`${iconPath}/favicon-196x196.png`} sizes="196x196" />
        <link rel="icon" type="image/png" href={`${iconPath}/favicon-96x96.png`} sizes="96x96" />
        <link rel="icon" type="image/png" href={`${iconPath}/favicon-32x32.png`} sizes="32x32" />
        <link rel="icon" type="image/png" href={`${iconPath}/favicon-16x16.png`} sizes="16x16" />
        <link rel="icon" type="image/png" href={`${iconPath}/favicon-128.png`} sizes="128x128" />
        <link rel="icon" type="image/png" href={`${iconPath}/favicon-1000x1000.png`} sizes="1000x1000" />
        <meta name="application-name" content="&nbsp;" />
        <meta name="msapplication-TileColor" content="#FFFFFF" />
        <meta name="msapplication-TileImage" content={`${iconPath}/mstile-144x144.png`} />
        <meta name="msapplication-square70x70logo" content={`${iconPath}/mstile-70x70.png`} />
        <meta name="msapplication-square150x150logo" content={`${iconPath}/mstile-150x150.png`} />
        <meta name="msapplication-wide310x150logo" content={`${iconPath}/mstile-310x150.png`} />
        <meta name="msapplication-square310x310logo" content={`${iconPath}/mstile-310x310.png`} />
        <link rel="manifest" href={christmasIcons ? '/christmas-manifest.webmanifest' : '/manifest.webmanifest'} />
        <link rel="yandex-tableau-widget" href={christmasIcons ? '/christmas-tableau.json' : '/tableau.json'} />

        <JsonLd data={jsonLd} />

        {/* Last-Modified */}
        <meta
          httpEquiv='Last-Modified'
          content='Sun, 06 Dec 2024 11:25:20 GMT'
        ></meta>

        {/* Twitter */}
        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:title' content={t('title')} />
        <meta name='twitter:description' content={t('description')} />
        <meta name='twitter:image' content='https://inflot.com/og.png' />
        <meta httpEquiv='x-ua-compatible' content='ie=edge' />
        <meta
          name='viewport'
          content='width=device-width, initial-scale=1.0, maximum-scale=1.0,user-scalable=0'
        />
        {/* OG */}
        <meta property='og:type' content='website' />
        <meta property='og:title' content={t('title')} />
        <meta property='og:description' content={t('description')} />
        <meta property='og:url' content='https://inflot.com' />
        <meta property='og:image' content='https://inflot.com/og.png' />
        <meta property='og:image:alt' content={t('description')} />
        <meta property='og:locale' content={t('lang')} />
        <meta property='og:site_name' content={t('title')} />
      </head>

      <body className={inter.className} suppressHydrationWarning={true}>
        <LibsLoader />
        <HeaderSection christmasLogo={christmasIcons} />
        {children}
        <Footer christmasLogo={christmasIcons} />
        <DesktopAutoplayAudio src='/audio/welcome.mp3' loop volume={0.5} />
      </body>
    </html>
  );
}
