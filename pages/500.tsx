import Link from 'next/link';
import { RotateCcw } from 'lucide-react';

// Static 500 page — Next renders this for unhandled server errors. We can't
// rely on LanguageContext here because the global error path may bypass _app
// in some scenarios, so the copy is hardcoded.
export default function Custom500() {
  return (
    <section className="page-width error-page page-heading">
      <p className="discipline">Erreur 500</p>
      <h1>Le serveur a rencontré un problème</h1>
      <p>La page n’a pas pu se charger. Réessayez dans un instant.</p>
      <div className="intro-actions">
        <button className="ink-button" type="button" onClick={() => window.location.reload()}>
          <RotateCcw size={18} aria-hidden="true" />
          Réessayer
        </button>
        <Link className="text-link" href="/">
          Retour à l’accueil
        </Link>
      </div>
    </section>
  );
}
