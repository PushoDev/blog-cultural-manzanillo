import { Head, Link, useForm, usePage } from '@inertiajs/react';
import {
    Eye,
    Pencil,
    Plus,
    Trash2,
    Calendar,
    Clock,
    MapPin,
    Building,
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import type { BreadcrumbItem, User } from '@/types';

type Actividad = {
    id: number;
    tipo_actividad: 'modelo_general' | 'comunidad_transformacion';
    institucion: string;
    nombre_actividad: string;
    dia: string;
    hora: string;
    lugar: string | null;
    manifestacion: string;
    created_at: string;
    user: User;
};

type PageProps = {
    actividades: {
        data: Actividad[];
        links: { url: string | null; label: string; active: boolean }[];
    };
    filters: {
        tipo?: string;
        buscar?: string;
    };
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Actividades',
        href: '/actividades',
    },
];

export default function ActividadesIndex({ actividades, filters }: PageProps) {
    const { get } = useForm({});

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Actividades Culturales" />
            <div className="container mx-auto px-4 py-8">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">
                            Actividades Culturales
                        </h1>
                        <p className="text-muted-foreground">
                            Gestiona las actividades culturales programadas
                        </p>
                    </div>
                    <Link href="/actividades/create">
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Nueva Actividad
                        </Button>
                    </Link>
                </div>

                <Card className="mb-6">
                    <CardContent className="pt-6">
                        <form className="flex flex-wrap gap-4">
                            <Select
                                value={filters.tipo || 'all'}
                                onValueChange={(value) => {
                                    const url =
                                        value === 'all'
                                            ? '/actividades'
                                            : `/actividades?tipo=${value}`;
                                    get(url);
                                }}
                            >
                                <SelectTrigger className="w-[200px]">
                                    <SelectValue placeholder="Tipo de actividad" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">
                                        Todos los tipos
                                    </SelectItem>
                                    <SelectItem value="modelo_general">
                                        Modelo General
                                    </SelectItem>
                                    <SelectItem value="comunidad_transformacion">
                                        Comunidad de Transformación
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </form>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Todas las Actividades</CardTitle>
                        <CardDescription>
                            {actividades.data.length} actividad(es)
                            encontrada(s)
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {actividades.data.length > 0 ? (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Actividad</TableHead>
                                        <TableHead>Tipo</TableHead>
                                        <TableHead>Fecha</TableHead>
                                        <TableHead>Hora</TableHead>
                                        <TableHead>Lugar</TableHead>
                                        <TableHead className="text-right">
                                            Acciones
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {actividades.data.map((actividad) => (
                                        <TableRow key={actividad.id}>
                                            <TableCell className="max-w-[250px]">
                                                <div>
                                                    <p className="truncate font-medium">
                                                        {
                                                            actividad.nombre_actividad
                                                        }
                                                    </p>
                                                    <p className="flex items-center gap-1 truncate text-sm text-muted-foreground">
                                                        <Building className="h-3 w-3" />
                                                        {actividad.institucion}
                                                    </p>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={
                                                        actividad.tipo_actividad ===
                                                        'modelo_general'
                                                            ? 'default'
                                                            : 'secondary'
                                                    }
                                                >
                                                    {actividad.tipo_actividad ===
                                                    'modelo_general'
                                                        ? 'Modelo General'
                                                        : 'Comunidad'}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="h-4 w-4 text-muted-foreground" />
                                                    {new Date(
                                                        actividad.dia,
                                                    ).toLocaleDateString(
                                                        'es-ES',
                                                        {
                                                            day: '2-digit',
                                                            month: 'short',
                                                            year: 'numeric',
                                                        },
                                                    )}
                                                </span>
                                            </TableCell>
                                            <TableCell>
                                                <span className="flex items-center gap-1">
                                                    <Clock className="h-4 w-4 text-muted-foreground" />
                                                    {actividad.hora}
                                                </span>
                                            </TableCell>
                                            <TableCell>
                                                {actividad.lugar ? (
                                                    <span className="flex max-w-[150px] items-center gap-1 truncate">
                                                        <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
                                                        {actividad.lugar}
                                                    </span>
                                                ) : (
                                                    <span className="text-muted-foreground">
                                                        -
                                                    </span>
                                                )}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex justify-end gap-1">
                                                    <Link
                                                        href={`/actividades/${actividad.id}`}
                                                    >
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            title="Ver"
                                                        >
                                                            <Eye className="h-4 w-4" />
                                                        </Button>
                                                    </Link>
                                                    <Link
                                                        href={`/actividades/${actividad.id}/edit`}
                                                    >
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            title="Editar"
                                                        >
                                                            <Pencil className="h-4 w-4" />
                                                        </Button>
                                                    </Link>
                                                    <DeleteActividadButton
                                                        actividadId={
                                                            actividad.id
                                                        }
                                                        actividadNombre={
                                                            actividad.nombre_actividad
                                                        }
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
                                    No hay actividades programadas.
                                </p>
                                <Link href="/actividades/create">
                                    <Button>
                                        <Plus className="mr-2 h-4 w-4" />
                                        Crear primera actividad
                                    </Button>
                                </Link>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {actividades.links && actividades.links.length > 3 && (
                    <div className="mt-4 flex justify-center gap-2">
                        {actividades.links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                onClick={(e) => {
                                    if (!link.url) e.preventDefault();
                                }}
                            >
                                <Button
                                    variant={
                                        link.active ? 'default' : 'outline'
                                    }
                                    size="sm"
                                    disabled={!link.url}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                />
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}

function DeleteActividadButton({
    actividadId,
    actividadNombre,
}: {
    actividadId: number;
    actividadNombre: string;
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
                    <DialogTitle>Eliminar Actividad</DialogTitle>
                    <DialogDescription>
                        ¿Estás seguro de eliminar &quot;{actividadNombre}&quot;?
                        Esta acción no se puede deshacer.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button variant="outline" asChild>
                        <Link href="/actividades">Cancelar</Link>
                    </Button>
                    <Button
                        type="button"
                        variant="destructive"
                        disabled={processing}
                        onClick={() => destroy(`/actividades/${actividadId}`)}
                    >
                        Eliminar
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
