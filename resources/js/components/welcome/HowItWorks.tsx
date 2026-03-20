import {
    Search,
    PenTool,
    Users,
    Zap,
    Palette,
    BookMarked,
    Clapperboard,
    Music,
} from 'lucide-react';
import { StaggeredChildren } from './AnimateOnScroll';

const steps = [
    {
        number: '01',
        title: 'Descubre',
        description:
            'Explora artículos fascinantes sobre arte, música, cine, literatura y más.',
        icon: Search,
        gradient: 'from-violet-500 to-purple-600',
        bgGradient: 'bg-gradient-to-br from-violet-500/10 to-purple-500/10',
        borderColor: 'border-violet-500/30',
        iconBg: 'bg-violet-500',
        features: ['Arte', 'Música', 'Cine', 'Literatura'],
    },
    {
        number: '02',
        title: 'Crea',
        description:
            'Comparte tu voz y perspectivas únicas con contenido original y creativo.',
        icon: PenTool,
        gradient: 'from-emerald-500 to-teal-600',
        bgGradient: 'bg-gradient-to-br from-emerald-500/10 to-teal-500/10',
        borderColor: 'border-emerald-500/30',
        iconBg: 'bg-emerald-500',
        features: ['Escribe', 'Comparte', 'Inspira', 'Expresa'],
    },
    {
        number: '03',
        title: 'Conecta',
        description:
            'Únete a conversaciones significativas con una comunidad apasionada por la cultura.',
        icon: Users,
        gradient: 'from-orange-500 to-amber-600',
        bgGradient: 'bg-gradient-to-br from-orange-500/10 to-amber-500/10',
        borderColor: 'border-orange-500/30',
        iconBg: 'bg-orange-500',
        features: ['Comenta', 'Conecta', 'Colabora', 'Crece'],
    },
];

const culturalIcons = [
    {
        icon: Palette,
        label: 'Arte',
        color: 'text-pink-500',
        bg: 'bg-pink-500/10',
    },
    {
        icon: Music,
        label: 'Música',
        color: 'text-violet-500',
        bg: 'bg-violet-500/10',
    },
    {
        icon: Clapperboard,
        label: 'Cine',
        color: 'text-red-500',
        bg: 'bg-red-500/10',
    },
    {
        icon: BookMarked,
        label: 'Literatura',
        color: 'text-emerald-500',
        bg: 'bg-emerald-500/10',
    },
];

export function HowItWorks() {
    return (
        <section className="relative overflow-hidden py-24">
            <div className="absolute inset-0 bg-background" />

            <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-gradient-to-br from-violet-500/5 to-transparent blur-3xl" />
            <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-gradient-to-tr from-emerald-500/5 to-transparent blur-3xl" />

            <div className="relative container mx-auto px-4">
                <div className="mx-auto mb-16 max-w-2xl text-center">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5">
                        <Zap className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium text-primary">
                            Fácil y rápido
                        </span>
                    </div>
                    <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                        ¿Cómo funciona?
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        En tres simples pasos puedes formar parte de nuestra
                        vibrante comunidad cultural.
                    </p>
                </div>

                <StaggeredChildren
                    staggerDelay={150}
                    className="grid gap-6 lg:grid-cols-3"
                >
                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                            <div key={step.number} className="group relative">
                                <div
                                    className={`relative rounded-3xl border ${step.borderColor} ${step.bgGradient} p-8 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl`}
                                >
                                    <div className="absolute -top-4 -right-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-muted to-muted/50 text-2xl font-black text-muted-foreground/50">
                                        {step.number}
                                    </div>

                                    <div className="mb-6">
                                        <div
                                            className={`inline-flex rounded-2xl ${step.iconBg} p-4 shadow-lg`}
                                        >
                                            <Icon className="h-8 w-8 text-white" />
                                        </div>
                                    </div>

                                    <h3 className="mb-3 text-2xl font-bold text-foreground">
                                        {step.title}
                                    </h3>

                                    <p className="mb-6 leading-relaxed text-muted-foreground">
                                        {step.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {step.features.map((feature) => (
                                            <span
                                                key={feature}
                                                className={`inline-flex items-center gap-1 rounded-full border ${step.borderColor} bg-background/50 px-3 py-1 text-xs font-medium`}
                                            >
                                                <span
                                                    className={`h-1.5 w-1.5 rounded-full ${step.iconBg}`}
                                                />
                                                {feature}
                                            </span>
                                        ))}
                                    </div>

                                    {index < steps.length - 1 && (
                                        <div className="absolute top-1/2 -right-3 hidden -translate-y-1/2 lg:block">
                                            <svg
                                                className="h-6 w-6 text-muted-foreground/30"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M9 5l7 7-7 7"
                                                />
                                            </svg>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </StaggeredChildren>

                <div className="mt-16 rounded-3xl border bg-gradient-to-br from-violet-500/5 via-primary/5 to-emerald-500/5 p-8 text-center">
                    <h3 className="mb-4 text-xl font-bold text-foreground">
                        Explora todas las categorías culturales
                    </h3>
                    <StaggeredChildren
                        staggerDelay={100}
                        className="flex flex-wrap justify-center gap-4"
                    >
                        {culturalIcons.map(
                            ({ icon: Icon, label, color, bg }) => (
                                <div
                                    key={label}
                                    className={`flex items-center gap-2 rounded-full ${bg} px-4 py-2 transition-transform hover:scale-105`}
                                >
                                    <Icon className={`h-5 w-5 ${color}`} />
                                    <span className="text-sm font-medium text-foreground">
                                        {label}
                                    </span>
                                </div>
                            ),
                        )}
                    </StaggeredChildren>
                </div>
            </div>
        </section>
    );
}
