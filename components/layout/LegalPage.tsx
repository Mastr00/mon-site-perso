import type { ReactNode } from 'react';
import Link from 'next/link';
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
        <header>
          <h1>{title}</h1>
          <p className="lede">Dernière mise à jour : {updated}</p>
        </header>
        <div className="panel">
          {children}
          <Link className="button button-navy" href="/">
            Retour à l’accueil
          </Link>
        </div>
      </article>
    </>
  );
}
