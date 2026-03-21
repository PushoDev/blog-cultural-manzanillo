import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { ArrowLeft, Plus, X, User, Briefcase } from 'lucide-react';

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
import type { BreadcrumbItem } from '@/types';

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
        title: 'Nueva Actividad',
        href: '/actividades/create',
    },
];

export default function ActividadCreate() {
    const [formData, setFormData] = useState({
        tipo_actividad: '' as
            | 'modelo_general'
            | 'comunidad_transformacion'
            | '',
        institucion: '',
        nombre_actividad: '',
        dia: '',
        hora: '',
        lugar: '',
        manifestacion: '',
        talentos_generales: [] as string[],
        profesionales: [] as Profesional[],
        aficionados: [] as Aficionado[],
        grupos_etarios: [] as string[],
        proyectos_socioculturales: [] as string[],
        programa_tributa: '',
        descripcion: '',
    });

    const [newTalentoGeneral, setNewTalentoGeneral] = useState('');
    const [newGrupoEtario, setNewGrupoEtario] = useState('');
    const [newProyecto, setNewProyecto] = useState('');

    const [newProfesional, setNewProfesional] = useState<Profesional>({
        tipo: 'subvencionado',
        nombre: '',
        apellidos: '',
        ocupacion: '',
    });

    const [newAficionado, setNewAficionado] = useState<Aficionado>({
        categoria: 'municipal',
        nombre: '',
        apellidos: '',
        ocupacion: '',
    });

    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setProcessing(true);

        router.post('/actividades', formData, {
            onError: (err) => {
                setErrors(err);
                setProcessing(false);
            },
        });
    }

    function addToArray(
        field:
            | 'talentos_generales'
            | 'grupos_etarios'
            | 'proyectos_socioculturales',
        value: string,
        setter: (v: string) => void,
    ) {
        if (value.trim()) {
            setFormData((prev) => ({
                ...prev,
                [field]: [...prev[field], value.trim()],
            }));
            setter('');
        }
    }

    function removeFromArray(
        field:
            | 'talentos_generales'
            | 'grupos_etarios'
            | 'proyectos_socioculturales',
        index: number,
    ) {
        setFormData((prev) => ({
            ...prev,
            [field]: prev[field].filter((_, i) => i !== index),
        }));
    }

    function addProfesional() {
        if (newProfesional.nombre.trim() && newProfesional.apellidos.trim()) {
            setFormData((prev) => ({
                ...prev,
                profesionales: [...prev.profesionales, { ...newProfesional }],
            }));
            setNewProfesional({
                tipo: 'subvencionado',
                nombre: '',
                apellidos: '',
                ocupacion: '',
            });
        }
    }

    function removeProfesional(index: number) {
        setFormData((prev) => ({
            ...prev,
            profesionales: prev.profesionales.filter((_, i) => i !== index),
        }));
    }

    function addAficionado() {
        if (newAficionado.nombre.trim() && newAficionado.apellidos.trim()) {
            setFormData((prev) => ({
                ...prev,
                aficionados: [...prev.aficionados, { ...newAficionado }],
            }));
            setNewAficionado({
                categoria: 'municipal',
                nombre: '',
                apellidos: '',
                ocupacion: '',
            });
        }
    }

    function removeAficionado(index: number) {
        setFormData((prev) => ({
            ...prev,
            aficionados: prev.aficionados.filter((_, i) => i !== index),
        }));
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Nueva Actividad Cultural" />
            <div className="container mx-auto px-4 py-8">
                <div className="mx-auto max-w-4xl">
                    <div className="mb-6">
                        <Link href="/actividades">
                            <Button variant="ghost" size="sm" className="pl-0">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Volver a actividades
                            </Button>
                        </Link>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Nueva Actividad Cultural</CardTitle>
                            <CardDescription>
                                Registra una nueva actividad cultural en el
                                sistema
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div>
                                        <Label htmlFor="tipo_actividad">
                                            Tipo de Actividad *
                                        </Label>
                                        <Select
                                            value={formData.tipo_actividad}
                                            onValueChange={(value) =>
                                                setFormData((prev) => ({
                                                    ...prev,
                                                    tipo_actividad: value as
                                                        | 'modelo_general'
                                                        | 'comunidad_transformacion',
                                                }))
                                            }
                                        >
                                            <SelectTrigger className="mt-1">
                                                <SelectValue placeholder="Selecciona el tipo" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="modelo_general">
                                                    Modelo General
                                                </SelectItem>
                                                <SelectItem value="comunidad_transformacion">
                                                    Comunidad de Transformación
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                        {errors.tipo_actividad && (
                                            <p className="mt-1 text-sm text-destructive">
                                                {errors.tipo_actividad}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="institucion">
                                            Institución *
                                        </Label>
                                        <Input
                                            id="institucion"
                                            value={formData.institucion}
                                            onChange={(e) =>
                                                setFormData((prev) => ({
                                                    ...prev,
                                                    institucion: e.target.value,
                                                }))
                                            }
                                            placeholder="Nombre de la institución"
                                            className="mt-1"
                                        />
                                        {errors.institucion && (
                                            <p className="mt-1 text-sm text-destructive">
                                                {errors.institucion}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <Label htmlFor="nombre_actividad">
                                        Nombre de la Actividad *
                                    </Label>
                                    <Input
                                        id="nombre_actividad"
                                        value={formData.nombre_actividad}
                                        onChange={(e) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                nombre_actividad:
                                                    e.target.value,
                                            }))
                                        }
                                        placeholder="Nombre de la actividad"
                                        className="mt-1"
                                    />
                                    {errors.nombre_actividad && (
                                        <p className="mt-1 text-sm text-destructive">
                                            {errors.nombre_actividad}
                                        </p>
                                    )}
                                </div>

                                <div className="grid gap-6 md:grid-cols-3">
                                    <div>
                                        <Label htmlFor="dia">Fecha *</Label>
                                        <Input
                                            id="dia"
                                            type="date"
                                            value={formData.dia}
                                            onChange={(e) =>
                                                setFormData((prev) => ({
                                                    ...prev,
                                                    dia: e.target.value,
                                                }))
                                            }
                                            className="mt-1"
                                        />
                                        {errors.dia && (
                                            <p className="mt-1 text-sm text-destructive">
                                                {errors.dia}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="hora">Hora *</Label>
                                        <Input
                                            id="hora"
                                            type="time"
                                            value={formData.hora}
                                            onChange={(e) =>
                                                setFormData((prev) => ({
                                                    ...prev,
                                                    hora: e.target.value,
                                                }))
                                            }
                                            className="mt-1"
                                        />
                                        {errors.hora && (
                                            <p className="mt-1 text-sm text-destructive">
                                                {errors.hora}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="lugar">Lugar</Label>
                                        <Input
                                            id="lugar"
                                            value={formData.lugar}
                                            onChange={(e) =>
                                                setFormData((prev) => ({
                                                    ...prev,
                                                    lugar: e.target.value,
                                                }))
                                            }
                                            placeholder="Ubicación"
                                            className="mt-1"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <Label htmlFor="manifestacion">
                                        Manifestación Cultural *
                                    </Label>
                                    <Input
                                        id="manifestacion"
                                        value={formData.manifestacion}
                                        onChange={(e) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                manifestacion: e.target.value,
                                            }))
                                        }
                                        placeholder="Ej: Música, Danza, Teatro, Artesanía..."
                                        className="mt-1"
                                    />
                                    {errors.manifestacion && (
                                        <p className="mt-1 text-sm text-destructive">
                                            {errors.manifestacion}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-4">
                                    <Label>Talento General</Label>
                                    <div className="flex gap-2">
                                        <Input
                                            value={newTalentoGeneral}
                                            onChange={(e) =>
                                                setNewTalentoGeneral(
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Agregar talento general"
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    e.preventDefault();
                                                    addToArray(
                                                        'talentos_generales',
                                                        newTalentoGeneral,
                                                        setNewTalentoGeneral,
                                                    );
                                                }
                                            }}
                                        />
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() =>
                                                addToArray(
                                                    'talentos_generales',
                                                    newTalentoGeneral,
                                                    setNewTalentoGeneral,
                                                )
                                            }
                                        >
                                            <Plus className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    {formData.talentos_generales.length > 0 && (
                                        <div className="flex flex-wrap gap-2">
                                            {formData.talentos_generales.map(
                                                (item, index) => (
                                                    <span
                                                        key={index}
                                                        className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-sm"
                                                    >
                                                        {item}
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                removeFromArray(
                                                                    'talentos_generales',
                                                                    index,
                                                                )
                                                            }
                                                            className="text-muted-foreground hover:text-foreground"
                                                        >
                                                            <X className="h-3 w-3" />
                                                        </button>
                                                    </span>
                                                ),
                                            )}
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-4">
                                    <Label>Profesionales</Label>
                                    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                                        <Select
                                            value={newProfesional.tipo}
                                            onValueChange={(value) =>
                                                setNewProfesional((prev) => ({
                                                    ...prev,
                                                    tipo: value as
                                                        | 'subvencionado'
                                                        | 'no_subvencionado',
                                                }))
                                            }
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Tipo" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="subvencionado">
                                                    Subvencionado
                                                </SelectItem>
                                                <SelectItem value="no_subvencionado">
                                                    No Subvencionado
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <Input
                                            placeholder="Nombre"
                                            value={newProfesional.nombre}
                                            onChange={(e) =>
                                                setNewProfesional((prev) => ({
                                                    ...prev,
                                                    nombre: e.target.value,
                                                }))
                                            }
                                        />
                                        <Input
                                            placeholder="Apellidos"
                                            value={newProfesional.apellidos}
                                            onChange={(e) =>
                                                setNewProfesional((prev) => ({
                                                    ...prev,
                                                    apellidos: e.target.value,
                                                }))
                                            }
                                        />
                                        <Input
                                            placeholder="Ocupación"
                                            value={newProfesional.ocupacion}
                                            onChange={(e) =>
                                                setNewProfesional((prev) => ({
                                                    ...prev,
                                                    ocupacion: e.target.value,
                                                }))
                                            }
                                        />
                                    </div>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={addProfesional}
                                    >
                                        <Plus className="mr-2 h-4 w-4" />
                                        Agregar Profesional
                                    </Button>
                                    {formData.profesionales.length > 0 && (
                                        <div className="space-y-2">
                                            {formData.profesionales.map(
                                                (p, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex items-center justify-between rounded-lg border p-3"
                                                    >
                                                        <div className="flex items-center gap-2">
                                                            <Briefcase className="h-4 w-4 text-muted-foreground" />
                                                            <span className="text-sm">
                                                                <span className="font-medium">
                                                                    {p.nombre}{' '}
                                                                    {
                                                                        p.apellidos
                                                                    }
                                                                </span>
                                                                <span className="text-muted-foreground">
                                                                    {' '}
                                                                    -{' '}
                                                                    {
                                                                        p.ocupacion
                                                                    }
                                                                </span>
                                                            </span>
                                                            <span
                                                                className={`rounded-full px-2 py-0.5 text-xs ${p.tipo === 'subvencionado' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}
                                                            >
                                                                {p.tipo ===
                                                                'subvencionado'
                                                                    ? 'Subvencionado'
                                                                    : 'No Subvencionado'}
                                                            </span>
                                                        </div>
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() =>
                                                                removeProfesional(
                                                                    index,
                                                                )
                                                            }
                                                        >
                                                            <X className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                ),
                                            )}
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-4">
                                    <Label>Aficionados</Label>
                                    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                                        <Select
                                            value={newAficionado.categoria}
                                            onValueChange={(value) =>
                                                setNewAficionado((prev) => ({
                                                    ...prev,
                                                    categoria: value as
                                                        | 'municipal'
                                                        | 'provincial'
                                                        | 'nacional',
                                                }))
                                            }
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Categoría" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="municipal">
                                                    Municipal
                                                </SelectItem>
                                                <SelectItem value="provincial">
                                                    Provincial
                                                </SelectItem>
                                                <SelectItem value="nacional">
                                                    Nacional
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <Input
                                            placeholder="Nombre"
                                            value={newAficionado.nombre}
                                            onChange={(e) =>
                                                setNewAficionado((prev) => ({
                                                    ...prev,
                                                    nombre: e.target.value,
                                                }))
                                            }
                                        />
                                        <Input
                                            placeholder="Apellidos"
                                            value={newAficionado.apellidos}
                                            onChange={(e) =>
                                                setNewAficionado((prev) => ({
                                                    ...prev,
                                                    apellidos: e.target.value,
                                                }))
                                            }
                                        />
                                        <Input
                                            placeholder="Ocupación"
                                            value={newAficionado.ocupacion}
                                            onChange={(e) =>
                                                setNewAficionado((prev) => ({
                                                    ...prev,
                                                    ocupacion: e.target.value,
                                                }))
                                            }
                                        />
                                    </div>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={addAficionado}
                                    >
                                        <Plus className="mr-2 h-4 w-4" />
                                        Agregar Aficionado
                                    </Button>
                                    {formData.aficionados.length > 0 && (
                                        <div className="space-y-2">
                                            {formData.aficionados.map(
                                                (a, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex items-center justify-between rounded-lg border p-3"
                                                    >
                                                        <div className="flex items-center gap-2">
                                                            <User className="h-4 w-4 text-muted-foreground" />
                                                            <span className="text-sm">
                                                                <span className="font-medium">
                                                                    {a.nombre}{' '}
                                                                    {
                                                                        a.apellidos
                                                                    }
                                                                </span>
                                                                <span className="text-muted-foreground">
                                                                    {' '}
                                                                    -{' '}
                                                                    {
                                                                        a.ocupacion
                                                                    }
                                                                </span>
                                                            </span>
                                                            <span
                                                                className={`rounded-full px-2 py-0.5 text-xs ${a.categoria === 'municipal' ? 'bg-blue-100 text-blue-800' : a.categoria === 'provincial' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}
                                                            >
                                                                {a.categoria
                                                                    .charAt(0)
                                                                    .toUpperCase() +
                                                                    a.categoria.slice(
                                                                        1,
                                                                    )}
                                                            </span>
                                                        </div>
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() =>
                                                                removeAficionado(
                                                                    index,
                                                                )
                                                            }
                                                        >
                                                            <X className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                ),
                                            )}
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-4">
                                    <Label>Grupos Etarios</Label>
                                    <div className="flex gap-2">
                                        <Input
                                            value={newGrupoEtario}
                                            onChange={(e) =>
                                                setNewGrupoEtario(
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Ej: Niños 6-12, Adolescentes, Adultos"
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    e.preventDefault();
                                                    addToArray(
                                                        'grupos_etarios',
                                                        newGrupoEtario,
                                                        setNewGrupoEtario,
                                                    );
                                                }
                                            }}
                                        />
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() =>
                                                addToArray(
                                                    'grupos_etarios',
                                                    newGrupoEtario,
                                                    setNewGrupoEtario,
                                                )
                                            }
                                        >
                                            <Plus className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    {formData.grupos_etarios.length > 0 && (
                                        <div className="flex flex-wrap gap-2">
                                            {formData.grupos_etarios.map(
                                                (item, index) => (
                                                    <span
                                                        key={index}
                                                        className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-sm"
                                                    >
                                                        {item}
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                removeFromArray(
                                                                    'grupos_etarios',
                                                                    index,
                                                                )
                                                            }
                                                            className="text-muted-foreground hover:text-foreground"
                                                        >
                                                            <X className="h-3 w-3" />
                                                        </button>
                                                    </span>
                                                ),
                                            )}
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-4">
                                    <Label>Proyectos Socioculturales</Label>
                                    <div className="flex gap-2">
                                        <Input
                                            value={newProyecto}
                                            onChange={(e) =>
                                                setNewProyecto(e.target.value)
                                            }
                                            placeholder="Agregar proyecto"
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    e.preventDefault();
                                                    addToArray(
                                                        'proyectos_socioculturales',
                                                        newProyecto,
                                                        setNewProyecto,
                                                    );
                                                }
                                            }}
                                        />
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() =>
                                                addToArray(
                                                    'proyectos_socioculturales',
                                                    newProyecto,
                                                    setNewProyecto,
                                                )
                                            }
                                        >
                                            <Plus className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    {formData.proyectos_socioculturales.length >
                                        0 && (
                                        <div className="flex flex-wrap gap-2">
                                            {formData.proyectos_socioculturales.map(
                                                (item, index) => (
                                                    <span
                                                        key={index}
                                                        className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-sm"
                                                    >
                                                        {item}
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                removeFromArray(
                                                                    'proyectos_socioculturales',
                                                                    index,
                                                                )
                                                            }
                                                            className="text-muted-foreground hover:text-foreground"
                                                        >
                                                            <X className="h-3 w-3" />
                                                        </button>
                                                    </span>
                                                ),
                                            )}
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <Label htmlFor="programa_tributa">
                                        Programa Tributa
                                    </Label>
                                    <Input
                                        id="programa_tributa"
                                        value={formData.programa_tributa}
                                        onChange={(e) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                programa_tributa:
                                                    e.target.value,
                                            }))
                                        }
                                        placeholder="Programa al que tributa"
                                        className="mt-1"
                                    />
                                </div>

                                <div>
                                    <Label htmlFor="descripcion">
                                        Descripción
                                    </Label>
                                    <Textarea
                                        id="descripcion"
                                        value={formData.descripcion}
                                        onChange={(e) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                descripcion: e.target.value,
                                            }))
                                        }
                                        placeholder="Descripción de la actividad"
                                        className="mt-1"
                                        rows={4}
                                    />
                                </div>

                                <div className="flex justify-end gap-2 pt-4">
                                    <Link href="/actividades">
                                        <Button variant="outline" type="button">
                                            Cancelar
                                        </Button>
                                    </Link>
                                    <Button type="submit" disabled={processing}>
                                        {processing
                                            ? 'Guardando...'
                                            : 'Guardar Actividad'}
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
