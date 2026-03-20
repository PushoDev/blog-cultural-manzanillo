import { Head, Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import {
    Calendar,
    Clock,
    User,
    Share2,
    Twitter,
    Facebook,
    Linkedin,
    Link as LinkIcon,
    Heart,
    MessageCircle,
    ChevronLeft,
    Check,
    Loader2,
} from 'lucide-react';
import { Navbar } from '@/components/welcome/Navbar';
import { BackToTop } from '@/components/welcome/BackToTop';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import type { Category, Comment, Post, Tag, User as UserType } from '@/types';

type PostWithRelations = Post & {
    user: UserType;
    category: Category;
    tags: Tag[];
    comments: (Comment & { user: UserType })[];
    likes_count?: number;
};

type RelatedPost = Post & {
    user: UserType;
    category: Category;
};

type PageProps = {
    post: PostWithRelations;
    relatedPosts: RelatedPost[];
    auth?: {
        user: UserType;
    };
};

function formatDate(dateString: string | null): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

function calculateReadingTime(body: string): number {
    const wordsPerMinute = 200;
    const words = body.replace(/<[^>]*>/g, '').split(/\s+/).length;
    return Math.ceil(words / wordsPerMinute);
}

export default function PostShow({ post, relatedPosts, auth }: PageProps) {
    const [isLiked, setIsLiked] = useState(false);
    const [likesCount, setLikesCount] = useState(post.likes_count || 0);
    const [isLiking, setIsLiking] = useState(false);
    const [showShareMenu, setShowShareMenu] = useState(false);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (auth?.user) {
            fetch(`/posts/${post.id}/like`)
                .then((res) => res.json())
                .then((data) => setIsLiked(data.liked))
                .catch(() => {});
        }
    }, [auth, post.id]);

    const handleLike = async () => {
        if (!auth?.user) {
            window.location.href = '/login';
            return;
        }

        setIsLiking(true);

        try {
            const response = await fetch(`/posts/${post.id}/like`, {
                method: 'POST',
                headers: {
                    'X-CSRF-TOKEN':
                        document
                            .querySelector('meta[name="csrf-token"]')
                            ?.getAttribute('content') || '',
                    'Content-Type': 'application/json',
                },
            });

            const data = await response.json();

            if (data.success) {
                setIsLiked(data.liked);
                setLikesCount(data.count);
            }
        } catch (error) {
            console.error('Error liking post:', error);
        } finally {
            setIsLiking(false);
        }
    };

    const handleCopyLink = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleShare = (platform: string) => {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent(post.title);

        const urls: Record<string, string> = {
            twitter: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
            linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${text}`,
        };

        if (urls[platform]) {
            window.open(urls[platform], '_blank', 'width=600,height=400');
        }
        setShowShareMenu(false);
    };

    return (
        <>
            <Head title={`${post.title} - CulturaViva`} />
            <div className="min-h-screen bg-background">
                <Navbar />

                <article>
                    {post.cover_image && (
                        <div className="relative h-[70vh] min-h-[400px] w-full">
                            <img
                                src={post.cover_image}
                                alt={post.title}
                                className="h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

                            <div className="absolute right-0 bottom-0 left-0 pb-8">
                                <div className="container mx-auto px-4">
                                    <Link
                                        href="/"
                                        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        <ChevronLeft className="h-4 w-4" />
                                        Volver al inicio
                                    </Link>

                                    <Link
                                        href={`/categories/${post.category.slug}`}
                                        className="mb-4 inline-block rounded-full px-4 py-1.5 text-sm font-semibold text-white shadow-lg"
                                        style={{
                                            backgroundColor:
                                                post.category.color,
                                        }}
                                    >
                                        {post.category.name}
                                    </Link>

                                    <h1 className="mb-4 max-w-4xl text-3xl font-bold text-foreground md:text-5xl lg:text-6xl">
                                        {post.title}
                                    </h1>

                                    <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-sm font-bold text-primary-foreground">
                                                {post.user.name
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="font-medium text-foreground">
                                                    {post.user.name}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Calendar className="h-4 w-4" />
                                            <span>
                                                {formatDate(post.published_at)}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock className="h-4 w-4" />
                                            <span>
                                                {calculateReadingTime(
                                                    post.body,
                                                )}{' '}
                                                min de lectura
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="container mx-auto px-4 py-12">
                        <div className="mx-auto grid max-w-4xl gap-12 lg:grid-cols-[1fr_280px]">
                            <div className="order-2 lg:order-1">
                                <div className="mb-8 flex flex-wrap items-center gap-3">
                                    <button
                                        onClick={handleLike}
                                        disabled={isLiking}
                                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                                            isLiked
                                                ? 'bg-rose-500/10 text-rose-500'
                                                : 'bg-muted text-muted-foreground hover:bg-muted/80'
                                        }`}
                                    >
                                        {isLiking ? (
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                        ) : (
                                            <Heart
                                                className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`}
                                            />
                                        )}
                                        {isLiked ? 'Te gustó' : 'Me gusta'}
                                        {likesCount > 0 && (
                                            <span className="ml-1">
                                                ({likesCount})
                                            </span>
                                        )}
                                    </button>

                                    <div className="relative">
                                        <button
                                            onClick={() =>
                                                setShowShareMenu(!showShareMenu)
                                            }
                                            className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/80"
                                        >
                                            <Share2 className="h-4 w-4" />
                                            Compartir
                                        </button>

                                        {showShareMenu && (
                                            <div className="absolute top-full left-0 z-10 mt-2 w-48 rounded-xl border bg-background py-2 shadow-xl">
                                                <button
                                                    onClick={() =>
                                                        handleShare('twitter')
                                                    }
                                                    className="flex w-full items-center gap-3 px-4 py-2 text-sm hover:bg-muted"
                                                >
                                                    <Twitter className="h-4 w-4" />
                                                    Twitter
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        handleShare('facebook')
                                                    }
                                                    className="flex w-full items-center gap-3 px-4 py-2 text-sm hover:bg-muted"
                                                >
                                                    <Facebook className="h-4 w-4" />
                                                    Facebook
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        handleShare('linkedin')
                                                    }
                                                    className="flex w-full items-center gap-3 px-4 py-2 text-sm hover:bg-muted"
                                                >
                                                    <Linkedin className="h-4 w-4" />
                                                    LinkedIn
                                                </button>
                                                <button
                                                    onClick={handleCopyLink}
                                                    className="flex w-full items-center gap-3 px-4 py-2 text-sm hover:bg-muted"
                                                >
                                                    {copied ? (
                                                        <>
                                                            <Check className="h-4 w-4 text-emerald-500" />
                                                            <span className="text-emerald-500">
                                                                Copiado
                                                            </span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <LinkIcon className="h-4 w-4" />
                                                            Copiar enlace
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {post.tags.length > 0 && (
                                    <div className="mb-8 flex flex-wrap gap-2">
                                        {post.tags.map((tag) => (
                                            <Badge
                                                key={tag.id}
                                                variant="secondary"
                                                className="px-3 py-1"
                                            >
                                                #{tag.name}
                                            </Badge>
                                        ))}
                                    </div>
                                )}

                                <div
                                    className="prose prose-lg prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-primary prose-strong:text-foreground max-w-none"
                                    dangerouslySetInnerHTML={{
                                        __html: post.body,
                                    }}
                                />

                                <div className="mt-12 border-t pt-8">
                                    <div className="flex items-center gap-4 rounded-2xl border bg-card p-6">
                                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-xl font-bold text-primary-foreground">
                                            {post.user.name
                                                .charAt(0)
                                                .toUpperCase()}
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-semibold text-foreground">
                                                {post.user.name}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                Autor en CulturaViva
                                            </p>
                                        </div>
                                        <Link
                                            href={`/#posts`}
                                            className="rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
                                        >
                                            Ver más posts
                                        </Link>
                                    </div>
                                </div>

                                {relatedPosts.length > 0 && (
                                    <section className="mt-12">
                                        <h2 className="mb-6 text-2xl font-bold text-foreground">
                                            Artículos relacionados
                                        </h2>
                                        <div className="grid gap-6 md:grid-cols-3">
                                            {relatedPosts.map((related) => (
                                                <Link
                                                    key={related.id}
                                                    href={`/posts/${related.slug}`}
                                                    className="group"
                                                >
                                                    <Card className="h-full overflow-hidden transition-shadow hover:shadow-lg">
                                                        <div className="aspect-video overflow-hidden">
                                                            <img
                                                                src={
                                                                    related.cover_image ||
                                                                    `https://picsum.photos/seed/${related.slug}/400/300`
                                                                }
                                                                alt={
                                                                    related.title
                                                                }
                                                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                            />
                                                        </div>
                                                        <CardContent className="p-4">
                                                            <p className="line-clamp-2 text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                                                                {related.title}
                                                            </p>
                                                        </CardContent>
                                                    </Card>
                                                </Link>
                                            ))}
                                        </div>
                                    </section>
                                )}

                                <section className="mt-12">
                                    <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold text-foreground">
                                        <MessageCircle className="h-6 w-6" />
                                        Comentarios ({post.comments.length})
                                    </h2>

                                    {auth?.user ? (
                                        <form
                                            method="POST"
                                            action={`/posts/${post.id}/comments`}
                                            className="mb-8 rounded-2xl border bg-card p-6"
                                        >
                                            <div className="mb-4 flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-sm font-bold text-primary-foreground">
                                                    {auth.user.name
                                                        .charAt(0)
                                                        .toUpperCase()}
                                                </div>
                                                <p className="font-medium">
                                                    {auth.user.name}
                                                </p>
                                            </div>
                                            <Textarea
                                                name="body"
                                                placeholder="Escribe un comentario..."
                                                className="mb-4"
                                                rows={4}
                                                required
                                            />
                                            <Button
                                                type="submit"
                                                className="w-full md:w-auto"
                                            >
                                                Publicar comentario
                                            </Button>
                                        </form>
                                    ) : (
                                        <div className="mb-8 rounded-2xl border bg-card p-6 text-center">
                                            <p className="mb-4 text-muted-foreground">
                                                ¿Quieres dejar un comentario?
                                            </p>
                                            <div className="flex flex-wrap justify-center gap-3">
                                                <Link
                                                    href="/login"
                                                    className="rounded-full bg-primary px-6 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                                                >
                                                    Iniciar sesión
                                                </Link>
                                                <Link
                                                    href="/register"
                                                    className="rounded-full border px-6 py-2 text-sm font-medium transition-colors hover:bg-muted"
                                                >
                                                    Registrarse
                                                </Link>
                                            </div>
                                        </div>
                                    )}

                                    <div className="space-y-4">
                                        {post.comments.length === 0 ? (
                                            <div className="rounded-2xl border bg-card p-8 text-center">
                                                <MessageCircle className="mx-auto mb-3 h-12 w-12 text-muted-foreground/50" />
                                                <p className="text-muted-foreground">
                                                    Sé el primero en dejar un
                                                    comentario
                                                </p>
                                            </div>
                                        ) : (
                                            post.comments.map((comment) => (
                                                <div
                                                    key={comment.id}
                                                    className="rounded-2xl border bg-card p-6"
                                                >
                                                    <div className="mb-3 flex items-center gap-3">
                                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-600 text-sm font-bold text-white">
                                                            {comment.user.name
                                                                .charAt(0)
                                                                .toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-foreground">
                                                                {
                                                                    comment.user
                                                                        .name
                                                                }
                                                            </p>
                                                            <p className="text-xs text-muted-foreground">
                                                                {formatDate(
                                                                    comment.created_at,
                                                                )}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <p className="text-muted-foreground">
                                                        {comment.body}
                                                    </p>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </section>
                            </div>

                            <aside className="order-1 lg:order-2">
                                <div className="sticky top-24 space-y-6">
                                    <Card className="p-4">
                                        <h3 className="mb-4 text-sm font-semibold text-muted-foreground">
                                            En este artículo
                                        </h3>
                                        <div className="space-y-2 text-sm">
                                            <div className="flex items-center justify-between">
                                                <span className="text-muted-foreground">
                                                    Likes
                                                </span>
                                                <span className="font-medium">
                                                    {likesCount}
                                                </span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-muted-foreground">
                                                    Lectura
                                                </span>
                                                <span className="font-medium">
                                                    {calculateReadingTime(
                                                        post.body,
                                                    )}{' '}
                                                    min
                                                </span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-muted-foreground">
                                                    Etiquetas
                                                </span>
                                                <span className="font-medium">
                                                    {post.tags.length}
                                                </span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-muted-foreground">
                                                    Comentarios
                                                </span>
                                                <span className="font-medium">
                                                    {post.comments.length}
                                                </span>
                                            </div>
                                        </div>
                                    </Card>

                                    <Card className="p-4">
                                        <h3 className="mb-4 text-sm font-semibold text-muted-foreground">
                                            Categoría
                                        </h3>
                                        <Link
                                            href={`/categories/${post.category.slug}`}
                                            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white"
                                            style={{
                                                backgroundColor:
                                                    post.category.color,
                                            }}
                                        >
                                            {post.category.name}
                                        </Link>
                                    </Card>
                                </div>
                            </aside>
                        </div>
                    </div>
                </article>

                <BackToTop />
            </div>
        </>
    );
}
