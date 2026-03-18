import { Head, Link, usePage } from '@inertiajs/react';

import { logout } from '@/routes';
import { CategoryFilter } from '@/components/welcome/CategoryFilter';
import { FinalCta } from '@/components/welcome/FinalCta';
import { Footer } from '@/components/welcome/Footer';
import { Hero } from '@/components/welcome/Hero';
import { HowItWorks } from '@/components/welcome/HowItWorks';
import { PostGrid } from '@/components/welcome/PostGrid';
import { Stats } from '@/components/welcome/Stats';
import { Testimonials } from '@/components/welcome/Testimonials';
import { Faq } from '@/components/welcome/Faq';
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
    const { auth } = usePage().props as { auth?: { user?: User } };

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
                                {auth?.user ? (
                                    <>
                                        <Link
                                            href="/dashboard"
                                            className="text-sm text-muted-foreground hover:text-foreground"
                                        >
                                            Dashboard
                                        </Link>
                                        <Link
                                            href={logout()}
                                            method="post"
                                            as="button"
                                            className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90"
                                        >
                                            Cerrar sesión
                                        </Link>
                                    </>
                                ) : (
                                    <>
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
                                    </>
                                )}
                            </div>
                        </nav>
                    </div>
                </header>

                <main>
                    <Hero
                        title="CulturaViva"
                        subtitle="Explora el arte, la música, el cine, la literatura y la historia"
                        ctaLabel={auth?.user ? 'Crear un post' : 'Explorar posts'}
                        ctaHref={auth?.user ? '/posts/create' : '/'}
                        secondaryLabel={
                            auth?.user ? 'Ver mis posts' : 'Ver categorías'
                        }
                        secondaryHref={auth?.user ? '/posts' : '/categories'}
                    />

                    <section className="py-8">
                        <div className="container mx-auto px-4">
                            <CategoryFilter categories={categories} />
                        </div>
                    </section>

                    <Stats posts={posts} />

                    <HowItWorks />

                    <Testimonials />

                    <section className="py-8">
                        <div className="container mx-auto px-4">
                            <PostGrid posts={posts} />
                        </div>
                    </section>

                    <Faq />

                    <FinalCta isLoggedIn={Boolean(auth?.user)} />
                </main>

                <Footer />
            </div>
        </>
    );
}
