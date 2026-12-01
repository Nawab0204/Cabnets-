export type ProjectCategory =
  | 'Media Walls'
  | 'Storage'
  | 'Wall Panelling'
  | 'Other Timberwork';

export interface ProjectRecord {
  slug: string;
  title: string;
  category: ProjectCategory;
  isIllustrativeConcept: boolean;
  shortDescription: string;
  fullDescription: string;
  designConsiderations: string[];
  materialsAndFinishes: string[];
  image: string;
  imageAlt: string;
  secondaryImages: Array<{
    src: string;
    alt: string;
    caption: string;
  }>;
  featuredOnHome?: boolean;
  gridSpan?: 'wide' | 'tall' | 'standard';
}

export function getActivePortfolioCategories(
  projects: readonly ProjectRecord[]
): Array<'All Work' | ProjectCategory> {
  const orderedCategories: ProjectCategory[] = [
    'Media Walls',
    'Storage',
    'Wall Panelling',
    'Other Timberwork',
  ];

  const present = orderedCategories.filter((cat) =>
    projects.some((project) => project.category === cat)
  );

  return ['All Work', ...present];
}

export function filterProjectsByCategory(
  projects: readonly ProjectRecord[],
  category: 'All Work' | ProjectCategory
): ProjectRecord[] {
  if (category === 'All Work') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

export function findProjectBySlug(
  projects: readonly ProjectRecord[],
  slug: string
): ProjectRecord | undefined {
  return projects.find((project) => project.slug === slug);
}
