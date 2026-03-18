import type { Category, Post, User } from '@/types';

type StatsProps = {
  posts: {
    data: (Post & { user: User; category: Category })[];
    total: number;
  };
};

export function Stats({ posts }: StatsProps) {
  const uniqueAuthors = new Set(posts.data.map((post) => post.user.id));
  const uniqueCategories = new Set(posts.data.map((post) => post.category.id));

  return (
    <section className="bg-muted/40 py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-foreground">
            Estadísticas rápidas
          </h2>
          <p className="mt-4 text-muted-foreground">
            Datos en tiempo real de los posts y la comunidad.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border bg-card p-8 text-center shadow-sm">
            <div className="text-5xl font-bold text-foreground">
              {posts.total}
            </div>
            <div className="mt-2 text-sm text-muted-foreground">
              Posts totales
            </div>
          </div>

          <div className="rounded-lg border bg-card p-8 text-center shadow-sm">
            <div className="text-5xl font-bold text-foreground">
              {uniqueAuthors.size}
            </div>
            <div className="mt-2 text-sm text-muted-foreground">
              Autores activos
            </div>
          </div>

          <div className="rounded-lg border bg-card p-8 text-center shadow-sm">
            <div className="text-5xl font-bold text-foreground">
              {uniqueCategories.size}
            </div>
            <div className="mt-2 text-sm text-muted-foreground">
              Categorías usadas
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
