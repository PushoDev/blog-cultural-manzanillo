import { Link } from '@inertiajs/react';
import type { Category } from '@/types';

type Props = {
  categories: Category[];
  activeSlug?: string;
};

export function CategoryFilter({ categories, activeSlug }: Props) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Link
        href="/"
        className="rounded-full bg-primary px-4 py-2 text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Todos
      </Link>

      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/categories/${category.slug}`}
          className={`rounded-full px-4 py-2 transition-colors hover:opacity-80 ${activeSlug === category.slug
              ? 'bg-primary text-primary-foreground'
              : ''
            }`}
          style={{
            backgroundColor:
              activeSlug === category.slug
                ? category.color
                : category.color + '33',
            color: '#fff',
          }}
        >
          {category.name}
        </Link>
      ))}
    </div>
  );
}
