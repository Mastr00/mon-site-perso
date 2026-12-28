import type { Locale } from '../../types';
import type { BilingualText, Project } from './types';

export type ProjectSummary = Pick<Project, 'id' | 'title'>;

// Ces deux projets montrent leur dessin tant qu’ils gardent leur ancienne image.
// Une nouvelle photo choisie dans l’admin s’affiche normalement.
const drawnCovers = ['/images/projects/lidar.jpg', '/images/projects/portfolio.jpg'];

export function projectSummary({ id, title }: Project): ProjectSummary {
  return { id, title };
}

export function projectPhoto({ image }: Pick<Project, 'image'>) {
  return drawnCovers.some((path) => image.endsWith(path)) ? '' : image;
}

export function projectText(text: BilingualText | string, locale: Locale) {
  return typeof text === 'string' ? text : text[locale] || text.fr || text.en;
}

export function projectTitle(project: Pick<Project, 'title'>, locale: Locale) {
  return projectText(project.title, locale)
    .replace(/^[^\p{L}\p{N}]+/u, '')
    .trim();
}
