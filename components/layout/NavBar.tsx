import Link from 'next/link';
import { useRouter } from 'next/router';
import { useUser } from '@auth0/nextjs-auth0/client';
import { Logo } from '@/components/drawings/SiteDrawings';
import { useLanguage } from '@/context/LanguageContext';
import LanguageToggle from './LanguageToggle';

export default function NavBar() {
  const { user } = useUser();
  const { t } = useLanguage();
  const { pathname } = useRouter();
  const links = [
    { href: '/portfolio', label: t.nav.portfolio },
    { href: '/cv', label: t.nav.cv },
    { href: '/contact', label: t.nav.contact },
  ];
  if (user) links.push({ href: '/dashboard', label: t.nav.dashboard });

  function current(href: string) {
    if (pathname === href) return 'page';
    return href === '/portfolio' && pathname === '/projects/[id]' ? 'location' : undefined;
  }

  return (
    <header className="page-width masthead">
      <Link href="/" className="masthead-logo" aria-label={`Mehdi Mamdouh, ${t.nav.home}`}>
        <Logo />
      </Link>
      <nav aria-label={t.nav.navigation}>
        {links.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={current(href)}>
            {label}
          </Link>
        ))}
        <LanguageToggle />
      </nav>
    </header>
  );
}
