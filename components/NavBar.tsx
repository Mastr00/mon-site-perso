import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { useUser } from '@auth0/nextjs-auth0/client';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import { useLanguage } from '../context/LanguageContext';

export default function NavBar() {
  const { user } = useUser();
  const { t } = useLanguage();
  const [isOpen, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isOpen) menu.current?.querySelector('a')?.focus();
  }, [isOpen]);
  const { pathname } = useRouter();
  const links = [
    { href: '/', label: t.nav.home },
    { href: '/portfolio', label: t.nav.portfolio },
    { href: '/cv', label: t.nav.cv },
    { href: '/contact', label: t.nav.contact },
  ];
  if (user) links.push({ href: '/dashboard', label: t.nav.dashboard });
  const auth = (
    <a className="account-link" href={user ? '/api/auth/logout' : '/api/auth/login'}>
      {user ? t.nav.logout : t.nav.login}
    </a>
  );
  return (
    <header
      className="masthead"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <nav className="page-width masthead-inner" aria-label={t.nav.navigation}>
        <Link
          href="/"
          className="wordmark"
          aria-label={`MMSA.app — ${t.nav.home}`}
          onClick={() => setOpen(false)}
        >
          <Image src="/logo.png" width={32} height={32} alt="" priority />
          MMSA<span>.</span>app
        </Link>
        <div ref={menu} className={`nav-links ${isOpen ? 'is-open' : ''}`} id="site-menu">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={
                pathname === href
                  ? 'page'
                  : href === '/portfolio' && pathname === '/projects/[id]'
                    ? 'location'
                    : undefined
              }
            >
              {label}
            </Link>
          ))}
          <div className="mobile-account">{auth}</div>
        </div>
        <div className="nav-tools">
          <LanguageToggle />
          <ThemeToggle />
          <div className="desktop-account">{auth}</div>
          <button
            ref={menuButton}
            className="menu-toggle"
            type="button"
            aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={isOpen}
            aria-controls="site-menu"
            onClick={() => setOpen(!isOpen)}
          >
            {isOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
