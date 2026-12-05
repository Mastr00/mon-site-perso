import type { AdminProject, Project, ProjectInput, ProjectMetric } from '../projects/types';

// Shape de la row en DB (colonnes plates snake_case)
export type ProjectRow = {
  id: string;
  title_fr: string;
  title_en: string;
  desc_fr: string;
  desc_en: string;
  desc_short_fr: string;
  desc_short_en: string;
  idea_fr: string | null;
  idea_en: string | null;
  challenges_fr: string | null;
  challenges_en: string | null;
  solution_fr: string | null;
  solution_en: string | null;
  tags: string[];
  demo: string | null;
  repo: string | null;
  image: string | null;
  hardware: string[];
  // Optional until supabase/migrations/20261205_project_media.sql is applied.
  video?: string | null;
  schematic?: string | null;
  metrics?: unknown;
  published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
};

// Ne garde que les chiffres clés bien formés (la colonne jsonb n'est pas typée).
export function readMetrics(value: unknown): ProjectMetric[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== 'object') return [];
    const { value: metricValue, label } = item as Record<string, unknown>;
    if (typeof metricValue !== 'string' || !metricValue.trim()) return [];
    const labels = (label ?? {}) as Record<string, unknown>;
    const fr = typeof labels.fr === 'string' ? labels.fr : '';
    const en = typeof labels.en === 'string' ? labels.en : '';
    return [{ value: metricValue.trim(), label: { fr, en } }];
  });
}

// Convertit une row DB en shape applicative (bilingue imbriqué)
export function rowToProject(row: ProjectRow): Project {
  return {
    id: row.id,
    title: { fr: row.title_fr, en: row.title_en },
    desc: { fr: row.desc_fr, en: row.desc_en },
    descShort: { fr: row.desc_short_fr, en: row.desc_short_en },
    idea: { fr: row.idea_fr ?? '', en: row.idea_en ?? '' },
    challenges: { fr: row.challenges_fr ?? '', en: row.challenges_en ?? '' },
    solution: { fr: row.solution_fr ?? '', en: row.solution_en ?? '' },
    tags: row.tags,
    demo: row.demo ?? '',
    repo: row.repo ?? '',
    image: row.image ?? '',
    hardware: row.hardware,
    video: row.video ?? '',
    schematic: row.schematic ?? '',
    metrics: readMetrics(row.metrics),
  };
}

export function rowToAdminProject(row: ProjectRow): AdminProject {
  return { ...rowToProject(row), published: row.published, displayOrder: row.display_order };
}

export function projectToRow(p: ProjectInput): Partial<ProjectRow> {
  const row: Partial<ProjectRow> = { id: p.id };
  if (p.title) {
    row.title_fr = p.title.fr;
    row.title_en = p.title.en;
  }
  if (p.desc) {
    row.desc_fr = p.desc.fr;
    row.desc_en = p.desc.en;
  }
  if (p.descShort) {
    row.desc_short_fr = p.descShort.fr;
    row.desc_short_en = p.descShort.en;
  }
  if (p.idea) {
    row.idea_fr = p.idea.fr;
    row.idea_en = p.idea.en;
  }
  if (p.challenges) {
    row.challenges_fr = p.challenges.fr;
    row.challenges_en = p.challenges.en;
  }
  if (p.solution) {
    row.solution_fr = p.solution.fr;
    row.solution_en = p.solution.en;
  }
  if (p.tags !== undefined) row.tags = p.tags;
  if (p.demo !== undefined) row.demo = p.demo;
  if (p.repo !== undefined) row.repo = p.repo;
  if (p.image !== undefined) row.image = p.image;
  if (p.hardware !== undefined) row.hardware = p.hardware;
  if (p.video !== undefined) row.video = p.video;
  if (p.schematic !== undefined) row.schematic = p.schematic;
  if (p.metrics !== undefined) row.metrics = readMetrics(p.metrics);
  if (p.published !== undefined) row.published = p.published;
  if (p.displayOrder !== undefined) row.display_order = p.displayOrder;
  return row;
}
