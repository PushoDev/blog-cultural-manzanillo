import { Link } from '@inertiajs/react';
import {
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    Inbox,
} from 'lucide-react';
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
        per_page: number;
        total: number;
        next_page_url: string | null;
        prev_page_url: string | null;
    };
};

function generatePageUrl(page: number): string {
    const url = new URL(window.location.href);
    url.searchParams.set('page', page.toString());
    return url.toString();
}

export function PostGrid({ posts }: Props) {
    const getPageNumbers = () => {
        const pages: (number | string)[] = [];
        const total = posts.last_page;
        const current = posts.current_page;
        const delta = 2;

        for (let i = 1; i <= total; i++) {
            if (
                i === 1 ||
                i === total ||
                (i >= current - delta && i <= current + delta)
            ) {
                pages.push(i);
            } else if (pages[pages.length - 1] !== '...') {
                pages.push('...');
            }
        }

        return pages;
    };

    if (posts.data.length === 0) {
        return (
            <div className="rounded-2xl border bg-card/50 p-16 text-center">
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                    <Inbox className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-foreground">
                    No hay posts disponibles
                </h3>
                <p className="mb-6 text-muted-foreground">
                    Sé el primero en publicar contenido cultural en esta
                    categoría.
                </p>
                <Link
                    href="/posts/create"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                    Crear el primer post
                </Link>
            </div>
        );
    }

    return (
        <>
            <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                    Mostrando{' '}
                    <span className="font-medium text-foreground">
                        {(posts.current_page - 1) * posts.per_page + 1}
                    </span>{' '}
                    a{' '}
                    <span className="font-medium text-foreground">
                        {Math.min(
                            posts.current_page * posts.per_page,
                            posts.total,
                        )}
                    </span>{' '}
                    de{' '}
                    <span className="font-medium text-foreground">
                        {posts.total}
                    </span>{' '}
                    posts
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {posts.data.map((post) => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>

            {posts.last_page > 1 && (
                <nav className="mt-12 flex items-center justify-center gap-1">
                    <Link
                        href={generatePageUrl(1)}
                        className="rounded-xl border bg-card p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
                        aria-label="Primera página"
                    >
                        <ChevronsLeft className="h-5 w-5" />
                    </Link>

                    <Link
                        href={posts.prev_page_url || '#'}
                        className="rounded-xl border bg-card p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
                        aria-label="Página anterior"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </Link>

                    <div className="flex items-center gap-1">
                        {getPageNumbers().map((page, index) =>
                            page === '...' ? (
                                <span
                                    key={`ellipsis-${index}`}
                                    className="px-3 py-2 text-muted-foreground"
                                >
                                    ...
                                </span>
                            ) : (
                                <Link
                                    key={page}
                                    href={generatePageUrl(page as number)}
                                    className={`min-w-[40px] rounded-xl px-3 py-2 text-center text-sm font-medium transition-colors ${
                                        page === posts.current_page
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-card text-muted-foreground hover:bg-muted hover:text-foreground'
                                    }`}
                                >
                                    {page}
                                </Link>
                            ),
                        )}
                    </div>

                    <Link
                        href={posts.next_page_url || '#'}
                        className="rounded-xl border bg-card p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
                        aria-label="Página siguiente"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </Link>

                    <Link
                        href={generatePageUrl(posts.last_page)}
                        className="rounded-xl border bg-card p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
                        aria-label="Última página"
                    >
                        <ChevronsRight className="h-5 w-5" />
                    </Link>
                </nav>
            )}
        </>
    );
}
