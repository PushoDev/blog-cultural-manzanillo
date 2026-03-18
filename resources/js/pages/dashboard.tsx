import { Head, Link } from '@inertiajs/react';
import {
    FileText,
    Layers,
    Tag,
    Plus,
    Eye,
    Pencil,
    Settings,
    PenTool,
} from 'lucide-react';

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
                        Panel de administración de tu blog
                    </p>
                </div>

                <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <Link href="/posts" className="block">
                        <Card className="h-full cursor-pointer transition-shadow hover:shadow-lg">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">
                                    Total Posts
                                </CardTitle>
                                <FileText className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold">
                                    {stats.total}
                                </div>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Ver todos →
                                </p>
                            </CardContent>
                        </Card>
                    </Link>

                    <Link href="/posts" className="block">
                        <Card className="h-full cursor-pointer border-green-200 transition-shadow hover:shadow-lg dark:border-green-900">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">
                                    Publicados
                                </CardTitle>
                                <Eye className="h-4 w-4 text-green-600" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-green-600">
                                    {stats.published}
                                </div>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Artículos activos →
                                </p>
                            </CardContent>
                        </Card>
                    </Link>

                    <Link href="/posts" className="block">
                        <Card className="h-full cursor-pointer border-yellow-200 transition-shadow hover:shadow-lg dark:border-yellow-900">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">
                                    Borradores
                                </CardTitle>
                                <Pencil className="h-4 w-4 text-yellow-600" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-yellow-600">
                                    {stats.drafts}
                                </div>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    En progreso →
                                </p>
                            </CardContent>
                        </Card>
                    </Link>

                    <Link href="/settings/profile" className="block">
                        <Card className="h-full cursor-pointer transition-shadow hover:shadow-lg">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">
                                    Cuenta
                                </CardTitle>
                                <Settings className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="truncate text-lg font-semibold">
                                    {user.name}
                                </div>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Configuración →
                                </p>
                            </CardContent>
                        </Card>
                    </Link>
                </div>

                <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle>Accesos Rápidos</CardTitle>
                                    <CardDescription>
                                        Gestiona tu contenido
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                                <Link href="/posts/create" className="block">
                                    <div className="flex cursor-pointer flex-col items-center justify-center rounded-lg border p-4 transition-colors hover:bg-accent hover:text-accent-foreground">
                                        <Plus className="mb-2 h-8 w-8 text-primary" />
                                        <span className="text-sm font-medium">
                                            Nuevo Post
                                        </span>
                                    </div>
                                </Link>
                                <Link href="/posts" className="block">
                                    <div className="flex cursor-pointer flex-col items-center justify-center rounded-lg border p-4 transition-colors hover:bg-accent hover:text-accent-foreground">
                                        <FileText className="mb-2 h-8 w-8 text-primary" />
                                        <span className="text-sm font-medium">
                                            Ver Posts
                                        </span>
                                    </div>
                                </Link>
                                <Link href="/categories" className="block">
                                    <div className="flex cursor-pointer flex-col items-center justify-center rounded-lg border p-4 transition-colors hover:bg-accent hover:text-accent-foreground">
                                        <Layers className="mb-2 h-8 w-8 text-primary" />
                                        <span className="text-sm font-medium">
                                            Categorías
                                        </span>
                                    </div>
                                </Link>
                                <Link href="/tags" className="block">
                                    <div className="flex cursor-pointer flex-col items-center justify-center rounded-lg border p-4 transition-colors hover:bg-accent hover:text-accent-foreground">
                                        <Tag className="mb-2 h-8 w-8 text-primary" />
                                        <span className="text-sm font-medium">
                                            Tags
                                        </span>
                                    </div>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Actividad Reciente</CardTitle>
                            <CardDescription>Últimos posts</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {posts.length > 0 ? (
                                <div className="space-y-3">
                                    {posts.slice(0, 5).map((post) => (
                                        <div
                                            key={post.id}
                                            className="flex items-center justify-between"
                                        >
                                            <div className="flex min-w-0 items-center gap-2">
                                                <PenTool className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                                                <span className="truncate text-sm">
                                                    {post.title}
                                                </span>
                                            </div>
                                            <Badge
                                                variant={
                                                    post.status === 'published'
                                                        ? 'default'
                                                        : 'outline'
                                                }
                                            >
                                                {post.status === 'published'
                                                    ? 'Pub.'
                                                    : 'Bor.'}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="py-4 text-center text-sm text-muted-foreground">
                                    No hay posts todavía
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>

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
                                {recentComments.slice(0, 5).map((comment) => (
                                    <div
                                        key={comment.id}
                                        className="border-b pb-4 last:border-0 last:pb-0"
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
                                            en &quot;{comment.post.title}&quot;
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
