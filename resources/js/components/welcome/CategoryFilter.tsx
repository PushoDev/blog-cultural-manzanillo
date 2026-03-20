import { useState } from 'react';
import { Link } from '@inertiajs/react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import type { Category } from '@/types';

type Props = {
    categories: Category[];
    activeSlug?: string;
    onCategoryChange?: (slug: string | null) => void;
};

export function CategoryFilter({
    categories,
    activeSlug,
    onCategoryChange,
}: Props) {
    const [searchQuery, setSearchQuery] = useState('');
    const [showFilters, setShowFilters] = useState(false);

    const filteredCategories = categories.filter((cat) =>
        cat.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    return (
        <div className="space-y-4">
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
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                        showFilters
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-card hover:bg-muted'
                    }`}
                >
                    <SlidersHorizontal className="h-4 w-4" />
                    Filtros
                    {activeSlug && (
                        <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                            1
                        </span>
                    )}
                </button>
            </div>

            {showFilters && (
                <div className="overflow-hidden rounded-2xl border bg-card p-4">
                    <div className="mb-3 flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-foreground">
                            Categorías
                        </h3>
                        {activeSlug && (
                            <Link
                                href="/"
                                className="text-xs text-primary hover:underline"
                            >
                                Limpiar filtros
                            </Link>
                        )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Link
                            href="/"
                            onClick={() => onCategoryChange?.(null)}
                            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                                !activeSlug
                                    ? 'bg-primary text-primary-foreground shadow-md'
                                    : 'bg-muted hover:bg-muted/80'
                            }`}
                        >
                            <span>Todos</span>
                            <span
                                className={`text-xs ${!activeSlug ? 'opacity-80' : ''}`}
                            >
                                ({categories.length})
                            </span>
                        </Link>

                        {filteredCategories.map((category) => (
                            <Link
                                key={category.id}
                                href={`/categories/${category.slug}`}
                                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                                    activeSlug === category.slug
                                        ? 'shadow-md'
                                        : 'hover:scale-105'
                                }`}
                                style={{
                                    backgroundColor:
                                        activeSlug === category.slug
                                            ? category.color
                                            : `${category.color}20`,
                                    color:
                                        activeSlug === category.slug
                                            ? '#fff'
                                            : category.color,
                                    borderWidth: '1px',
                                    borderColor:
                                        activeSlug === category.slug
                                            ? category.color
                                            : `${category.color}40`,
                                }}
                            >
                                <span>{category.name}</span>
                            </Link>
                        ))}
                    </div>

                    {filteredCategories.length === 0 && searchQuery && (
                        <p className="py-4 text-center text-sm text-muted-foreground">
                            No se encontraron categorías para "{searchQuery}"
                        </p>
                    )}
                </div>
            )}

            {!showFilters && activeSlug && (
                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm text-muted-foreground">
                        Filtro activo:
                    </span>
                    {categories
                        .filter((c) => c.slug === activeSlug)
                        .map((category) => (
                            <span
                                key={category.id}
                                className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium"
                                style={{
                                    backgroundColor: category.color,
                                    color: '#fff',
                                }}
                            >
                                {category.name}
                                <Link
                                    href="/"
                                    className="ml-1 hover:opacity-80"
                                >
                                    <X className="h-3 w-3" />
                                </Link>
                            </span>
                        ))}
                </div>
            )}
        </div>
    );
}
