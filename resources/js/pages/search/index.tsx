import { Head, Link, usePage } from '@inertiajs/react';
import { Search, X, SlidersHorizontal, Sparkles } from 'lucide-react';
import { Navbar } from '@/components/welcome/Navbar';
import { BackToTop } from '@/components/welcome/BackToTop';
import { PostGrid } from '@/components/welcome/PostGrid';
import { Footer } from '@/components/welcome/Footer';
import type { Category, Post, User } from '@/types';

type PostWithRelations = Post & {
    user: User;
    category: Category;
};

type PageProps = {
    query: string;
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
};

export default function SearchIndex({ query, posts, categories }: PageProps) {
    return (
        <>
            <Head title={`Buscar: ${query} - CulturaViva`} />
            <div className="min-h-screen bg-background">
                <Navbar />

                <div className="pt-24 pb-12">
                    <div className="container mx-auto px-4">
                        <div className="mx-auto mb-8 max-w-2xl text-center">
                            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                                <Search className="h-8 w-8 text-primary" />
                            </div>
                            <h1 className="mb-2 text-3xl font-bold text-foreground">
                                Resultados de búsqueda
                            </h1>
                            <p className="text-muted-foreground">
                                {posts.total} resultado
                                {posts.total !== 1 ? 's' : ''} para "{query}"
                            </p>
                        </div>

                        <div className="flex justify-center">
                            <Link
                                href="/"
                                className="inline-flex items-center gap-2 rounded-full border px-6 py-3 font-medium transition-colors hover:bg-muted"
                            >
                                <X className="h-4 w-4" />
                                Limpiar búsqueda
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-4 py-12">
                    {posts.data.length > 0 ? (
                        <PostGrid posts={posts} />
                    ) : (
                        <div className="rounded-2xl border bg-card/50 p-16 text-center">
                            <Search className="mx-auto mb-4 h-16 w-16 text-muted-foreground/30" />
                            <h2 className="mb-2 text-xl font-bold text-foreground">
                                No hay resultados
                            </h2>
                            <p className="mb-6 text-muted-foreground">
                                Intenta con otros términos de búsqueda
                            </p>
                            <Link
                                href="/"
                                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                            >
                                Volver al inicio
                            </Link>
                        </div>
                    )}
                </div>

                <Footer />
                <BackToTop />
            </div>
        </>
    );
}
