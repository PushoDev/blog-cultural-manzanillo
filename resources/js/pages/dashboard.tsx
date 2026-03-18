import { Head, Link } from '@inertiajs/react';
import { Eye, Pencil, Plus } from 'lucide-react';

import AppLayout from '@/layouts/app-layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import type { BreadcrumbItem, Category, Comment, Post, User } from '@/types';

type UserWithPosts = User & {
    posts: Post[];
};

type PostWithCategory = Post & {
    category: Category;
};

type CommentWithUser = Comment & {
    user: User;
    post: Post;
};

type PageProps = {
    user: UserWithPosts;
    posts: PostWithCategory[];
    stats: {
        total: number;
        published: number;
        drafts: number;
    };
    recentComments: CommentWithUser[];
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function Dashboard({
    user,
    posts,
    stats,
    recentComments,
}: PageProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="container mx-auto px-4 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-foreground">
                        Bienvenido, {user.name}
                    </h1>
                    <p className="text-muted-foreground">
                        Gestiona tu contenido desde aquí
                    </p>
                </div>

                <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Total Posts
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold">
                                {stats.total}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Publicados
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-green-600">
                                {stats.published}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Borradores
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-yellow-600">
                                {stats.drafts}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="mb-6 flex flex-wrap gap-2">
                    <Link href="/posts/create">
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Nuevo Post
                        </Button>
                    </Link>
                    <Link href="/categories">
                        <Button variant="outline">
                            <Plus className="mr-2 h-4 w-4" />
                            Nueva Categoría
                        </Button>
                    </Link>
                    <Link href="/tags">
                        <Button variant="outline">
                            <Plus className="mr-2 h-4 w-4" />
                            Nuevo Tag
                        </Button>
                    </Link>
                </div>

                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle>Mis Posts</CardTitle>
                        <CardDescription>
                            Gestión de todos tus artículos
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {posts.length > 0 ? (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Título</TableHead>
                                        <TableHead>Categoría</TableHead>
                                        <TableHead>Estado</TableHead>
                                        <TableHead>Fecha</TableHead>
                                        <TableHead className="text-right">
                                            Acciones
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {posts.map((post) => (
                                        <TableRow key={post.id}>
                                            <TableCell className="font-medium">
                                                {post.title}
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="secondary">
                                                    {post.category.name}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={
                                                        post.status ===
                                                        'published'
                                                            ? 'default'
                                                            : 'outline'
                                                    }
                                                >
                                                    {post.status === 'published'
                                                        ? 'Publicado'
                                                        : 'Borrador'}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                {post.published_at
                                                    ? new Date(
                                                          post.published_at,
                                                      ).toLocaleDateString(
                                                          'es-ES',
                                                      )
                                                    : '-'}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex justify-end gap-2">
                                                    <Link
                                                        href={`/posts/${post.slug}`}
                                                    >
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                        >
                                                            <Eye className="h-4 w-4" />
                                                        </Button>
                                                    </Link>
                                                    <Link
                                                        href={`/posts/${post.id}/edit`}
                                                    >
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                        >
                                                            <Pencil className="h-4 w-4" />
                                                        </Button>
                                                    </Link>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        ) : (
                            <p className="py-4 text-center text-muted-foreground">
                                No tienes posts todavía.
                            </p>
                        )}
                    </CardContent>
                </Card>

                {recentComments.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Comentarios Recientes</CardTitle>
                            <CardDescription>
                                Comentarios en tus posts
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {recentComments.map((comment) => (
                                    <div
                                        key={comment.id}
                                        className="border-b pb-4 last:border-0"
                                    >
                                        <div className="mb-2 flex items-start justify-between">
                                            <span className="font-medium">
                                                {comment.user.name}
                                            </span>
                                            <span className="text-sm text-muted-foreground">
                                                {new Date(
                                                    comment.created_at,
                                                ).toLocaleDateString('es-ES')}
                                            </span>
                                        </div>
                                        <p className="mb-1 text-sm text-muted-foreground">
                                            en "{comment.post.title}"
                                        </p>
                                        <p className="text-sm">
                                            {comment.body}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
}
