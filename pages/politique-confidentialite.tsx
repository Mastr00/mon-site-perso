import SEO from '../components/SEO';
import Link from 'next/link';
import { motion } from 'framer-motion';

// Dernière mise à jour — à actualiser si tu ajoutes/retires un service qui traite des données.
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

export default function PolitiqueConfidentialite() {
  return (
    <>
      <SEO
        title="Politique de confidentialité – Mehdi Mamdouh"
        description="Politique de confidentialité et traitement des données personnelles du site mmsa.app, conforme au RGPD."
      />

      <div className="min-h-screen py-20 px-4 sm:px-6 bg-cyber-50 dark:bg-cyber-950">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-4xl font-bold font-mono text-cyber-950 dark:text-cyber-100 mb-2">
            <span className="text-cyber-accent">&gt;</span> Politique de confidentialité
          </h1>
          <p className="text-cyber-500 text-sm mb-10">Dernière mise à jour : {LAST_UPDATED}</p>

          <Section title="Responsable du traitement">
            <p>
              Le responsable du traitement des données collectées sur{' '}
              <span className="font-mono">mmsa.app</span> est Mehdi Mamdouh (Nice, France),
              joignable à l&apos;adresse{' '}
              <a
                href="mailto:mehdimamdouh20@gmail.com"
                className="text-cyber-accent hover:underline"
              >
                mehdimamdouh20@gmail.com
              </a>
              .
            </p>
          </Section>

          <Section title="Données collectées et finalités">
            <p>Ce site collecte des données personnelles dans les cas suivants :</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Formulaire de contact</strong> : nom, adresse e-mail et contenu du message,
                afin de répondre à votre demande. L&apos;envoi est traité par le service{' '}
                <span className="font-mono">Formspree</span>.
              </li>
              <li>
                <strong>Espace d&apos;administration</strong> : en cas de connexion à l&apos;espace
                privé (réservé à l&apos;éditeur), l&apos;authentification via{' '}
                <span className="font-mono">Auth0</span> traite une adresse e-mail et, le cas
                échéant, une photo de profil.
              </li>
              <li>
                <strong>Mesure d&apos;audience</strong> : des statistiques de fréquentation
                anonymisées sont collectées via <span className="font-mono">Vercel Analytics</span>{' '}
                et <span className="font-mono">Vercel Speed Insights</span>, sans cookie de suivi ni
                identification personnelle.
              </li>
            </ul>
          </Section>

          <Section title="Base légale">
            <p>
              Le traitement des données du formulaire de contact repose sur votre consentement et
              sur l&apos;intérêt légitime de l&apos;éditeur à répondre à ses correspondants. La
              mesure d&apos;audience repose sur l&apos;intérêt légitime de l&apos;éditeur à
              améliorer son site.
            </p>
          </Section>

          <Section title="Destinataires et sous-traitants">
            <p>
              Vos données ne sont ni vendues ni cédées. Elles peuvent être traitées par les
              prestataires techniques suivants, dans le strict cadre du fonctionnement du site :
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <span className="font-mono">Vercel Inc.</span> — hébergement et mesure
                d&apos;audience (États-Unis)
              </li>
              <li>
                <span className="font-mono">Formspree, Inc.</span> — traitement du formulaire de
                contact (États-Unis)
              </li>
              <li>
                <span className="font-mono">Okta / Auth0</span> — authentification de
                l&apos;administration (États-Unis)
              </li>
              <li>
                <span className="font-mono">Supabase</span> — base de données des projets
              </li>
            </ul>
            <p>
              Certains de ces prestataires étant situés hors de l&apos;Union européenne, les
              transferts de données sont encadrés par des garanties appropriées (clauses
              contractuelles types de la Commission européenne).
            </p>
          </Section>

          <Section title="Durée de conservation">
            <p>
              Les messages reçus via le formulaire de contact sont conservés le temps nécessaire au
              traitement de la demande, puis archivés ou supprimés. Les statistiques de
              fréquentation sont conservées de façon agrégée et anonyme.
            </p>
          </Section>

          <Section title="Cookies">
            <p>
              Ce site n&apos;utilise pas de cookie publicitaire ni de traceur tiers à des fins
              marketing. Les outils de mesure d&apos;audience employés fonctionnent sans cookie.
              Seuls des cookies strictement nécessaires (par exemple pour la session
              d&apos;administration) peuvent être déposés ; ceux-ci sont exemptés de consentement.
            </p>
          </Section>

          <Section title="Vos droits">
            <p>
              Conformément au Règlement général sur la protection des données (RGPD) et à la loi «
              Informatique et Libertés », vous disposez d&apos;un droit d&apos;accès, de
              rectification, d&apos;effacement, d&apos;opposition, de limitation et de portabilité
              de vos données. Vous pouvez exercer ces droits en écrivant à{' '}
              <a
                href="mailto:mehdimamdouh20@gmail.com"
                className="text-cyber-accent hover:underline"
              >
                mehdimamdouh20@gmail.com
              </a>
              .
            </p>
            <p>
              Vous avez également le droit d&apos;introduire une réclamation auprès de la CNIL
              (Commission nationale de l&apos;informatique et des libertés),{' '}
              <a
                href="https://www.cnil.fr"
                target="_blank"
                rel="noreferrer"
                className="text-cyber-accent hover:underline"
              >
                www.cnil.fr
              </a>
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
