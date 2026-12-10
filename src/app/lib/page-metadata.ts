import type { Metadata } from 'next';
import { routing, type Locale } from '@/i18n/routing';

type Page = 'home' | 'marine_links';

const openGraphLocale: Record<Locale, string> = {
  ru: 'ru_RU',
  en: 'en_US',
  de: 'de_DE',
  fr: 'fr_FR',
  no: 'nb_NO',
};

function pagePath(locale: Locale, page: Page) {
  const prefix = locale === routing.defaultLocale ? '' : `/${locale}`;
  const suffix = page === 'home' ? '' : '/marine_links';

  return `${prefix}${suffix}/`;
}

export function createPageMetadata({
  locale,
  page,
  title,
  description,
  siteName,
}: {
  locale: Locale;
  page: Page;
  title: string;
  description: string;
  siteName: string;
}): Metadata {
  const canonical = pagePath(locale, page);
  const languages = Object.fromEntries(
    routing.locales.map((language) => [language, pagePath(language, page)])
  );

  return {
    metadataBase: new URL('https://inflot.com'),
    title,
    description,
    alternates: {
      canonical,
      languages: { ...languages, 'x-default': pagePath(routing.defaultLocale, page) },
    },
    openGraph: {
      type: 'website',
      title,
      description,
      url: canonical,
      siteName,
      locale: openGraphLocale[locale],
      images: [{ url: '/og.png', width: 1200, height: 630, alt: siteName }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og.png'],
    },
  };
}
