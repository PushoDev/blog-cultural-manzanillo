import { Head, Link } from '@inertiajs/react';
import { Calendar, User } from 'lucide-react';

import AppLayout from '@/layouts/app-layout';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
} from '@/components/ui/card';
import type { BreadcrumbItem, Category, Post, User as UserType } from '@/types';

type PostWithRelations = Post & {
    user: UserType;
    category: Category;
};

type PageProps = {
    category: Category;
    posts: {
        data: PostWithRelations[];
        current_page: number;
        last_page: number;
        next_page_url: string | null;
        prev_page_url: string | null;
    };
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Inicio',
        href: '/',
    },
];

export default function CategoryShow({ category, posts }: PageProps) {
    const total = posts.data.length;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`${category.name} - CulturaViva`} />
            <div className="container mx-auto px-4 py-8">
                <div
                    className="mb-8 rounded-lg p-8 text-center"
                    style={{ backgroundColor: category.color + '20' }}
                >
                    <h1
                        className="mb-2 text-4xl font-bold"
                        style={{ color: category.color }}
                    >
                        {category.name}
                    </h1>
                    <p className="text-muted-foreground">{total} artículos</p>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {posts.data.map((post) => (
                        <Link
                            key={post.id}
                            href={`/posts/${post.slug}`}
                            className="block"
                        >
                            <Card className="h-full overflow-hidden transition-shadow hover:shadow-lg">
                                <div className="aspect-video overflow-hidden">
                                    <img
                                        src={
                                            post.cover_image ||
                                            `https://picsum.photos/seed/${post.slug}/800/600`
                                        }
                                        alt={post.title}
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                                <CardHeader className="pb-2">
                                    <h2 className="line-clamp-2 text-xl font-semibold">
                                        {post.title}
                                    </h2>
                                </CardHeader>
                                <CardContent>
                                    <p className="line-clamp-3 text-muted-foreground">
                                        {post.excerpt}
                                    </p>
                                </CardContent>
                                <CardFooter className="text-sm text-muted-foreground">
                                    <div className="flex items-center gap-4">
                                        <span className="flex items-center gap-1">
                                            <User className="h-4 w-4" />
                                            {post.user.name}
                                        </span>
                                        {post.published_at && (
                                            <span className="flex items-center gap-1">
                                                <Calendar className="h-4 w-4" />
                                                {new Date(
                                                    post.published_at,
                                                ).toLocaleDateString('es-ES')}
                                            </span>
                                        )}
                                    </div>
                                </CardFooter>
                            </Card>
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
                            Página {posts.current_page} de {posts.last_page}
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
        </AppLayout>
    );
}
