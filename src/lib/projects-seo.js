import { projects } from '@/data/projects';
import { selectedProjects } from '@/data/selected';
import { generateSlug } from './metadata';

// Earlier work keeps its own pages, so existing links and search results still work
export const earlierProjects = projects.map((project) => ({
  ...project,
  slug: generateSlug(project.title),
  earlier: true,
}));

export const enhancedProjects = [...selectedProjects, ...earlierProjects];

export function getProjectsByCategory(category) {
  return enhancedProjects.filter((project) => project.category === category);
}

export function getProjectBySlug(slug) {
  return enhancedProjects.find((project) => project.slug === slug);
}

export function getAllCategories() {
  return [
    'mobile-app-development',
    'web-application-development',
    'wordpress-development',
    'custom-website-development',
  ];
}

export function getAllProjectSlugs() {
  return enhancedProjects.map((project) => project.slug);
}
