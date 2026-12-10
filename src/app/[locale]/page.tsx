import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { createPageMetadata } from '../lib/page-metadata';
import AboutSection from '../components/about-us-section/about-us.section';
import GoBack from '../components/go-back-btn/go-back-btn';
import MissionSection from '../components/mission/mission.section';
import ServicesSection from '../components/services/services.section';
import StaffSection from '../components/staff/staff.section';
import SurveysSection from '../components/surveys/surveys.section';
import WelcomeSection from '../components/welcome-section/welcome-section';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'meta' });

  return createPageMetadata({
    locale,
    page: 'home',
    title: t('title'),
    description: t('description'),
    siteName: t('title'),
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <main className='main select-none'>
      <WelcomeSection />
      <AboutSection />
      <MissionSection />
      <StaffSection />
      <ServicesSection />
      <SurveysSection />
      <GoBack />
    </main>
  );
}
