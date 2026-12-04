export const projectCategories = ['all', 'web', 'iot', 'embedded'] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export function readCategory(value: string | string[] | undefined): ProjectCategory {
  return projectCategories.find((category) => category === value) ?? 'all';
}

export function categoryUrl(category: ProjectCategory) {
  return category === 'all' ? '/portfolio' : `/portfolio?categorie=${category}`;
}

export function matchesCategory(tags: string[], category: ProjectCategory) {
  if (category === 'all') return true;
  const keywords = {
    web: ['web', 'react', 'next.js'],
    iot: ['iot'],
    embedded: ['embedded', 'embarqué', 'c++', 'lidar'],
  };
  return tags.some((tag) => keywords[category].some((word) => tag.toLowerCase().includes(word)));
}
