import Link from 'next/link';
import { generateBreadcrumbStructuredData } from '@/lib/metadata';

export default function Breadcrumb({ items }) {
  const breadcrumbs = [
    { name: 'Home', href: '/' },
    ...items
  ];

  // Generate structured data
  const structuredData = generateBreadcrumbStructuredData(breadcrumbs);

  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      <nav className="mb-8 text-sm" aria-label="Breadcrumb">
        <ol className="flex flex-wrap gap-x-2 gap-y-1 text-ide-muted">
          {breadcrumbs.map((crumb, index) => {
            const last = index === breadcrumbs.length - 1;
            return (
              <li key={crumb.href} className="flex gap-2">
                {index > 0 && <span aria-hidden="true">/</span>}
                {last
                  ? <span aria-current="page">{crumb.name}</span>
                  : <Link href={crumb.href} className="hover:text-ide-strong hover:underline">{crumb.name}</Link>}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
