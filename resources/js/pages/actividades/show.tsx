import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    Calendar,
    Clock,
    MapPin,
    Building,
    Edit,
    User,
    Briefcase,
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
import { Separator } from '@/components/ui/separator';
import type { BreadcrumbItem, User as UserType } from '@/types';

type Profesional = {
    tipo: 'subvencionado' | 'no_subvencionado';
    nombre: string;
    apellidos: string;
    ocupacion: string;
};

type Aficionado = {
    categoria: 'municipal' | 'provincial' | 'nacional';
    nombre: string;
    apellidos: string;
    ocupacion: string;
};

type Actividad = {
    id: number;
    tipo_actividad: 'modelo_general' | 'comunidad_transformacion';
    institucion: string;
    nombre_actividad: string;
    dia: string;
    hora: string;
    lugar: string | null;
    manifestacion: string;
    talentos_generales: string[] | null;
    profesionales: Profesional[] | null;
    aficionados: Aficionado[] | null;
    grupos_etarios: string[] | null;
    proyectos_socioculturales: string[] | null;
    programa_tributa: string | null;
    descripcion: string | null;
    created_at: string;
    user: UserType;
};

type PageProps = {
    actividad: Actividad;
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
    {
        title: 'Detalle',
        href: '#',
    },
];

export default function ActividadShow({ actividad }: PageProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={actividad.nombre_actividad} />
            <div className="container mx-auto px-4 py-8">
                <div className="mx-auto max-w-4xl">
                    <div className="mb-6 flex items-center justify-between">
                        <Link href="/actividades">
                            <Button variant="ghost" size="sm" className="pl-0">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Volver a actividades
                            </Button>
                        </Link>
                        <Link href={`/actividades/${actividad.id}/edit`}>
                            <Button>
                                <Edit className="mr-2 h-4 w-4" />
                                Editar
                            </Button>
                        </Link>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <h1 className="text-3xl font-bold">
                                        {actividad.nombre_actividad}
                                    </h1>
                                    <p className="mt-1 flex items-center gap-2 text-muted-foreground">
                                        <Building className="h-4 w-4" />
                                        {actividad.institucion}
                                    </p>
                                </div>
                                <Badge
                                    variant={
                                        actividad.tipo_actividad ===
                                        'modelo_general'
                                            ? 'default'
                                            : 'secondary'
                                    }
                                    className="text-sm"
                                >
                                    {actividad.tipo_actividad ===
                                    'modelo_general'
                                        ? 'Modelo General'
                                        : 'Comunidad de Transformación'}
                                </Badge>
                            </div>
                        </div>

                        <div className="grid gap-4 md:grid-cols-3">
                            <Card>
                                <CardContent className="pt-6">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                                            <Calendar className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Fecha
                                            </p>
                                            <p className="font-medium">
                                                {new Date(
                                                    actividad.dia,
                                                ).toLocaleDateString('es-ES', {
                                                    weekday: 'long',
                                                    day: 'numeric',
                                                    month: 'long',
                                                    year: 'numeric',
                                                })}
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardContent className="pt-6">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                                            <Clock className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Hora
                                            </p>
                                            <p className="font-medium">
                                                {actividad.hora}
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardContent className="pt-6">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                                            <MapPin className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Lugar
                                            </p>
                                            <p className="font-medium">
                                                {actividad.lugar ||
                                                    'No especificado'}
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        <Card>
                            <CardHeader>
                                <CardTitle>Información General</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div>
                                        <p className="text-sm text-muted-foreground">
                                            Manifestación Cultural
                                        </p>
                                        <p className="font-medium">
                                            {actividad.manifestacion}
                                        </p>
                                    </div>

                                    {actividad.programa_tributa && (
                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Programa Tributa
                                            </p>
                                            <p className="font-medium">
                                                {actividad.programa_tributa}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {actividad.descripcion && (
                                    <div>
                                        <p className="text-sm text-muted-foreground">
                                            Descripción
                                        </p>
                                        <p className="mt-1 whitespace-pre-wrap">
                                            {actividad.descripcion}
                                        </p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {actividad.talentos_generales &&
                            actividad.talentos_generales.length > 0 && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Talento General</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex flex-wrap gap-2">
                                            {actividad.talentos_generales.map(
                                                (item, index) => (
                                                    <Badge
                                                        key={index}
                                                        variant="outline"
                                                    >
                                                        {item}
                                                    </Badge>
                                                ),
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                        {actividad.profesionales &&
                            actividad.profesionales.length > 0 && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Profesionales</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-3">
                                            {actividad.profesionales.map(
                                                (p, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex items-center justify-between rounded-lg border p-3"
                                                    >
                                                        <div className="flex items-center gap-3">
                                                            <Briefcase className="h-5 w-5 text-muted-foreground" />
                                                            <div>
                                                                <p className="font-medium">
                                                                    {p.nombre}{' '}
                                                                    {
                                                                        p.apellidos
                                                                    }
                                                                </p>
                                                                <p className="text-sm text-muted-foreground">
                                                                    {
                                                                        p.ocupacion
                                                                    }
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <Badge
                                                            variant={
                                                                p.tipo ===
                                                                'subvencionado'
                                                                    ? 'default'
                                                                    : 'secondary'
                                                            }
                                                        >
                                                            {p.tipo ===
                                                            'subvencionado'
                                                                ? 'Subvencionado'
                                                                : 'No Subvencionado'}
                                                        </Badge>
                                                    </div>
                                                ),
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                        {actividad.aficionados &&
                            actividad.aficionados.length > 0 && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Aficionados</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-3">
                                            {actividad.aficionados.map(
                                                (a, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex items-center justify-between rounded-lg border p-3"
                                                    >
                                                        <div className="flex items-center gap-3">
                                                            <User className="h-5 w-5 text-muted-foreground" />
                                                            <div>
                                                                <p className="font-medium">
                                                                    {a.nombre}{' '}
                                                                    {
                                                                        a.apellidos
                                                                    }
                                                                </p>
                                                                <p className="text-sm text-muted-foreground">
                                                                    {
                                                                        a.ocupacion
                                                                    }
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <Badge
                                                            variant={
                                                                a.categoria ===
                                                                'municipal'
                                                                    ? 'default'
                                                                    : a.categoria ===
                                                                        'provincial'
                                                                      ? 'secondary'
                                                                      : 'outline'
                                                            }
                                                        >
                                                            {a.categoria
                                                                .charAt(0)
                                                                .toUpperCase() +
                                                                a.categoria.slice(
                                                                    1,
                                                                )}
                                                        </Badge>
                                                    </div>
                                                ),
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                        {actividad.grupos_etarios &&
                            actividad.grupos_etarios.length > 0 && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Grupos Etarios</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex flex-wrap gap-2">
                                            {actividad.grupos_etarios.map(
                                                (item, index) => (
                                                    <Badge
                                                        key={index}
                                                        variant="secondary"
                                                    >
                                                        {item}
                                                    </Badge>
                                                ),
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                        {actividad.proyectos_socioculturales &&
                            actividad.proyectos_socioculturales.length > 0 && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle>
                                            Proyectos Socioculturales
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex flex-wrap gap-2">
                                            {actividad.proyectos_socioculturales.map(
                                                (item, index) => (
                                                    <Badge
                                                        key={index}
                                                        variant="outline"
                                                    >
                                                        {item}
                                                    </Badge>
                                                ),
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                        <Separator />

                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <User className="h-4 w-4" />
                                <span>Creado por {actividad.user.name}</span>
                            </div>
                            <div>
                                {new Date(
                                    actividad.created_at,
                                ).toLocaleDateString('es-ES', {
                                    day: '2-digit',
                                    month: 'short',
                                    year: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit',
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
