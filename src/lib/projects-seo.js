import { leadProjects } from '@/data/lead';
import { selectedProjects } from '@/data/selected';

export const allProjects = [...leadProjects, ...selectedProjects];

// A project can also appear under other services it is an example of
export function getProjectsByCategory(category) {
  return allProjects.filter((project) => project.category === category || project.also?.includes(category));
}

export function getProjectBySlug(slug) {
  return allProjects.find((project) => project.slug === slug);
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
  return allProjects.map((project) => project.slug);
}
