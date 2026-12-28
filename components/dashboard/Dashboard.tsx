import Head from 'next/head';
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
        <title>Admin - Mehdi Mamdouh</title>
        <meta name="robots" content="noindex" />
      </Head>

      <section className="page-width admin">
        <header className="admin-header">
          <div>
            <h1>Mon atelier</h1>
            <p className="lede">Connecté en tant que {user?.email ?? '…'}</p>
          </div>
          <a href="/api/auth/logout" className="button button-line">
            Se déconnecter
          </a>
        </header>

        {projectsUnavailable && (
          <p role="alert" className="panel admin-alert">
            Impossible de charger les projets. Rechargez la page pour réessayer.
          </p>
        )}

        {editor ? (
          <ProjectEditor
            key={editor.mode === 'edit' ? `edit:${editor.id}` : 'create'}
            mode={editor.mode}
            project={selected}
            onSaved={onSaved}
            onDeleted={onDeleted}
            onCancel={() => setEditor(null)}
          />
        ) : (
          <div className="admin-layout">
            <ProjectList
              projects={projects}
              onCreate={() => setEditor({ mode: 'create' })}
              onEdit={(id) => setEditor({ mode: 'edit', id })}
            />
            <DashboardSidebar githubUser={githubUser} />
          </div>
        )}
      </section>
    </>
  );
}
