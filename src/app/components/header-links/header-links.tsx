import './header-links.css';
import Link from 'next/link';
import type { MouseEvent } from 'react';

type HeaderLinksProps = {
  links: Array<{ link: string; targetId?: string; title: string }>;
  onLinkClick: (
    event: MouseEvent<HTMLAnchorElement>,
    link: string,
    targetId?: string
  ) => void;
};

export default function HeaderLinks({
  links,
  onLinkClick,
}: HeaderLinksProps) {
  return (
    <>
      {links.map(({ link, targetId, title }) => (
        <Link
          key={`${link}:${targetId ?? ''}`}
          href={link}
          onClick={(event) => onLinkClick(event, link, targetId)}
          className="header-link 
            lg:text-sm xl:text-lg 
            text-center tracking-widest cursor-pointer uppercase 
            text-white mx-4 no-underline rounded-md font-normal"
        >
          {title}
        </Link>
      ))}
    </>
  );
}
