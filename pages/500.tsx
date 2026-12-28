import Link from 'next/link';
import Head from 'next/head';
import { Unplugged } from '@/components/drawings/SiteDrawings';

// Static 500 page — Next renders this for unhandled server errors. We can't
// rely on LanguageContext here because the global error path may bypass _app
// in some scenarios, so the copy is hardcoded.
export default function Custom500() {
  return (
    <>
      <Head>
        <title>Erreur du serveur - Mehdi Mamdouh</title>
      </Head>
      <section className="page-width error-page">
        <Unplugged code="500" />
        <h1>Le serveur a rencontré un problème</h1>
        <p className="lede">La page n’a pas pu se charger. Réessayez dans un instant.</p>
        <div className="actions">
          <button
            className="button button-orange"
            type="button"
            onClick={() => window.location.reload()}
          >
            Réessayer
          </button>
          <Link className="button button-line" href="/">
            Retour à l’accueil
          </Link>
        </div>
      </section>
    </>
  );
}
