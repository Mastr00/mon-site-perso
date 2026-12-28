import Link from 'next/link';
import { Unplugged } from '@/components/drawings/SiteDrawings';
import SEO from '@/components/layout/SEO';
import { useLanguage } from '../context/LanguageContext';

export default function Custom404() {
  const { t, locale } = useLanguage();

  return (
    <>
      <SEO title={t.notFound.title} description={t.notFound.subtitle} locale={locale} noindex />
      <section className="page-width error-page">
        <Unplugged code="404" />
        <h1>{t.notFound.title}</h1>
        <p className="lede">{t.notFound.subtitle}</p>
        <Link className="button button-orange" href="/">
          {t.notFound.backHome}
        </Link>
      </section>
    </>
  );
}
