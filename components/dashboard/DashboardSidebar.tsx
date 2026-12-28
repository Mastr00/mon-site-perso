import { ExternalLink } from 'lucide-react';
import type { GithubUser } from '@/lib/server/github';
import GithubWidget from './GithubWidget';

const services = [
  { label: 'Vercel', href: 'https://vercel.com/dashboard' },
  {
    label: 'Supabase',
    href: 'https://supabase.com/dashboard/project/jkascxrnpgaqsxcskzzi',
  },
  {
    label: 'Statistiques de visite',
    href: 'https://vercel.com/mehdis-projects-9abe5099/mon-site-perso/analytics',
  },
  {
    label: 'Vitesse du site',
    href: 'https://vercel.com/mehdis-projects-9abe5099/mon-site-perso/speed-insights',
  },
];

export default function DashboardSidebar({ githubUser }: { githubUser: GithubUser | null }) {
  return (
    <aside className="admin-side">
      <section>
        <h2>Raccourcis</h2>
        <ul>
          {services.map(({ label, href }) => (
            <li key={href}>
              <a className="text-link" href={href} target="_blank" rel="noreferrer">
                {label} <ExternalLink size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
      <GithubWidget githubUser={githubUser} />
      <section>
        <h2>Bon à savoir</h2>
        <p>Une modification apparaît sur le site en une minute environ.</p>
        <p>Seul ton compte admin peut modifier les projets.</p>
      </section>
    </aside>
  );
}
