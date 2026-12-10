'use client';

import Image from 'next/image';
import Link from 'next/link';

import './header.css';

import HeaderLinks from '../header-links/header-links';
import LangSwitcher from '../lang-switcher/lang-switcher';
import { useScrollDirection } from '../../hooks/use-scroll-direction';
import { InflotLinks } from '../../types/types';
import { type MouseEvent, useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';

type HeaderProps = {
  locale: string;
  langs: Record<string, string>;
  links: InflotLinks;
  title: string;
  christmasLogo: boolean;
};

const PENDING_ANCHOR_KEY = 'inflot:pending-header-anchor';

const normalizePathname = (value: string) =>
  value === '/' ? value : value.replace(/\/+$/, '');

export default function Header({
  locale,
  langs,
  title,
  christmasLogo,
  links: { about, staff, services, surveys, contacts, mission, marineLinks },
}: HeaderProps) {
  const { isPageOnTop } = useScrollDirection();

  const pathname = usePathname();
  const router = useRouter();
  const burgerRef = useRef<HTMLInputElement>(null);

  const closeBurgerMenu = () => burgerRef.current?.click();
  const localePrefix = locale === 'ru' ? '' : `/${locale}`;
  const homePath = `${localePrefix}/`;

  const handleHeaderLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    link: string,
    targetId?: string,
    closeMenu = false
  ) => {
    if (closeMenu) {
      closeBurgerMenu();
    }

    if (!targetId) return;

    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const url = new URL(link, window.location.href);
    const isCurrentPage =
      normalizePathname(url.pathname) ===
      normalizePathname(window.location.pathname);

    event.preventDefault();

    if (!isCurrentPage) {
      window.sessionStorage.setItem(PENDING_ANCHOR_KEY, targetId);
      router.push(`${url.pathname}${url.search}`, { scroll: false });
      return;
    }

    const target = document.getElementById(targetId);

    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBurgerMenu = () => {
    const button = burgerRef.current;

    if (button && button.checked) {
      button.click();
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleBurgerMenu);

    return () => {
      window.removeEventListener('scroll', handleBurgerMenu);
    };
  }, []);

  useEffect(() => {
    const targetId = window.sessionStorage.getItem(PENDING_ANCHOR_KEY);

    if (!targetId) return;

    window.sessionStorage.removeItem(PENDING_ANCHOR_KEY);

    document
      .getElementById(targetId)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [pathname]);

  const headerLinks = [
    {
      title: about,
      link: homePath,
      targetId: 'about',
    },
    {
      title: mission,
      link: homePath,
      targetId: 'mission',
    },
    {
      title: staff,
      link: homePath,
      targetId: 'staff',
    },
    {
      title: services,
      link: homePath,
      targetId: 'services',
    },
    {
      title: surveys,
      link: homePath,
      targetId: 'surveys',
    },
    {
      title: marineLinks,
      link: `${localePrefix}/marine_links`,
    },
    {
      title: contacts,
      link: pathname,
      targetId: 'contacts',
    },
  ];

  if (pathname.includes('marine_links')) {
    headerLinks.splice(5, 1);
  }

  return (
    <header
      className={`
      fixed 
      ${isPageOnTop ? 'header-gradient' : 'header-gradient header-gradient--small'}
      ${isPageOnTop ? 'md:h-[150px]' : 'md:h-[60px]'}
      transition-all duration-500
      z-50 w-full flex justify-center md:justify-between h-[60px] md:h-[150px]
      content-center items-center`}
    >
      <Link
        href={homePath}
        className='absolute lg:relative flex items-center justify-center w-full lg:w-auto'
      >
        <Image
          width={220}
          height={christmasLogo ? 147 : 151}
          className={`
            ${isPageOnTop ? 'h-24 sm:h-28 md:h-30 lg:h-30' : 'h-10 hidden'}
            mt-24 md:mt-0 lg:mt-0
            mx-0 lg:ml-20 lg:mr-5 z-50 mb-4 md:mb-0 logo--shadow pointer-events-none select-none block w-auto
            transition-all duration-500
          `}
          src={christmasLogo ? '/logo-christmas.png' : '/logo.png'}
          alt={title}
        />
      </Link>

      <nav className='burger-content lg:hidden'>
        <div className='burger-lang-switcher pr-0'>
          <LangSwitcher
            currentLocale={locale}
            langs={langs}
            id='burger-flags-select'
            rfsKey='burger-flags-select'
          />
        </div>
        <input
          type='checkbox'
          id='burger'
          className='burger-input'
          ref={burgerRef}
        />
        <label htmlFor='burger' className='burger-label'></label>
        <ul className='burger-content-links'>
          {headerLinks.map(({ link, targetId, title }) => (
            <li
              key={`${link}:${targetId ?? ''}`}
              className='burger-content-link text-xl lg:text-2xl'
            >
              <Link
                href={link}
                onClick={(event) =>
                  handleHeaderLinkClick(event, link, targetId, true)
                }
                className='burger-content-ref'
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <nav className='hidden lg:flex z-50 justify-between items-center h-24 mx-5'>
        <LangSwitcher
          currentLocale={locale}
          langs={langs}
          id='flags-select'
          rfsKey='flags-select'
        />
        <HeaderLinks
          links={headerLinks}
          onLinkClick={handleHeaderLinkClick}
        />
      </nav>
    </header>
  );
}
