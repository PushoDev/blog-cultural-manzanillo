import { Head, Link, useForm } from '@inertiajs/react';

import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import type { BreadcrumbItem, Category } from '@/types';

type PageProps = {
    category: Category;
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Categorías',
        href: '/categories',
    },
    {
        title: 'Editar Categoría',
        href: '/categories/edit',
    },
];

export default function CategoryEdit({ category }: PageProps) {
    const { data, setData, put, processing, errors } = useForm({
        name: category.name,
        slug: category.slug,
        color: category.color,
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        put(`/categories/${category.id}`);
    }

    function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
        const name = e.target.value;
        setData('name', name);
        setData(
            'slug',
            name
                .toLowerCase()
                .replace(/\s+/g, '-')
                .replace(/[^a-z0-9-]/g, ''),
        );
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Editar Categoría" />
            <div className="container mx-auto px-4 py-8">
                <div className="mx-auto max-w-md">
                    <Card>
                        <CardHeader>
                            <CardTitle>Editar Categoría</CardTitle>
                            <CardDescription>
                                Modifica los datos de la categoría
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <Label htmlFor="name">Nombre</Label>
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={handleNameChange}
                                        className="mt-1"
                                    />
                                    {errors.name && (
                                        <p className="mt-1 text-sm text-destructive">
                                            {errors.name}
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
                                    <Label htmlFor="color">Color</Label>
                                    <div className="mt-1 flex items-center gap-2">
                                        <Input
                                            id="color"
                                            type="color"
                                            value={data.color}
                                            onChange={(e) =>
                                                setData('color', e.target.value)
                                            }
                                            className="h-10 w-16"
                                        />
                                        <Input
                                            value={data.color}
                                            onChange={(e) =>
                                                setData('color', e.target.value)
                                            }
                                            className="flex-1"
                                        />
                                    </div>
                                    {errors.color && (
                                        <p className="mt-1 text-sm text-destructive">
                                            {errors.color}
                                        </p>
                                    )}
                                </div>

                                <div className="flex justify-end gap-2 pt-4">
                                    <Link href="/categories">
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
