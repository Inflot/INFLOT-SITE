'use client';

import { usePathname, useRouter } from '@/i18n/navigation';
import { useTransition } from 'react';
import ReactFlagsSelect from 'react-flags-select';

import './lang-switcher.css';

type LangSwitcherProps = {
  currentLocale: string;
  langs: Record<string, string>;
  id: string;
  rfsKey: string;
};

const localeByCountry = {
  RU: 'ru',
  GB: 'en',
  DE: 'de',
  FR: 'fr',
  NO: 'no',
} as const;

export default function LangSwitcher({
  currentLocale,
  langs,
  id,
  rfsKey,
}: LangSwitcherProps) {
  const [, startTransition] = useTransition();
  const pathname = usePathname();
  const router = useRouter();

  const handleChange = (code: string) => {
    const nextLocale = localeByCountry[code as keyof typeof localeByCountry];

    if (!nextLocale) return;

    startTransition(() =>
      router.replace(pathname, {
        locale: nextLocale,
        scroll: false,
      })
    );
  };

  return (
    <ReactFlagsSelect
      id={id}
      rfsKey={rfsKey}
      countries={Object.keys(langs)}
      placeholder=' '
      customLabels={{
        ...langs,
      }}
      selected={currentLocale === 'en' ? 'GB' : currentLocale.toUpperCase()}
      onSelect={(code) => handleChange(code)}
      showSelectedLabel={false}
      selectedSize={20}
      className={'lang-switcher'}
    />
  );
}
