import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import SEO from './SEO';

type Props = {
  title: string;
  description: string;
  updated: string;
  children: ReactNode;
};

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function LegalPage({ title, description, updated, children }: Props) {
  return (
    <>
      <SEO title={title} description={description} />
      <article className="page-width legal-page">
        <header className="page-heading">
          <h1>{title}</h1>
          <p>Dernière mise à jour : {updated}</p>
        </header>
        {children}
        <footer className="legal-back">
          <Link className="text-link" href="/">
            <ArrowLeft size={16} aria-hidden="true" />
            Retour à l’accueil
          </Link>
        </footer>
      </article>
    </>
  );
}
