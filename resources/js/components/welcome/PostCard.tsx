import { Link } from '@inertiajs/react';
import type { Category, Post, User } from '@/types';

type PostWithRelations = Post & {
  category: Category;
  user: User;
};

type Props = {
  post: PostWithRelations;
};

function formatDate(dateString: string | null): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  const day = date.getDate();
  const month = date.toLocaleDateString('es-ES', { month: 'short' });
  const year = date.getFullYear();
  return `${day} ${month.charAt(0).toUpperCase() + month.slice(1)} ${year}`;
}

function calculateReadingTime(body: string): number {
  const wordsPerMinute = 200;
  const words = body.replace(/<[^>]*>/g, '').split(/\s+/).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export function PostCard({ post }: Props) {
  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group block"
    >
      <article className="h-full overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm transition-shadow hover:shadow-lg">
        <div className="aspect-video overflow-hidden">
          <img
            src={
              post.cover_image ||
              `https://picsum.photos/seed/${post.slug}/800/600`
            }
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="p-4">
          <div
            className="mb-2 w-fit rounded px-2 py-1 text-xs font-medium"
            style={{
              backgroundColor: post.category.color + '20',
              color: post.category.color,
            }}
          >
            {post.category.name}
          </div>
          <h2 className="mb-2 line-clamp-2 text-lg font-semibold transition-colors group-hover:text-primary">
            {post.title}
          </h2>
          <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{post.user.name}</span>
            <div className="flex items-center gap-2">
              <span>{formatDate(post.published_at)}</span>
              <span>·</span>
              <span>{calculateReadingTime(post.body)} min</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
