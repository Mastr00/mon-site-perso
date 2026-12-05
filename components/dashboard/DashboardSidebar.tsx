import { BarChart3, CheckCircle, ExternalLink, Rocket } from 'lucide-react';
import type { GithubUser } from '@/lib/server/github';
import GithubWidget from './GithubWidget';

export default function DashboardSidebar({ githubUser }: { githubUser: GithubUser | null }) {
  return (
    <aside className="space-y-6">
      <GithubWidget githubUser={githubUser} />

      <div className="bg-cyber-50 dark:bg-cyber-900 border border-cyber-200 dark:border-cyber-800 rounded-sm p-6 space-y-3">
        <h3 className="text-sm font-bold font-mono text-cyber-950 dark:text-cyber-100 flex items-center gap-2">
          <Rocket size={16} className="text-cyber-accent" /> Deploy
        </h3>
        <a
          href="https://vercel.com/dashboard"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between text-sm text-cyber-700 dark:text-cyber-100 hover:text-cyber-accent"
        >
          Vercel dashboard <ExternalLink size={14} />
        </a>
        <a
          href="https://supabase.com/dashboard/project/jkascxrnpgaqsxcskzzi"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between text-sm text-cyber-700 dark:text-cyber-100 hover:text-cyber-accent"
        >
          Supabase project <ExternalLink size={14} />
        </a>
        <p className="text-xs text-cyber-500 pt-2 border-t border-cyber-200 dark:border-cyber-800">
          Après un changement, le cache ISR se rafraîchit en 60 s sur{' '}
          <span className="font-mono">/portfolio</span>.
        </p>
      </div>

      <div className="bg-cyber-50 dark:bg-cyber-900 border border-cyber-200 dark:border-cyber-800 rounded-sm p-6 space-y-2">
        <h3 className="text-sm font-bold font-mono text-cyber-950 dark:text-cyber-100 flex items-center gap-2">
          <BarChart3 size={16} className="text-cyber-accent" /> Analytics
        </h3>
        <a
          href="https://vercel.com/mehdis-projects-9abe5099/mon-site-perso/analytics"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between text-sm text-cyber-700 dark:text-cyber-100 hover:text-cyber-accent"
        >
          Vercel Analytics <ExternalLink size={14} />
        </a>
        <a
          href="https://vercel.com/mehdis-projects-9abe5099/mon-site-perso/speed-insights"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between text-sm text-cyber-700 dark:text-cyber-100 hover:text-cyber-accent"
        >
          Speed Insights <ExternalLink size={14} />
        </a>
      </div>

      <div className="bg-cyber-accent/5 border border-cyber-accent/30 rounded-sm p-4 text-xs text-cyber-600 dark:text-cyber-300 flex items-start gap-2">
        <CheckCircle size={14} className="text-cyber-accent mt-0.5 shrink-0" />
        Les écritures sont protégées par ton email admin côté API. Seul{' '}
        <span className="font-mono">{process.env.NEXT_PUBLIC_ADMIN_HINT ?? 'toi'}</span> peut
        modifier.
      </div>
    </aside>
  );
}
