import SEO from '../components/SEO';
import Link from 'next/link';
import { motion } from 'framer-motion';

// Dernière mise à jour des mentions légales — pense à l'actualiser en cas de changement.
const LAST_UPDATED = '4 juillet 2026';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="text-xl font-bold font-mono text-cyber-950 dark:text-cyber-100 mb-3">
        <span className="text-cyber-accent">&gt;</span> {title}
      </h2>
      <div className="text-cyber-600 dark:text-cyber-300 leading-relaxed space-y-3 text-sm">
        {children}
      </div>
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

      <div className="min-h-screen py-20 px-4 sm:px-6 bg-cyber-50 dark:bg-cyber-950">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-4xl font-bold font-mono text-cyber-950 dark:text-cyber-100 mb-2">
            <span className="text-cyber-accent">&gt;</span> Mentions légales
          </h1>
          <p className="text-cyber-500 text-sm mb-10">Dernière mise à jour : {LAST_UPDATED}</p>

          <Section title="Éditeur du site">
            <p>
              Le présent site <span className="font-mono">mmsa.app</span> est édité par :
            </p>
            <ul className="list-none space-y-1 font-mono">
              <li>Mehdi Mamdouh</li>
              <li>Nice, France</li>
              <li>
                <a
                  href="mailto:mehdimamdouh20@gmail.com"
                  className="text-cyber-accent hover:underline"
                >
                  mehdimamdouh20@gmail.com
                </a>
              </li>
            </ul>
            <p>
              Le site est un portfolio personnel à caractère non commercial, présentant les projets
              et le parcours de son auteur.
            </p>
          </Section>

          <Section title="Directeur de la publication">
            <p>Mehdi Mamdouh, en qualité d&apos;éditeur du site.</p>
          </Section>

          <Section title="Hébergement">
            <p>Le site est hébergé par :</p>
            <ul className="list-none space-y-1 font-mono">
              <li>Vercel Inc.</li>
              <li>340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis</li>
              <li>
                <a
                  href="https://vercel.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-cyber-accent hover:underline"
                >
                  vercel.com
                </a>
              </li>
            </ul>
          </Section>

          <Section title="Propriété intellectuelle">
            <p>
              L&apos;ensemble des contenus présents sur ce site (textes, images, projets, code,
              charte graphique) est, sauf mention contraire, la propriété de Mehdi Mamdouh ou est
              utilisé avec l&apos;autorisation de ses ayants droit. Toute reproduction,
              représentation ou diffusion, totale ou partielle, sans autorisation préalable est
              interdite et pourrait constituer une contrefaçon.
            </p>
          </Section>

          <Section title="Responsabilité">
            <p>
              Les informations diffusées sur ce site sont fournies à titre indicatif. L&apos;éditeur
              s&apos;efforce d&apos;en assurer l&apos;exactitude mais ne saurait être tenu
              responsable des erreurs, omissions ou de l&apos;indisponibilité du site. Le site peut
              contenir des liens vers des sites externes dont l&apos;éditeur n&apos;assume pas la
              responsabilité du contenu.
            </p>
          </Section>

          <Section title="Données personnelles">
            <p>
              Le traitement des données personnelles est détaillé dans la{' '}
              <Link href="/politique-confidentialite" className="text-cyber-accent hover:underline">
                politique de confidentialité
              </Link>
              .
            </p>
          </Section>

          <div className="mt-12 pt-6 border-t border-cyber-200 dark:border-cyber-800">
            <Link href="/" className="text-cyber-accent hover:underline font-mono text-sm">
              &larr; Retour à l&apos;accueil
            </Link>
          </div>
        </motion.div>
      </div>
    </>
  );
}
