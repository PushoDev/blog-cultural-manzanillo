import { Head, Link } from '@inertiajs/react';
import { Calendar, Clock, User } from 'lucide-react';

import AppLayout from '@/layouts/app-layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import type { Category, Comment, Post, Tag, User as UserType } from '@/types';

type PostWithRelations = Post & {
    user: UserType;
    category: Category;
    tags: Tag[];
    comments: (Comment & { user: UserType })[];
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
    return (
        <AppLayout>
            <Head title={post.title} />
            <article className="min-h-screen bg-background">
                {post.cover_image && (
                    <div className="relative h-96 w-full">
                        <img
                            src={post.cover_image}
                            alt={post.title}
                            className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    </div>
                )}

                <div className="relative z-10 container mx-auto -mt-24 px-4">
                    <div className="mx-auto max-w-4xl">
                        <div className="mb-6">
                            <Link
                                href={`/categories/${post.category.slug}`}
                                className="inline-block rounded px-3 py-1 text-sm font-medium"
                                style={{
                                    backgroundColor: post.category.color + '20',
                                    color: post.category.color,
                                }}
                            >
                                {post.category.name}
                            </Link>
                        </div>

                        <h1 className="mb-6 text-4xl font-bold text-foreground md:text-5xl">
                            {post.title}
                        </h1>

                        <div className="mb-8 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <User className="h-4 w-4" />
                                <span>{post.user.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                <span>{formatDate(post.published_at)}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4" />
                                <span>
                                    {calculateReadingTime(post.body)} min de
                                    lectura
                                </span>
                            </div>
                        </div>

                        {post.tags.length > 0 && (
                            <div className="mb-8 flex flex-wrap gap-2">
                                {post.tags.map((tag) => (
                                    <Badge key={tag.id} variant="outline">
                                        {tag.name}
                                    </Badge>
                                ))}
                            </div>
                        )}

                        <div
                            className="prose prose-lg mb-12 max-w-none"
                            dangerouslySetInnerHTML={{ __html: post.body }}
                        />

                        <section className="mb-12">
                            <h2 className="mb-6 text-2xl font-bold">
                                Artículos relacionados
                            </h2>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                {relatedPosts.map((related) => (
                                    <Link
                                        key={related.id}
                                        href={`/posts/${related.slug}`}
                                    >
                                        <Card className="h-full transition-shadow hover:shadow-lg">
                                            <div className="aspect-video overflow-hidden rounded-t-lg">
                                                <img
                                                    src={
                                                        related.cover_image ||
                                                        `https://picsum.photos/seed/${related.slug}/400/300`
                                                    }
                                                    alt={related.title}
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                            <CardContent className="p-4">
                                                <h3 className="line-clamp-2 font-semibold">
                                                    {related.title}
                                                </h3>
                                            </CardContent>
                                        </Card>
                                    </Link>
                                ))}
                            </div>
                        </section>

                        <section className="mb-12">
                            <h2 className="mb-6 text-2xl font-bold">
                                Comentarios ({post.comments.length})
                            </h2>

                            {auth?.user ? (
                                <form
                                    method="POST"
                                    action={`/posts/${post.id}/comments`}
                                    className="mb-8"
                                >
                                    <input type="hidden" name="_token" />
                                    <Textarea
                                        name="body"
                                        placeholder="Escribe un comentario..."
                                        className="mb-2"
                                        required
                                    />
                                    <Button type="submit">
                                        Publicar comentario
                                    </Button>
                                </form>
                            ) : (
                                <p className="mb-6 text-muted-foreground">
                                    <Link
                                        href="/login"
                                        className="text-primary hover:underline"
                                    >
                                        Inicia sesión
                                    </Link>{' '}
                                    para escribir un comentario.
                                </p>
                            )}

                            <div className="space-y-6">
                                {post.comments.map((comment) => (
                                    <div
                                        key={comment.id}
                                        className="border-b pb-6"
                                    >
                                        <div className="mb-2 flex items-center gap-2">
                                            <span className="font-medium">
                                                {comment.user.name}
                                            </span>
                                            <span className="text-sm text-muted-foreground">
                                                {formatDate(comment.created_at)}
                                            </span>
                                        </div>
                                        <p className="text-foreground">
                                            {comment.body}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </article>
        </AppLayout>
    );
}
