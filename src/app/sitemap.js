import { articles } from '@/lib/articles';
import { getAllProjectSlugs, getAllCategories } from '@/lib/projects-seo';

export default function sitemap() {
  const baseUrl = 'https://kanishkumar.in';

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/projects`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/book-a-call`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/clients`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];

  // Category pages
  const categoryPages = getAllCategories().map((category) => ({
    url: `${baseUrl}/projects/${category}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // Individual project pages
  const projectPages = getAllProjectSlugs().map((slug) => ({
    url: `${baseUrl}/projects/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const articlePages = [
    { url: `${baseUrl}/articles`, changeFrequency: 'weekly', priority: 0.7 },
    ...articles.map(({ slug, date }) => ({ url: `${baseUrl}/articles/${slug}`, lastModified: date, priority: 0.8 })),
  ];

  return [...staticPages, ...categoryPages, ...projectPages, ...articlePages];
}
