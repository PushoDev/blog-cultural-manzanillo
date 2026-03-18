import { PostCard } from './PostCard';
import type { Category, Post, User } from '@/types';

type PostWithRelations = Post & {
  category: Category;
  user: User;
};

type Props = {
  posts: {
    data: PostWithRelations[];
    current_page: number;
    last_page: number;
    next_page_url: string | null;
    prev_page_url: string | null;
  };
};

export function PostGrid({ posts }: Props) {
  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.data.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {posts.last_page > 1 && (
        <div className="mt-8 flex justify-center gap-2">
          {posts.prev_page_url && (
            <a
              href={posts.prev_page_url}
              className="rounded-md border px-4 py-2 hover:bg-accent"
            >
              Anterior
            </a>
          )}
          <span className="px-4 py-2 text-muted-foreground">
            Página {posts.current_page} de {posts.last_page}
          </span>
          {posts.next_page_url && (
            <a
              href={posts.next_page_url}
              className="rounded-md border px-4 py-2 hover:bg-accent"
            >
              Siguiente
            </a>
          )}
        </div>
      )}
    </>
  );
}
