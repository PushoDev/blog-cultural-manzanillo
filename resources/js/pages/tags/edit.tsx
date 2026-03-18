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
import type { BreadcrumbItem, Tag } from '@/types';

type PageProps = {
    tag: Tag;
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Tags',
        href: '/tags',
    },
    {
        title: 'Editar Tag',
        href: '/tags/edit',
    },
];

export default function TagEdit({ tag }: PageProps) {
    const { data, setData, put, processing, errors } = useForm({
        name: tag.name,
        slug: tag.slug,
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        put(`/tags/${tag.id}`);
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
            <Head title="Editar Tag" />
            <div className="container mx-auto px-4 py-8">
                <div className="mx-auto max-w-md">
                    <Card>
                        <CardHeader>
                            <CardTitle>Editar Tag</CardTitle>
                            <CardDescription>
                                Modifica los datos del tag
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

                                <div className="flex justify-end gap-2 pt-4">
                                    <Link href="/tags">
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
