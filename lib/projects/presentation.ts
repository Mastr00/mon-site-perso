import type { Locale } from '../../types';
import type { BilingualText, Project } from './types';

export type ProjectSummary = Pick<
  Project,
  'id' | 'title' | 'desc' | 'descShort' | 'image' | 'tags' | 'repo'
>;

export function projectText(text: BilingualText | string, locale: Locale) {
  return typeof text === 'string' ? text : text[locale] || text.fr || text.en;
}

export function projectTitle(project: Pick<Project, 'title'>, locale: Locale) {
  return projectText(project.title, locale)
    .replace(/^[^\p{L}\p{N}]+/u, '')
    .trim();
}
