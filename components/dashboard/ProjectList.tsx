import { Pencil, Plus } from 'lucide-react';
import { ProjectSticker } from '@/components/drawings/ProjectDrawing';
import type { AdminProject } from '@/lib/projects/types';

type Props = {
  projects: AdminProject[];
  onCreate: () => void;
  onEdit: (projectId: string) => void;
};

export default function ProjectList({ projects, onCreate, onEdit }: Props) {
  return (
    <div className="panel">
      <div className="admin-title">
        <h2>Projets ({projects.length})</h2>
        <button type="button" onClick={onCreate} className="button button-navy">
          <Plus size={18} aria-hidden="true" /> Nouveau projet
        </button>
      </div>

      <ul className="admin-list">
        {projects.map((project) => (
          <li key={project.id}>
            <ProjectSticker id={project.id} />
            <div>
              <h3>{project.title.fr || project.id}</h3>
              <p>
                <span className={project.published ? 'admin-status is-live' : 'admin-status'}>
                  {project.published ? 'Publié' : 'Brouillon'}
                </span>
                Position {project.displayOrder}
              </p>
            </div>
            <div className="admin-row-actions">
              {project.published && (
                <a
                  className="text-link"
                  href={`/projects/${encodeURIComponent(project.id)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Voir ${project.title.fr || project.id} sur le site`}
                >
                  Voir
                </a>
              )}
              <button
                type="button"
                onClick={() => onEdit(project.id)}
                className="button button-line"
                aria-label={`Modifier ${project.title.fr || project.id}`}
              >
                <Pencil size={16} aria-hidden="true" /> Modifier
              </button>
            </div>
          </li>
        ))}
        {projects.length === 0 && (
          <li>Aucun projet. Cliquez sur « Nouveau projet » pour en créer un.</li>
        )}
      </ul>
    </div>
  );
}
