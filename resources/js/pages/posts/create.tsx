import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState, useRef } from 'react';
import { Upload, X, Image, Loader2 } from 'lucide-react';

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
import type { BreadcrumbItem, Category, Tag, User as UserType } from '@/types';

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
    const { auth } = usePage().props as { auth?: { user: UserType } };
    const fileInputRef = useRef<HTMLInputElement>(null);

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
    const [uploadingImage, setUploadingImage] = useState(false);
    const [previewImage, setPreviewImage] = useState<string | null>(null);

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

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploadingImage(true);

        const formDataUpload = new FormData();
        formDataUpload.append('image', file);

        try {
            const response = await fetch('/posts/upload-image', {
                method: 'POST',
                body: formDataUpload,
                headers: {
                    'X-CSRF-TOKEN':
                        document
                            .querySelector('meta[name="csrf-token"]')
                            ?.getAttribute('content') || '',
                },
            });

            const data = await response.json();

            if (data.success) {
                setFormData((prev) => ({
                    ...prev,
                    cover_image: data.url,
                }));
                setPreviewImage(data.url);
            }
        } catch (error) {
            console.error('Error uploading image:', error);
        } finally {
            setUploadingImage(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        if (file && file.type.startsWith('image/')) {
            const input = fileInputRef.current;
            if (input) {
                const dataTransfer = new DataTransfer();
                dataTransfer.items.add(file);
                input.files = dataTransfer.files;
                handleFileSelect({ target: input } as any);
            }
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const clearImage = () => {
        setFormData((prev) => ({
            ...prev,
            cover_image: '',
        }));
        setPreviewImage(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Nuevo Post" />
            <div className="container mx-auto px-4 py-8">
                <div className="mx-auto max-w-4xl">
                    <Card>
                        <CardHeader>
                            <CardTitle>Nuevo Post</CardTitle>
                            <CardDescription>
                                Crea un nuevo artículo para CulturaViva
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
                                                    <span className="flex items-center gap-2">
                                                        <span
                                                            className="h-3 w-3 rounded-full"
                                                            style={{
                                                                backgroundColor:
                                                                    category.color,
                                                            }}
                                                        />
                                                        {category.name}
                                                    </span>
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
                                    <Label htmlFor="excerpt">Resumen</Label>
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
                                        rows={12}
                                    />
                                    {errors.body && (
                                        <p className="mt-1 text-sm text-destructive">
                                            {errors.body}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <Label>Imagen de portada</Label>
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileSelect}
                                        className="hidden"
                                    />

                                    {previewImage || formData.cover_image ? (
                                        <div className="relative mt-2 overflow-hidden rounded-lg border">
                                            <img
                                                src={
                                                    previewImage ||
                                                    formData.cover_image
                                                }
                                                alt="Preview"
                                                className="h-64 w-full object-cover"
                                            />
                                            <button
                                                type="button"
                                                onClick={clearImage}
                                                className="absolute top-2 right-2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70"
                                            >
                                                <X className="h-4 w-4" />
                                            </button>
                                        </div>
                                    ) : (
                                        <div
                                            onDrop={handleDrop}
                                            onDragOver={handleDragOver}
                                            onClick={() =>
                                                fileInputRef.current?.click()
                                            }
                                            className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 p-8 transition-colors hover:border-primary/50 hover:bg-muted/50"
                                        >
                                            {uploadingImage ? (
                                                <>
                                                    <Loader2 className="mb-2 h-10 w-10 animate-spin text-primary" />
                                                    <p className="text-sm text-muted-foreground">
                                                        Subiendo imagen...
                                                    </p>
                                                </>
                                            ) : (
                                                <>
                                                    <Upload className="mb-2 h-10 w-10 text-muted-foreground" />
                                                    <p className="mb-1 text-sm font-medium">
                                                        Arrastra una imagen aquí
                                                        o haz clic para
                                                        seleccionar
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        PNG, JPG, WEBP hasta 5MB
                                                    </p>
                                                </>
                                            )}
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <Label htmlFor="cover_image">
                                        O pega una URL de imagen
                                    </Label>
                                    <Input
                                        id="cover_image"
                                        value={formData.cover_image}
                                        onChange={(e) => {
                                            setFormData((prev) => ({
                                                ...prev,
                                                cover_image: e.target.value,
                                            }));
                                            setPreviewImage(null);
                                        }}
                                        placeholder="https://..."
                                        className="mt-1"
                                    />
                                </div>

                                <div>
                                    <Label>Etiquetas</Label>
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
                                        {processing
                                            ? 'Creando...'
                                            : 'Crear Post'}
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
