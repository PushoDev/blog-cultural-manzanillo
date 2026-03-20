import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import {
    Heart,
    Users,
    Globe,
    Sparkles,
    Award,
    Target,
    Eye,
} from 'lucide-react';
import { Navbar } from '@/components/welcome/Navbar';
import { BackToTop } from '@/components/welcome/BackToTop';

export default function About() {
    const team = [
        {
            name: 'Carlos Mendoza',
            role: 'Fundador y Director Creativo',
            bio: 'Escritor y curador cultural con más de 15 años de experiencia en la difusión del arte latinoamericano.',
            avatar: 'from-violet-500 to-purple-600',
        },
        {
            name: 'María García',
            role: 'Editora de Contenido',
            bio: 'Periodista cultural especializada en literatura y pensamiento crítico.',
            avatar: 'from-rose-500 to-pink-600',
        },
        {
            name: 'Roberto Sánchez',
            role: 'Director de Comunidad',
            bio: 'Gestor cultural con pasión por conectar artistas y audiencias.',
            avatar: 'from-emerald-500 to-teal-600',
        },
        {
            name: 'Ana López',
            role: 'Diseñadora UX',
            bio: 'Diseñadora con sensibilidad artística y compromiso con la accesibilidad digital.',
            avatar: 'from-orange-500 to-amber-600',
        },
    ];

    const values = [
        {
            icon: Heart,
            title: 'Pasión cultural',
            description:
                'Cada contenido que publicamos nace del amor por la cultura y el deseo de compartirla.',
            color: 'text-rose-500',
            bgColor: 'bg-rose-500/10',
        },
        {
            icon: Users,
            title: 'Comunidad primero',
            description:
                'Somos un espacio donde cada voz cultural tiene espacio y valor.',
            color: 'text-violet-500',
            bgColor: 'bg-violet-500/10',
        },
        {
            icon: Globe,
            title: 'Diversidad',
            description:
                'Celebramos la riqueza de todas las expresiones culturales sin distinción.',
            color: 'text-emerald-500',
            bgColor: 'bg-emerald-500/10',
        },
        {
            icon: Sparkles,
            title: 'Excelencia',
            description:
                'Nos esforzamos por ofrecer contenido de la más alta calidad.',
            color: 'text-amber-500',
            bgColor: 'bg-amber-500/10',
        },
    ];

    const stats = [
        { number: '5,000+', label: 'Artículos publicados' },
        { number: '1,200+', label: 'Creadores activos' },
        { number: '50,000+', label: 'Lectores mensuales' },
        { number: '15+', label: 'Países alcanzados' },
    ];

    return (
        <>
            <Head title="Sobre Nosotros - CulturaViva" />
            <div className="min-h-screen bg-background">
                <Navbar />

                <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-primary/5 to-background pt-24 pb-20">
                    <div className="absolute inset-0">
                        <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
                        <div className="absolute right-10 bottom-20 h-96 w-96 rounded-full bg-rose-500/20 blur-3xl" />
                    </div>

                    <div className="relative container mx-auto px-4 text-center">
                        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5">
                            <Sparkles className="h-4 w-4 text-primary" />
                            <span className="text-sm font-medium text-primary">
                                Conócenos
                            </span>
                        </div>

                        <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-6xl">
                            Sobre{' '}
                            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                                CulturaViva
                            </span>
                        </h1>

                        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
                            Somos una plataforma cultural dedicada a conectar a
                            personas apasionadas por el arte, la música, el
                            cine, la literatura y más. Creemos en el poder
                            transformador de la cultura.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4">
                            <Link
                                href="/#posts"
                                className="rounded-full bg-primary px-8 py-3 font-semibold text-primary-foreground shadow-lg transition-all hover:scale-105 hover:shadow-xl"
                            >
                                Explorar contenido
                            </Link>
                            <Link
                                href="/contact"
                                className="rounded-full border-2 border-primary px-8 py-3 font-semibold text-primary transition-all hover:bg-primary/10"
                            >
                                Contáctanos
                            </Link>
                        </div>
                    </div>
                </div>

                <section className="py-20">
                    <div className="container mx-auto px-4">
                        <div className="grid gap-12 lg:grid-cols-2">
                            <div>
                                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5">
                                    <Target className="h-4 w-4 text-primary" />
                                    <span className="text-sm font-medium text-primary">
                                        Nuestra misión
                                    </span>
                                </div>
                                <h2 className="mb-6 text-3xl font-bold text-foreground md:text-4xl">
                                    Democratizar el acceso a la cultura
                                </h2>
                                <p className="mb-6 leading-relaxed text-muted-foreground">
                                    En CulturaViva creemos que la cultura debe
                                    ser accesible para todos. Nuestra misión es
                                    crear un espacio donde creadores, artistas y
                                    amantes de la cultura puedan compartir,
                                    descubrir y conectar sin barreras.
                                </p>
                                <p className="leading-relaxed text-muted-foreground">
                                    Desde nuestra fundación, hemos trabajado
                                    incansablemente para construir una comunidad
                                    diversa e inclusiva que celebra la riqueza
                                    de las expresiones culturales de
                                    Latinoamérica y el mundo.
                                </p>
                            </div>

                            <div>
                                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5">
                                    <Eye className="h-4 w-4 text-primary" />
                                    <span className="text-sm font-medium text-primary">
                                        Nuestra visión
                                    </span>
                                </div>
                                <h2 className="mb-6 text-3xl font-bold text-foreground md:text-4xl">
                                    Ser el referente cultural digital
                                </h2>
                                <p className="mb-6 leading-relaxed text-muted-foreground">
                                    Aspiramos a convertirnos en la plataforma
                                    cultural líder de habla hispana, un lugar
                                    donde cada persona pueda encontrar contenido
                                    que la inspire, la haga reflexionar y la
                                    conecte con otras personas que comparten sus
                                    pasiones.
                                </p>
                                <p className="leading-relaxed text-muted-foreground">
                                    Visualizamos un futuro donde la cultura no
                                    tenga fronteras, donde un lector en México
                                    pueda descubrir a un artista en Argentina
                                    con un solo clic.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-muted/30 py-20">
                    <div className="container mx-auto px-4">
                        <div className="mb-12 text-center">
                            <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                                CulturaViva en números
                            </h2>
                            <p className="mt-4 text-muted-foreground">
                                El crecimiento de nuestra comunidad cultural
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
                            {stats.map((stat, index) => (
                                <div
                                    key={index}
                                    className="rounded-2xl border bg-card p-6 text-center transition-all hover:scale-105 hover:shadow-lg"
                                >
                                    <div className="mb-2 text-4xl font-bold text-primary">
                                        {stat.number}
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-20">
                    <div className="container mx-auto px-4">
                        <div className="mb-12 text-center">
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5">
                                <Award className="h-4 w-4 text-primary" />
                                <span className="text-sm font-medium text-primary">
                                    Valores
                                </span>
                            </div>
                            <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                                Lo que nos define
                            </h2>
                            <p className="mt-4 text-muted-foreground">
                                Los principios que guían cada decisión que
                                tomamos
                            </p>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                            {values.map((value, index) => {
                                const Icon = value.icon;
                                return (
                                    <div
                                        key={index}
                                        className="rounded-2xl border bg-card p-6 transition-all hover:shadow-lg"
                                    >
                                        <div
                                            className={`mb-4 inline-flex rounded-xl ${value.bgColor} p-3`}
                                        >
                                            <Icon
                                                className={`h-6 w-6 ${value.color}`}
                                            />
                                        </div>
                                        <h3 className="mb-2 text-lg font-bold text-foreground">
                                            {value.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground">
                                            {value.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <section className="bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5 py-20">
                    <div className="container mx-auto px-4">
                        <div className="mb-12 text-center">
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5">
                                <Users className="h-4 w-4 text-primary" />
                                <span className="text-sm font-medium text-primary">
                                    Equipo
                                </span>
                            </div>
                            <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                                Las personas detrás de CulturaViva
                            </h2>
                            <p className="mt-4 text-muted-foreground">
                                Un equipo apasionado por la cultura y
                                comprometido con la comunidad
                            </p>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                            {team.map((member, index) => (
                                <div
                                    key={index}
                                    className="group rounded-2xl border bg-card p-6 text-center transition-all hover:shadow-xl"
                                >
                                    <div
                                        className={`mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${member.avatar} text-2xl font-bold text-white shadow-lg`}
                                    >
                                        {member.name
                                            .split(' ')
                                            .map((n) => n[0])
                                            .join('')}
                                    </div>
                                    <h3 className="mb-1 text-lg font-bold text-foreground">
                                        {member.name}
                                    </h3>
                                    <p className="mb-3 text-sm text-primary">
                                        {member.role}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {member.bio}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-20">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="mb-6 text-3xl font-bold text-foreground md:text-4xl">
                            ¿Quieres formar parte de nuestra historia?
                        </h2>
                        <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
                            Estamos siempre abiertos a nuevos colaboradores,
                            ideas y propuestas. Si crees en el poder de la
                            cultura, este es tu espacio.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg transition-all hover:scale-105 hover:shadow-xl"
                        >
                            <Heart className="h-5 w-5" />
                            Únete a la comunidad
                        </Link>
                    </div>
                </section>
            </div>

            <BackToTop />
        </>
    );
}
