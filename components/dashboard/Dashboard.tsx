import { GITHUB_USER } from '@/lib/site';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useUser } from '@auth0/nextjs-auth0/client';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import ProjectEditor from '@/components/dashboard/ProjectEditor';
import ProjectList from '@/components/dashboard/ProjectList';
import type { GithubUser } from '@/lib/server/github';
import type { AdminProject } from '@/lib/projects/types';

type Editor = { mode: 'create' } | { mode: 'edit'; id: string };

type Props = {
  initialProjects: AdminProject[];
  githubUser: GithubUser | null;
  projectsUnavailable: boolean;
};

export default function Dashboard({ initialProjects, githubUser, projectsUnavailable }: Props) {
  const { user } = useUser();
  const [projects, setProjects] = useState<AdminProject[]>(initialProjects);
  const [editor, setEditor] = useState<Editor | null>(null);
  const selected =
    editor?.mode === 'edit' ? projects.find((project) => project.id === editor.id) : null;

  function onSaved(saved: AdminProject) {
    setProjects((current) =>
      [...current.filter((project) => project.id !== saved.id), saved].sort(
        (first, second) => first.displayOrder - second.displayOrder
      )
    );
    setEditor((current) => (current === editor ? null : current));
  }

  function onDeleted(id: string) {
    setProjects((current) => current.filter((project) => project.id !== id));
    setEditor((current) => (current === editor ? null : current));
  }

  return (
    <>
      <Head>
        <title>Dashboard – Mehdi</title>
        <meta name="description" content="Admin dashboard" />
      </Head>

      <div className="bg-cyber-50 dark:bg-cyber-950 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            className="flex flex-col md:flex-row items-center justify-between mb-8 bg-cyber-50 dark:bg-cyber-900 border border-cyber-200 dark:border-cyber-800 p-6 rounded-sm"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="text-center md:text-left mb-4 md:mb-0">
              <h1 className="text-3xl font-bold font-mono text-cyber-950 dark:text-cyber-100">
                <span className="text-cyber-accent">&gt;</span> Dashboard admin
              </h1>
              <p className="text-cyber-500 dark:text-cyber-400 mt-1 text-sm">
                Connecté en tant que <span className="font-mono">{user?.email ?? '…'}</span>
              </p>
            </div>
            <div className="flex items-center gap-4">
              {user?.picture && user.picture.startsWith('http') && (
                // Plain <img> on purpose: next/image optimizer can hang on arbitrary
                // identity-provider avatar hosts that aren't in remotePatterns.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.picture}
                  alt="Profile"
                  width={48}
                  height={48}
                  referrerPolicy="no-referrer"
                  className="rounded-full border-2 border-cyber-accent/30 w-12 h-12 object-cover"
                />
              )}
              <a
                href="/api/auth/logout"
                className="px-4 py-2 text-sm border border-cyber-200 dark:border-cyber-700 rounded-sm hover:border-cyber-accent text-cyber-700 dark:text-cyber-100"
              >
                Se déconnecter
              </a>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main: Projects CRUD */}
            <section className="lg:col-span-2 space-y-6">
              <ProjectList
                projects={projects}
                onCreate={() => setEditor({ mode: 'create' })}
                onEdit={(id) => setEditor({ mode: 'edit', id })}
              />

              {projectsUnavailable && (
                <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                  Impossible de charger les projets. Rechargez la page pour réessayer.
                </p>
              )}
              {editor && (
                <ProjectEditor
                  key={editor.mode === 'edit' ? `edit:${editor.id}` : 'create'}
                  mode={editor.mode}
                  project={selected}
                  onSaved={onSaved}
                  onDeleted={onDeleted}
                  onCancel={() => setEditor(null)}
                />
              )}
            </section>

            {/* Sidebar: GitHub + shortcuts */}
            <DashboardSidebar githubUser={githubUser} />
          </div>
        </div>
      </div>
    </>
  );
}
