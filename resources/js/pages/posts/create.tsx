import { Head, Link, router } from '@inertiajs/react';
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
import type { BreadcrumbItem, Category, Tag } from '@/types';

type PageProps = {
    categories: Category[];
    tags: Tag[];
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Nuevo Post',
        href: '/posts/create',
    },
];

export default function PostCreate({ categories, tags }: PageProps) {
    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        category_id: '',
        excerpt: '',
        body: '',
        status: 'draft' as 'draft' | 'published',
        cover_image: '',
    });
    const [selectedTags, setSelectedTags] = useState<number[]>([]);
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setProcessing(true);

        router.post(
            '/posts',
            {
                ...formData,
                tags: selectedTags,
            },
            {
                onError: (err) => {
                    setErrors(err);
                    setProcessing(false);
                },
            },
        );
    }

    function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const title = e.target.value;
        setFormData((prev) => ({
            ...prev,
            title,
            slug: title
                .toLowerCase()
                .replace(/\s+/g, '-')
                .replace(/[^a-z0-9-]/g, ''),
        }));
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
            <Head title="Nuevo Post" />
            <div className="container mx-auto px-4 py-8">
                <div className="mx-auto max-w-4xl">
                    <Card>
                        <CardHeader>
                            <CardTitle>Nuevo Post</CardTitle>
                            <CardDescription>
                                Crea un nuevo artículo
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <Label htmlFor="title">Título</Label>
                                    <Input
                                        id="title"
                                        value={formData.title}
                                        onChange={handleTitleChange}
                                        placeholder="Título del post"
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
                                        value={formData.slug}
                                        onChange={(e) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                slug: e.target.value,
                                            }))
                                        }
                                        placeholder="titulo-del-post"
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
                                        value={formData.category_id}
                                        onValueChange={(value) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                category_id: value,
                                            }))
                                        }
                                    >
                                        <SelectTrigger className="mt-1">
                                            <SelectValue placeholder="Selecciona una categoría" />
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
                                        value={formData.excerpt}
                                        onChange={(e) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                excerpt: e.target.value,
                                            }))
                                        }
                                        placeholder="Breve descripción del post"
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
                                        value={formData.body}
                                        onChange={(e) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                body: e.target.value,
                                            }))
                                        }
                                        placeholder="Contenido del post (HTML)"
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
                                        value={formData.cover_image}
                                        onChange={(e) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                cover_image: e.target.value,
                                            }))
                                        }
                                        placeholder="https://..."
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
                                        value={formData.status}
                                        onValueChange={(value) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                status: value as
                                                    | 'draft'
                                                    | 'published',
                                            }))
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
                                    <Link href="/posts">
                                        <Button variant="outline" type="button">
                                            Cancelar
                                        </Button>
                                    </Link>
                                    <Button type="submit" disabled={processing}>
                                        {processing ? 'Creando...' : 'Crear'}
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
