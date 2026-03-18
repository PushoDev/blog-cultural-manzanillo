import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, Pencil, Plus, Trash2 } from 'lucide-react';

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
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import type { BreadcrumbItem, Category, Post } from '@/types';

type PostWithCategory = Post & {
    category: Category;
};

type PageProps = {
    posts: PostWithCategory[];
    categories: Category[];
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Mis Posts',
        href: '/posts',
    },
];

export default function PostsIndex({ posts, categories }: PageProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Mis Posts" />
            <div className="container mx-auto px-4 py-8">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Mis Posts</h1>
                        <p className="text-muted-foreground">
                            Gestiona todos tus artículos
                        </p>
                    </div>
                    <Link href="/posts/create">
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Nuevo Post
                        </Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Todos los Posts</CardTitle>
                        <CardDescription>
                            {posts.length} artículo(s) en total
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
                                            <TableCell className="max-w-[300px] truncate font-medium">
                                                {post.title}
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    style={{
                                                        backgroundColor:
                                                            post.category
                                                                .color + '20',
                                                        color: post.category
                                                            .color,
                                                    }}
                                                >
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
                                                <div className="flex justify-end gap-1">
                                                    {post.status ===
                                                        'published' && (
                                                        <Link
                                                            href={`/posts/${post.slug}`}
                                                            target="_blank"
                                                        >
                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                                title="Ver"
                                                            >
                                                                <Eye className="h-4 w-4" />
                                                            </Button>
                                                        </Link>
                                                    )}
                                                    <Link
                                                        href={`/posts/${post.id}/edit`}
                                                    >
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            title="Editar"
                                                        >
                                                            <Pencil className="h-4 w-4" />
                                                        </Button>
                                                    </Link>
                                                    <DeletePostButton
                                                        postId={post.id}
                                                        postTitle={post.title}
                                                    />
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        ) : (
                            <div className="py-12 text-center">
                                <p className="mb-4 text-muted-foreground">
                                    No tienes posts todavía.
                                </p>
                                <Link href="/posts/create">
                                    <Button>
                                        <Plus className="mr-2 h-4 w-4" />
                                        Crear tu primer post
                                    </Button>
                                </Link>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}

function DeletePostButton({
    postId,
    postTitle,
}: {
    postId: number;
    postTitle: string;
}) {
    const { processing, delete: destroy } = useForm({});

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    title="Eliminar"
                    className="text-destructive hover:text-destructive"
                >
                    <Trash2 className="h-4 w-4" />
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Eliminar Post</DialogTitle>
                    <DialogDescription>
                        ¿Estás seguro de eliminar &quot;{postTitle}&quot;? Esta
                        acción no se puede deshacer.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button variant="outline" asChild>
                        <Link href="/posts">Cancelar</Link>
                    </Button>
                    <Button
                        type="button"
                        variant="destructive"
                        disabled={processing}
                        onClick={() => destroy(`/posts/${postId}`)}
                    >
                        Eliminar
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
