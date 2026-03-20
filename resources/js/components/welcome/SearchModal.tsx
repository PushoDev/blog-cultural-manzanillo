import { useState, useEffect, useRef } from 'react';
import { Link } from '@inertiajs/react';
import { Search, X, Loader2, Clock } from 'lucide-react';

type SearchResult = {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    cover_image: string | null;
    category: {
        name: string;
        color: string;
    };
    user: {
        name: string;
    };
    published_at: string;
};

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchResult[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [total, setTotal] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    useEffect(() => {
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }

        if (query.length < 2) {
            setResults([]);
            setTotal(0);
            return;
        }

        setIsLoading(true);

        debounceRef.current = setTimeout(async () => {
            try {
                const response = await fetch(
                    `/api/search?q=${encodeURIComponent(query)}`,
                );
                const data = await response.json();
                setResults(data.results);
                setTotal(data.total);
            } catch (error) {
                console.error('Search error:', error);
            } finally {
                setIsLoading(false);
            }
        }, 300);

        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }
        };
    }, [query]);

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = '';
        };
    }, [isOpen, onClose]);

    const formatDate = (dateString: string | null) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'short',
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100]">
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            <div className="relative flex min-h-screen items-start justify-center px-4 pt-[10vh]">
                <div className="w-full max-w-2xl rounded-2xl bg-background shadow-2xl">
                    <div className="flex items-center gap-3 border-b p-4">
                        <Search className="h-5 w-5 text-muted-foreground" />
                        <input
                            ref={inputRef}
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Buscar artículos, categorías, autores..."
                            className="flex-1 bg-transparent text-lg outline-none placeholder:text-muted-foreground"
                        />
                        {query && (
                            <button
                                onClick={() => setQuery('')}
                                className="text-muted-foreground hover:text-foreground"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        )}
                        <button
                            onClick={onClose}
                            className="rounded-lg bg-muted px-3 py-1 text-sm font-medium hover:bg-muted/80"
                        >
                            Esc
                        </button>
                    </div>

                    <div className="max-h-[60vh] overflow-y-auto p-4">
                        {isLoading && (
                            <div className="flex items-center justify-center py-8">
                                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            </div>
                        )}

                        {!isLoading &&
                            query.length >= 2 &&
                            results.length === 0 && (
                                <div className="py-8 text-center">
                                    <p className="text-muted-foreground">
                                        No se encontraron resultados para "
                                        {query}"
                                    </p>
                                </div>
                            )}

                        {!isLoading && results.length > 0 && (
                            <>
                                <div className="mb-4 flex items-center justify-between text-sm text-muted-foreground">
                                    <span>
                                        {total} resultado
                                        {total !== 1 ? 's' : ''} encontrado
                                        {total !== 1 ? 's' : ''}
                                    </span>
                                    {total > 10 && (
                                        <Link
                                            href={`/search?q=${encodeURIComponent(query)}`}
                                            onClick={onClose}
                                            className="text-primary hover:underline"
                                        >
                                            Ver todos
                                        </Link>
                                    )}
                                </div>

                                <div className="space-y-3">
                                    {results.map((result) => (
                                        <Link
                                            key={result.id}
                                            href={`/posts/${result.slug}`}
                                            onClick={onClose}
                                            className="flex gap-4 rounded-xl border p-3 transition-colors hover:bg-muted/50"
                                        >
                                            <div className="h-20 w-28 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                                                {result.cover_image ? (
                                                    <img
                                                        src={result.cover_image}
                                                        alt={result.title}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center">
                                                        <Search className="h-8 w-8 text-muted-foreground/30" />
                                                    </div>
                                                )}
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <div className="mb-1 flex items-center gap-2">
                                                    <span
                                                        className="rounded-full px-2 py-0.5 text-xs font-medium text-white"
                                                        style={{
                                                            backgroundColor:
                                                                result.category
                                                                    .color,
                                                        }}
                                                    >
                                                        {result.category.name}
                                                    </span>
                                                </div>
                                                <h4 className="mb-1 line-clamp-2 font-medium text-foreground">
                                                    {result.title}
                                                </h4>
                                                <p className="line-clamp-2 text-sm text-muted-foreground">
                                                    {result.excerpt}
                                                </p>
                                                <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                                                    <span>
                                                        {result.user.name}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="h-3 w-3" />
                                                        {formatDate(
                                                            result.published_at,
                                                        )}
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </>
                        )}

                        {query.length < 2 && query.length > 0 && (
                            <div className="py-8 text-center text-muted-foreground">
                                Escribe al menos 2 caracteres para buscar
                            </div>
                        )}

                        {query.length === 0 && (
                            <div className="py-8 text-center">
                                <p className="mb-4 text-muted-foreground">
                                    Busca artículos, categorías, autores...
                                </p>
                                <div className="flex flex-wrap justify-center gap-2">
                                    {[
                                        'arte',
                                        'música',
                                        'cine',
                                        'literatura',
                                    ].map((term) => (
                                        <button
                                            key={term}
                                            onClick={() => setQuery(term)}
                                            className="rounded-full border px-3 py-1 text-sm hover:bg-muted"
                                        >
                                            {term}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="border-t p-4 text-center text-xs text-muted-foreground">
                        Presiona{' '}
                        <kbd className="rounded bg-muted px-1.5 py-0.5">
                            Enter
                        </kbd>{' '}
                        para ver todos los resultados
                    </div>
                </div>
            </div>
        </div>
    );
}
