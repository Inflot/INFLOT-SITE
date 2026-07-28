import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['ru', 'en', 'de', 'fr', 'no'],
  defaultLocale: 'ru',
  localeDetection: false,
  localePrefix: 'as-needed',
  pathnames: {
    '/': '/',
    '/marine_links': '/marine_links',
  },
});

export type Locale = (typeof routing.locales)[number];
