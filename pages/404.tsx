import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Custom404() {
  const { t } = useLanguage();

  return (
    <section className="page-width error-page page-heading">
      <p className="discipline">404</p>
      <h1>{t.notFound.title}</h1>
      <p>{t.notFound.subtitle}</p>
      <Link className="ink-button" href="/">
        <ArrowLeft size={18} aria-hidden="true" />
        {t.notFound.backHome}
      </Link>
    </section>
  );
}
