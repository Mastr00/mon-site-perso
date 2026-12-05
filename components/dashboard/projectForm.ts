import type { AdminProject, ProjectMetric } from '@/lib/projects/types';

export type ProjectForm = Omit<AdminProject, 'tags' | 'hardware' | 'metrics'> & {
  tags: string;
  hardware: string;
  metrics: string;
};

export const bilingualFields = [
  { key: 'title', label: 'Titre', multiline: false },
  { key: 'descShort', label: 'Résumé court', multiline: false },
  { key: 'desc', label: 'Description', multiline: true },
  { key: 'idea', label: 'Idée', multiline: true },
  { key: 'challenges', label: 'Défis', multiline: true },
  { key: 'solution', label: 'Solution', multiline: true },
] as const;

const blankText = { fr: '', en: '' };
const emptyProject: ProjectForm = {
  id: '',
  title: blankText,
  desc: blankText,
  descShort: blankText,
  idea: blankText,
  challenges: blankText,
  solution: blankText,
  tags: '',
  hardware: '',
  demo: '',
  repo: '',
  image: '',
  video: '',
  schematic: '',
  metrics: '',
  published: true,
  displayOrder: 0,
};

// Une ligne par chiffre clé : « valeur | libellé FR | libellé EN ».
function metricsToText(metrics: ProjectMetric[]): string {
  return metrics.map((m) => [m.value, m.label.fr, m.label.en].join(' | ')).join('\n');
}

function textToMetrics(text: string): ProjectMetric[] {
  return text
    .split('\n')
    .map((line) => line.split('|').map((part) => part.trim()))
    .filter(([value]) => value)
    .map(([value, fr = '', en = '']) => ({ value, label: { fr, en: en || fr } }));
}

export function projectToForm(project?: AdminProject | null): ProjectForm {
  if (!project) return emptyProject;
  return {
    ...project,
    tags: project.tags.join(', '),
    hardware: project.hardware.join(', '),
    metrics: metricsToText(project.metrics ?? []),
    video: project.video ?? '',
    schematic: project.schematic ?? '',
  };
}

function commaSeparated(value: string) {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export function formToProject(form: ProjectForm): AdminProject {
  return {
    ...form,
    id: form.id.trim(),
    tags: commaSeparated(form.tags),
    hardware: commaSeparated(form.hardware),
    video: form.video.trim(),
    schematic: form.schematic.trim(),
    metrics: textToMetrics(form.metrics),
  };
}
