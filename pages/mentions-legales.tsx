import SEO from '../components/SEO';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

// Dernière mise à jour des mentions légales — à actualiser en cas de changement.
const LAST_UPDATED = '4 juillet 2026';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function MentionsLegales() {
  return (
    <>
      <SEO
        title="Mentions légales – Mehdi Mamdouh"
        description="Mentions légales du site mmsa.app, portfolio de Mehdi Mamdouh (Nice, France)."
      />

      <article className="page-width legal-page">
        <header className="page-heading">
          <h1>Mentions légales</h1>
          <p>Dernière mise à jour : {LAST_UPDATED}</p>
        </header>

        <Section title="Éditeur du site">
          <p>
            Le présent site <span className="legal-code">mmsa.app</span> est édité par :
          </p>
          <ul className="legal-plain">
            <li>Mehdi Mamdouh</li>
            <li>Nice, France</li>
            <li>
              <a href="mailto:mehdimamdouh20@gmail.com">mehdimamdouh20@gmail.com</a>
            </li>
          </ul>
          <p>
            Le site est un portfolio personnel à caractère non commercial, présentant les projets et
            le parcours de son auteur.
          </p>
        </Section>

        <Section title="Directeur de la publication">
          <p>Mehdi Mamdouh, en qualité d&apos;éditeur du site.</p>
        </Section>

        <Section title="Hébergement">
          <p>Le site est hébergé par :</p>
          <ul className="legal-plain">
            <li>Vercel Inc.</li>
            <li>340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis</li>
            <li>
              <a href="https://vercel.com" target="_blank" rel="noreferrer">
                vercel.com
              </a>
            </li>
          </ul>
        </Section>

        <Section title="Propriété intellectuelle">
          <p>
            L&apos;ensemble des contenus présents sur ce site (textes, images, projets, code, charte
            graphique) est, sauf mention contraire, la propriété de Mehdi Mamdouh ou est utilisé
            avec l&apos;autorisation de ses ayants droit. Toute reproduction, représentation ou
            diffusion, totale ou partielle, sans autorisation préalable est interdite et pourrait
            constituer une contrefaçon.
          </p>
        </Section>

        <Section title="Responsabilité">
          <p>
            Les informations diffusées sur ce site sont fournies à titre indicatif. L&apos;éditeur
            s&apos;efforce d&apos;en assurer l&apos;exactitude mais ne saurait être tenu responsable
            des erreurs, omissions ou de l&apos;indisponibilité du site. Le site peut contenir des
            liens vers des sites externes dont l&apos;éditeur n&apos;assume pas la responsabilité du
            contenu.
          </p>
        </Section>

        <Section title="Données personnelles">
          <p>
            Le traitement des données personnelles est détaillé dans la{' '}
            <Link href="/politique-confidentialite">politique de confidentialité</Link>.
          </p>
        </Section>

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
