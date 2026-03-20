import { Head, usePage } from '@inertiajs/react';

import { Navbar } from '@/components/welcome/Navbar';
import { BackToTop } from '@/components/welcome/BackToTop';
import { FinalCta } from '@/components/welcome/FinalCta';
import { Footer } from '@/components/welcome/Footer';
import { Hero } from '@/components/welcome/Hero';
import { HowItWorks } from '@/components/welcome/HowItWorks';
import { PostsSection } from '@/components/welcome/PostsSection';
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
    auth?: {
        user: User;
    };
    activeCategory?: string | null;
};

export default function Welcome({
    posts,
    categories,
    canRegister = true,
    activeCategory,
}: PageProps) {
    const { auth } = usePage().props as { auth?: { user: User } };

    return (
        <>
            <Head title="CulturaViva - Blog Cultural" />
            <div className="min-h-screen bg-background">
                <Navbar auth={auth} canRegister={canRegister} />

                <main>
                    <Hero
                        title="CulturaViva"
                        subtitle="Explora el arte, la música, el cine, la literatura y la historia en una comunidad vibrante"
                        ctaLabel="Explorar posts"
                        ctaHref="/#posts"
                        secondaryLabel="Ver categorías"
                        secondaryHref="/categories"
                    />

                    <Stats posts={posts} />

                    <HowItWorks />

                    <Testimonials />

                    <PostsSection
                        initialPosts={posts}
                        categories={categories}
                        activeCategory={activeCategory}
                    />

                    <Faq />

                    <FinalCta isLoggedIn={Boolean(auth?.user)} />
                </main>

                <Footer />

                <BackToTop />
            </div>
        </>
    );
}
