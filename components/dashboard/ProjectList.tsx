import { Eye, EyeOff, ExternalLink, Pencil, Plus } from 'lucide-react';
import type { AdminProject } from '@/lib/projects/types';

type Props = {
  projects: AdminProject[];
  onCreate: () => void;
  onEdit: (projectId: string) => void;
};

export default function ProjectList({ projects, onCreate, onEdit }: Props) {
  return (
    <div className="bg-cyber-50 dark:bg-cyber-900 border border-cyber-200 dark:border-cyber-800 rounded-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold font-mono text-cyber-950 dark:text-cyber-100">
          Projets ({projects.length})
        </h2>
        <button
          onClick={onCreate}
          className="inline-flex items-center gap-2 px-3 py-2 bg-cyber-cta hover:bg-cyber-accent text-white font-bold rounded-sm text-sm"
        >
          <Plus size={16} /> Nouveau
        </button>
      </div>

      <ul className="divide-y divide-cyber-200 dark:divide-cyber-800">
        {projects.map((project) => (
          <li key={project.id} className="py-3 flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-cyber-500">#{project.displayOrder}</span>
                <span className="font-semibold text-cyber-950 dark:text-cyber-100 truncate">
                  {project.title.fr}
                </span>
                {project.published ? (
                  <span className="text-xs text-green-500 inline-flex items-center gap-1">
                    <Eye size={12} /> publié
                  </span>
                ) : (
                  <span className="text-xs text-cyber-400 inline-flex items-center gap-1">
                    <EyeOff size={12} /> brouillon
                  </span>
                )}
              </div>
              <div className="text-xs text-cyber-500 font-mono truncate">{project.id}</div>
            </div>
            <a
              href={`/projects/${encodeURIComponent(project.id)}`}
              target="_blank"
              rel="noreferrer"
              className="p-2 text-cyber-500 hover:text-cyber-accent"
              title="Voir le projet"
            >
              <ExternalLink size={16} />
            </a>
            <button
              onClick={() => onEdit(project.id)}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-sm border border-cyber-200 dark:border-cyber-700 rounded-sm hover:border-cyber-accent text-cyber-700 dark:text-cyber-100"
            >
              <Pencil size={14} /> Éditer
            </button>
          </li>
        ))}
        {projects.length === 0 && (
          <li className="py-6 text-center text-cyber-500">
            Aucun projet. Cliquez sur « Nouveau » pour en créer un.
          </li>
        )}
      </ul>
    </div>
  );
}
