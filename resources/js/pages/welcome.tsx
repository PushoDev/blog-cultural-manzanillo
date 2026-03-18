import { Head, Link } from '@inertiajs/react';

import type { Category, Post, User } from '@/types';

type PostWithRelations = Post & {
    user: User;
    category: Category;
};

type PageProps = {
    posts: {
        data: PostWithRelations[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        next_page_url: string | null;
        prev_page_url: string | null;
    };
    categories: Category[];
    canRegister?: boolean;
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
    return Math.ceil(words / wordsPerMinute);
}

export default function Welcome({
    posts,
    categories,
    canRegister = true,
}: PageProps) {
    return (
        <>
            <Head title="CulturaViva - Blog Cultural" />
            <div className="min-h-screen bg-background">
                <header className="border-b">
                    <div className="container mx-auto px-4 py-4">
                        <nav className="flex items-center justify-between">
                            <Link
                                href="/"
                                className="text-2xl font-bold text-foreground"
                            >
                                CulturaViva
                            </Link>
                            <div className="flex items-center gap-4">
                                <Link
                                    href="/login"
                                    className="text-sm text-muted-foreground hover:text-foreground"
                                >
                                    Iniciar sesión
                                </Link>
                                {canRegister && (
                                    <Link
                                        href="/register"
                                        className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90"
                                    >
                                        Registrarse
                                    </Link>
                                )}
                            </div>
                        </nav>
                    </div>
                </header>

                <main>
                    <section className="bg-muted/50 py-12">
                        <div className="container mx-auto px-4 text-center">
                            <h1 className="mb-2 text-4xl font-bold text-foreground">
                                CulturaViva
                            </h1>
                            <p className="text-lg text-muted-foreground">
                                Explora el arte, la música, el cine, la
                                literatura y la historia
                            </p>
                        </div>
                    </section>

                    <section className="py-8">
                        <div className="container mx-auto px-4">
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
                                        className="rounded-full px-4 py-2 transition-colors hover:opacity-80"
                                        style={{
                                            backgroundColor: category.color,
                                            color: '#fff',
                                        }}
                                    >
                                        {category.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="py-8">
                        <div className="container mx-auto px-4">
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {posts.data.map((post) => (
                                    <Link
                                        key={post.id}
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
                                                        backgroundColor:
                                                            post.category
                                                                .color + '20',
                                                        color: post.category
                                                            .color,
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
                                                    <span>
                                                        {post.user.name}
                                                    </span>
                                                    <div className="flex items-center gap-2">
                                                        <span>
                                                            {formatDate(
                                                                post.published_at,
                                                            )}
                                                        </span>
                                                        <span>·</span>
                                                        <span>
                                                            {calculateReadingTime(
                                                                post.body,
                                                            )}{' '}
                                                            min
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </article>
                                    </Link>
                                ))}
                            </div>

                            {posts.last_page > 1 && (
                                <div className="mt-8 flex justify-center gap-2">
                                    {posts.prev_page_url && (
                                        <Link
                                            href={posts.prev_page_url}
                                            className="rounded-md border px-4 py-2 hover:bg-accent"
                                        >
                                            Anterior
                                        </Link>
                                    )}
                                    <span className="px-4 py-2 text-muted-foreground">
                                        Página {posts.current_page} de{' '}
                                        {posts.last_page}
                                    </span>
                                    {posts.next_page_url && (
                                        <Link
                                            href={posts.next_page_url}
                                            className="rounded-md border px-4 py-2 hover:bg-accent"
                                        >
                                            Siguiente
                                        </Link>
                                    )}
                                </div>
                            )}
                        </div>
                    </section>
                </main>

                <footer className="mt-12 border-t py-8">
                    <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
                        <p>
                            © 2026 CulturaViva. Todos los derechos reservados.
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}
