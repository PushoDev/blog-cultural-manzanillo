import { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import { Search, SlidersHorizontal, X, Sparkles } from 'lucide-react';
import { PostGrid } from './PostGrid';
import type { Category, Post, User } from '@/types';

type PostWithRelations = Post & {
    user: User;
    category: Category;
};

type PostsData = {
    data: PostWithRelations[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    next_page_url: string | null;
    prev_page_url: string | null;
};

type Props = {
    initialPosts: PostsData;
    categories: Category[];
    activeCategory?: string | null;
};

export function PostsSection({
    initialPosts,
    categories,
    activeCategory,
}: Props) {
    const [searchQuery, setSearchQuery] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const [posts, setPosts] = useState<PostsData>(initialPosts);
    const [currentCategory, setCurrentCategory] = useState(activeCategory);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setPosts(initialPosts);
        setCurrentCategory(activeCategory);
    }, [initialPosts, activeCategory]);

    const filteredCategories = categories.filter((cat) =>
        cat.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    const activeCategoryData = categories.find(
        (c) => c.slug === currentCategory,
    );

    const handleNavigation = (url: string | null) => {
        if (!url) return;
        setIsLoading(true);

        router.get(
            url,
            {},
            {
                preserveScroll: true,
                preserveState: true,
                onSuccess: (page: any) => {
                    setPosts(page.props.posts);
                    setIsLoading(false);
                    scrollToPosts();
                },
                onError: () => {
                    setIsLoading(false);
                },
            },
        );
    };

    const handleCategoryFilter = (slug: string | null) => {
        setIsLoading(true);
        setCurrentCategory(slug);

        const url = slug ? `/?category=${slug}` : '/';

        router.get(
            url,
            {},
            {
                preserveScroll: true,
                preserveState: true,
                onSuccess: (page: any) => {
                    setPosts(page.props.posts);
                    setIsLoading(false);
                    scrollToPosts();
                },
                onError: () => {
                    setIsLoading(false);
                },
            },
        );
    };

    const scrollToPosts = () => {
        const element = document.getElementById('posts');
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition =
                elementPosition + window.pageYOffset - offset;
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth',
            });
        }
    };

    return (
        <section id="posts" className="scroll-mt-20 py-16">
            <div className="container mx-auto px-4">
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                        {activeCategoryData
                            ? activeCategoryData.name
                            : 'Explora nuestro contenido'}
                    </h2>
                    <p className="mt-3 text-muted-foreground">
                        {activeCategoryData
                            ? `Artículos sobre ${activeCategoryData.name.toLowerCase()}`
                            : 'Descubre artículos sobre arte, música, cine y más'}
                    </p>
                </div>

                <div className="mb-8 space-y-4">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative max-w-md flex-1">
                            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Buscar categoría..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full rounded-xl border bg-card py-2.5 pr-4 pl-10 text-sm transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery('')}
                                    className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                        </div>

                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all ${
                                showFilters
                                    ? 'border-primary bg-primary text-primary-foreground shadow-md'
                                    : 'border-border bg-card hover:bg-muted'
                            }`}
                        >
                            <SlidersHorizontal className="h-4 w-4" />
                            Categorías
                            {(currentCategory || searchQuery) && (
                                <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-[10px]">
                                    {(currentCategory ? 1 : 0) +
                                        (searchQuery ? 1 : 0)}
                                </span>
                            )}
                        </button>
                    </div>

                    {showFilters && (
                        <div className="animate-in overflow-hidden rounded-2xl border bg-card p-4 shadow-lg duration-300 fade-in slide-in-from-top-2">
                            <div className="mb-3 flex items-center justify-between">
                                <h3 className="text-sm font-semibold text-foreground">
                                    Explorar por categoría
                                </h3>
                                {(currentCategory || searchQuery) && (
                                    <button
                                        onClick={() => {
                                            handleCategoryFilter(null);
                                            setSearchQuery('');
                                        }}
                                        className="text-xs text-primary hover:underline"
                                    >
                                        Limpiar filtros
                                    </button>
                                )}
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <button
                                    onClick={() => handleCategoryFilter(null)}
                                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                                        !currentCategory
                                            ? 'bg-primary text-primary-foreground shadow-md'
                                            : 'bg-muted hover:bg-muted/80'
                                    }`}
                                >
                                    <Sparkles className="h-3.5 w-3.5" />
                                    <span>Todos</span>
                                    <span
                                        className={`text-xs ${
                                            !currentCategory ? 'opacity-80' : ''
                                        }`}
                                    >
                                        ({categories.length})
                                    </span>
                                </button>

                                {filteredCategories.map((category) => (
                                    <button
                                        key={category.id}
                                        onClick={() =>
                                            handleCategoryFilter(category.slug)
                                        }
                                        className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                                            currentCategory === category.slug
                                                ? 'shadow-md'
                                                : 'hover:scale-105'
                                        }`}
                                        style={{
                                            backgroundColor:
                                                currentCategory ===
                                                category.slug
                                                    ? category.color
                                                    : `${category.color}20`,
                                            color:
                                                currentCategory ===
                                                category.slug
                                                    ? '#fff'
                                                    : category.color,
                                            borderWidth: '1px',
                                            borderColor:
                                                currentCategory ===
                                                category.slug
                                                    ? category.color
                                                    : `${category.color}40`,
                                        }}
                                    >
                                        <span>{category.name}</span>
                                    </button>
                                ))}
                            </div>

                            {filteredCategories.length === 0 && searchQuery && (
                                <p className="py-4 text-center text-sm text-muted-foreground">
                                    No se encontraron categorías para &quot;
                                    {searchQuery}&quot;
                                </p>
                            )}
                        </div>
                    )}

                    {currentCategory && (
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm text-muted-foreground">
                                Filtrando por:
                            </span>
                            <span
                                className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium text-white shadow-md"
                                style={{
                                    backgroundColor: activeCategoryData?.color,
                                }}
                            >
                                {activeCategoryData?.name}
                                <button
                                    onClick={() => handleCategoryFilter(null)}
                                    className="ml-1 rounded-full p-0.5 hover:bg-white/20"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </span>
                        </div>
                    )}
                </div>

                {isLoading ? (
                    <div className="flex items-center justify-center py-20">
                        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                    </div>
                ) : (
                    <PostGrid posts={posts} onPageChange={handleNavigation} />
                )}
            </div>
        </section>
    );
}
