import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import type { BreadcrumbItem, Category, Post, Tag } from '@/types';

type PageProps = {
    post: Post & {
        category: Category;
        tags: Tag[];
    };
    categories: Category[];
    tags: Tag[];
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Editar Post',
        href: '/posts/edit',
    },
];

export default function PostEdit({ post, categories, tags }: PageProps) {
    const [selectedTags, setSelectedTags] = useState<number[]>(
        post.tags.map((t) => t.id),
    );
    const { data, setData, put, processing, errors } = useForm({
        title: post.title,
        slug: post.slug,
        category_id: post.category_id.toString(),
        excerpt: post.excerpt,
        body: post.body,
        status: post.status as 'draft' | 'published',
        cover_image: post.cover_image || '',
        tags: post.tags.map((t) => t.id),
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setData('tags', selectedTags);
        put(`/posts/${post.id}`);
    }

    function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const title = e.target.value;
        setData('title', title);
        setData(
            'slug',
            title
                .toLowerCase()
                .replace(/\s+/g, '-')
                .replace(/[^a-z0-9-]/g, ''),
        );
    }

    function handleTagToggle(tagId: number) {
        setSelectedTags((prev) =>
            prev.includes(tagId)
                ? prev.filter((id) => id !== tagId)
                : [...prev, tagId],
        );
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Editar Post" />
            <div className="container mx-auto px-4 py-8">
                <div className="mx-auto max-w-4xl">
                    <Card>
                        <CardHeader>
                            <CardTitle>Editar Post</CardTitle>
                            <CardDescription>
                                Modifica el artículo
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <Label htmlFor="title">Título</Label>
                                    <Input
                                        id="title"
                                        value={data.title}
                                        onChange={handleTitleChange}
                                        className="mt-1"
                                    />
                                    {errors.title && (
                                        <p className="mt-1 text-sm text-destructive">
                                            {errors.title}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <Label htmlFor="slug">Slug</Label>
                                    <Input
                                        id="slug"
                                        value={data.slug}
                                        onChange={(e) =>
                                            setData('slug', e.target.value)
                                        }
                                        className="mt-1"
                                    />
                                    {errors.slug && (
                                        <p className="mt-1 text-sm text-destructive">
                                            {errors.slug}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <Label htmlFor="category_id">
                                        Categoría
                                    </Label>
                                    <Select
                                        value={data.category_id}
                                        onValueChange={(value) =>
                                            setData('category_id', value)
                                        }
                                    >
                                        <SelectTrigger className="mt-1">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {categories.map((category) => (
                                                <SelectItem
                                                    key={category.id}
                                                    value={category.id.toString()}
                                                >
                                                    {category.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.category_id && (
                                        <p className="mt-1 text-sm text-destructive">
                                            {errors.category_id}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <Label htmlFor="excerpt">Excerpt</Label>
                                    <Textarea
                                        id="excerpt"
                                        value={data.excerpt}
                                        onChange={(e) =>
                                            setData('excerpt', e.target.value)
                                        }
                                        className="mt-1"
                                        rows={3}
                                    />
                                    {errors.excerpt && (
                                        <p className="mt-1 text-sm text-destructive">
                                            {errors.excerpt}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <Label htmlFor="body">Contenido</Label>
                                    <Textarea
                                        id="body"
                                        value={data.body}
                                        onChange={(e) =>
                                            setData('body', e.target.value)
                                        }
                                        className="mt-1"
                                        rows={10}
                                    />
                                    {errors.body && (
                                        <p className="mt-1 text-sm text-destructive">
                                            {errors.body}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <Label htmlFor="cover_image">
                                        URL de imagen de portada
                                    </Label>
                                    <Input
                                        id="cover_image"
                                        value={data.cover_image}
                                        onChange={(e) =>
                                            setData(
                                                'cover_image',
                                                e.target.value,
                                            )
                                        }
                                        className="mt-1"
                                    />
                                </div>

                                <div>
                                    <Label>Tags</Label>
                                    <div className="mt-1 flex flex-wrap gap-2">
                                        {tags.map((tag) => (
                                            <Button
                                                key={tag.id}
                                                type="button"
                                                variant={
                                                    selectedTags.includes(
                                                        tag.id,
                                                    )
                                                        ? 'default'
                                                        : 'outline'
                                                }
                                                size="sm"
                                                onClick={() =>
                                                    handleTagToggle(tag.id)
                                                }
                                            >
                                                {tag.name}
                                            </Button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <Label htmlFor="status">Estado</Label>
                                    <Select
                                        value={data.status}
                                        onValueChange={(value) =>
                                            setData(
                                                'status',
                                                value as 'draft' | 'published',
                                            )
                                        }
                                    >
                                        <SelectTrigger className="mt-1">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="draft">
                                                Borrador
                                            </SelectItem>
                                            <SelectItem value="published">
                                                Publicado
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="flex justify-end gap-2 pt-4">
                                    <Link href="/dashboard">
                                        <Button variant="outline" type="button">
                                            Cancelar
                                        </Button>
                                    </Link>
                                    <Button type="submit" disabled={processing}>
                                        Guardar
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
