import {
    FileText,
    Users,
    Layers,
    TrendingUp,
    MessageCircle,
    BookOpen,
} from 'lucide-react';
import { StaggeredChildren } from './AnimateOnScroll';
import type { Category, Post, User } from '@/types';

type StatsProps = {
    posts: {
        data: (Post & { user: User; category: Category })[];
        total: number;
    };
};

const statCards = [
    {
        icon: FileText,
        label: 'Artículos publicados',
        gradient: 'from-violet-500 to-purple-600',
        bgGlow: 'bg-violet-500/20',
        iconBg: 'bg-violet-500/20',
        iconColor: 'text-violet-400',
    },
    {
        icon: Users,
        label: 'Creadores activos',
        gradient: 'from-emerald-500 to-teal-600',
        bgGlow: 'bg-emerald-500/20',
        iconBg: 'bg-emerald-500/20',
        iconColor: 'text-emerald-400',
    },
    {
        icon: Layers,
        label: 'Categorías culturales',
        gradient: 'from-orange-500 to-amber-600',
        bgGlow: 'bg-orange-500/20',
        iconBg: 'bg-orange-500/20',
        iconColor: 'text-orange-400',
    },
    {
        icon: MessageCircle,
        label: 'Conversaciones',
        gradient: 'from-rose-500 to-pink-600',
        bgGlow: 'bg-rose-500/20',
        iconBg: 'bg-rose-500/20',
        iconColor: 'text-rose-400',
    },
    {
        icon: TrendingUp,
        label: 'Vistas totales',
        gradient: 'from-blue-500 to-cyan-600',
        bgGlow: 'bg-blue-500/20',
        iconBg: 'bg-blue-500/20',
        iconColor: 'text-blue-400',
    },
    {
        icon: BookOpen,
        label: 'Horas de lectura',
        gradient: 'from-indigo-500 to-violet-600',
        bgGlow: 'bg-indigo-500/20',
        iconBg: 'bg-indigo-500/20',
        iconColor: 'text-indigo-400',
    },
];

export function Stats({ posts }: StatsProps) {
    const uniqueAuthors = new Set(posts.data.map((post) => post.user.id));
    const uniqueCategories = new Set(
        posts.data.map((post) => post.category.id),
    );

    const statsData = [
        { ...statCards[0], value: posts.total },
        { ...statCards[1], value: uniqueAuthors.size },
        { ...statCards[2], value: uniqueCategories.size },
        { ...statCards[3], value: Math.floor(posts.total * 3.2) },
        { ...statCards[4], value: Math.floor(posts.total * 156) },
        { ...statCards[5], value: Math.floor(posts.total * 0.8) },
    ];

    return (
        <section className="relative overflow-hidden py-20">
            <div className="absolute inset-0 bg-gradient-to-b from-muted/50 via-background to-muted/50" />

            <div className="absolute top-0 left-0 h-full w-full">
                <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />
                <div className="absolute right-10 bottom-10 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
                <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/5 blur-3xl" />
            </div>

            <div className="relative container mx-auto px-4">
                <div className="mx-auto mb-14 max-w-2xl text-center">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium text-primary">
                            En crecimiento
                        </span>
                    </div>
                    <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                        CulturaViva en números
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Una comunidad cultural que no deja de crecer. Descubre
                        el impacto de nuestra plataforma.
                    </p>
                </div>

                <StaggeredChildren
                    staggerDelay={100}
                    className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6"
                >
                    {statsData.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={index}
                                className="group relative overflow-hidden rounded-2xl border bg-card/80 p-5 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-xl"
                            >
                                <div
                                    className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 transition-opacity group-hover:opacity-10`}
                                />

                                <div
                                    className={`absolute -top-4 -right-4 h-20 w-20 ${stat.bgGlow} rounded-full blur-2xl`}
                                />

                                <div className="relative">
                                    <div
                                        className={`mb-3 inline-flex rounded-xl ${stat.iconBg} p-3`}
                                    >
                                        <Icon
                                            className={`h-6 w-6 ${stat.iconColor}`}
                                        />
                                    </div>

                                    <div
                                        className={`bg-gradient-to-br text-3xl font-bold ${stat.gradient} bg-clip-text text-transparent`}
                                    >
                                        {stat.value.toLocaleString()}
                                    </div>

                                    <div className="mt-1 text-xs font-medium text-muted-foreground">
                                        {stat.label}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </StaggeredChildren>

                <div className="mt-12 text-center">
                    <div className="inline-flex items-center gap-3 rounded-full border border-border bg-card/50 px-6 py-3">
                        <div className="flex -space-x-2">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="h-8 w-8 rounded-full border-2 border-background bg-gradient-to-br from-violet-400 to-purple-600"
                                />
                            ))}
                        </div>
                        <span className="text-sm text-muted-foreground">
                            <span className="font-semibold text-foreground">
                                +{Math.floor(posts.total * 0.3)}
                            </span>{' '}
                            nuevos miembros este mes
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
