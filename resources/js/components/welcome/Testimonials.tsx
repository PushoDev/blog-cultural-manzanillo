import { useState, useEffect } from 'react';
import {
    ChevronLeft,
    ChevronRight,
    Star,
    Heart,
    Sparkles,
    Quote,
} from 'lucide-react';

const testimonials = [
    {
        quote: 'CulturaViva me ayudó a encontrar nuevas voces y compartir mis experiencias con una comunidad apasionada. La calidad del contenido es increíble.',
        author: 'María García',
        role: 'Escritora',
        avatar: 'from-rose-400 to-pink-600',
        bgGlow: 'bg-rose-500/20',
        borderColor: 'border-rose-500/30',
        badgeBg: 'bg-rose-500/10 text-rose-600',
        rating: 5,
    },
    {
        quote: 'Es un espacio increíble para inspirarse y descubrir contenido cultural desde cualquier rincón. He aprendido tanto aquí.',
        author: 'Carlos Mendoza',
        role: 'Artista visual',
        avatar: 'from-violet-400 to-purple-600',
        bgGlow: 'bg-violet-500/20',
        borderColor: 'border-violet-500/30',
        badgeBg: 'bg-violet-500/10 text-violet-600',
        rating: 5,
    },
    {
        quote: 'Subir mi primer post fue súper fácil y recibí comentarios muy valiosos. Me sentí bienvenida desde el primer día.',
        author: 'Ana López',
        role: 'Estudiante de arte',
        avatar: 'from-emerald-400 to-teal-600',
        bgGlow: 'bg-emerald-500/20',
        borderColor: 'border-emerald-500/30',
        badgeBg: 'bg-emerald-500/10 text-emerald-600',
        rating: 5,
    },
    {
        quote: 'Como curador cultural, encontré aquí un espacio perfecto para compartir mis descubrimientos con personas que realmente valoran el arte.',
        author: 'Roberto Sánchez',
        role: 'Curador cultural',
        avatar: 'from-orange-400 to-amber-600',
        bgGlow: 'bg-orange-500/20',
        borderColor: 'border-orange-500/30',
        badgeBg: 'bg-orange-500/10 text-orange-600',
        rating: 5,
    },
    {
        quote: 'La comunidad de CulturaViva es única. Cada día descubro algo nuevo que me inspira a seguir creando.',
        author: 'Elena Torres',
        role: 'Músico independiente',
        avatar: 'from-blue-400 to-indigo-600',
        bgGlow: 'bg-blue-500/20',
        borderColor: 'border-blue-500/30',
        badgeBg: 'bg-blue-500/10 text-blue-600',
        rating: 5,
    },
];

export function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [isPaused]);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) =>
            prev === 0 ? testimonials.length - 1 : prev - 1,
        );
    };

    const currentTestimonial = testimonials[currentIndex];

    return (
        <section className="relative overflow-hidden py-24">
            <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-background to-muted/30" />

            <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-rose-500/10 blur-3xl" />
            <div className="absolute right-20 bottom-20 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />

            <div className="relative container mx-auto px-4">
                <div className="mx-auto mb-16 max-w-2xl text-center">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5">
                        <Heart className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium text-primary">
                            Testimonios
                        </span>
                    </div>
                    <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                        Lo que dice nuestra comunidad
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Historias reales de personas que encontraron su espacio
                        en CulturaViva.
                    </p>
                </div>

                <div className="mx-auto max-w-4xl">
                    <div
                        className="relative"
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        <div
                            className={`relative overflow-hidden rounded-3xl border ${currentTestimonial.borderColor} bg-card/80 p-8 backdrop-blur-sm md:p-12`}
                        >
                            <div
                                className={`absolute -top-10 -right-10 h-40 w-40 ${currentTestimonial.bgGlow} rounded-full blur-3xl`}
                            />
                            <div
                                className={`absolute -bottom-10 -left-10 h-32 w-32 ${currentTestimonial.bgGlow} rounded-full blur-3xl`}
                            />

                            <div className="relative">
                                <div className="mb-8 flex justify-center">
                                    <div className="rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 p-4">
                                        <Quote className="h-10 w-10 text-primary" />
                                    </div>
                                </div>

                                <blockquote className="mb-8 text-center text-xl leading-relaxed font-medium text-foreground md:text-2xl">
                                    "{currentTestimonial.quote}"
                                </blockquote>

                                <div className="mb-6 flex items-center justify-center gap-1">
                                    {Array.from({
                                        length: currentTestimonial.rating,
                                    }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className="h-5 w-5 fill-amber-400 text-amber-400"
                                        />
                                    ))}
                                </div>

                                <div className="flex flex-col items-center">
                                    <div
                                        className={`mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${currentTestimonial.avatar} text-xl font-bold text-white shadow-lg`}
                                    >
                                        {currentTestimonial.author
                                            .split(' ')
                                            .map((n) => n[0])
                                            .join('')}
                                    </div>
                                    <div className="text-lg font-bold text-foreground">
                                        {currentTestimonial.author}
                                    </div>
                                    <span
                                        className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ${currentTestimonial.badgeBg}`}
                                    >
                                        <Sparkles className="h-3.5 w-3.5" />
                                        {currentTestimonial.role}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex items-center justify-center gap-4">
                            <button
                                onClick={prevSlide}
                                className="rounded-full border bg-card p-3 transition-all hover:scale-110 hover:shadow-lg"
                            >
                                <ChevronLeft className="h-6 w-6" />
                            </button>

                            <div className="flex gap-2">
                                {testimonials.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentIndex(index)}
                                        className={`h-2 rounded-full transition-all ${
                                            index === currentIndex
                                                ? 'w-8 bg-primary'
                                                : 'w-2 bg-muted-foreground/30'
                                        }`}
                                    />
                                ))}
                            </div>

                            <button
                                onClick={nextSlide}
                                className="rounded-full border bg-card p-3 transition-all hover:scale-110 hover:shadow-lg"
                            >
                                <ChevronRight className="h-6 w-6" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
                    {testimonials.slice(0, 4).map((t, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`group relative overflow-hidden rounded-2xl border p-4 transition-all hover:scale-[1.02] ${
                                index === currentIndex
                                    ? `${t.borderColor} bg-card`
                                    : 'border-border bg-card/50 hover:bg-card'
                            }`}
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${t.avatar} text-sm font-bold text-white`}
                                >
                                    {t.author
                                        .split(' ')
                                        .map((n) => n[0])
                                        .join('')}
                                </div>
                                <div className="min-w-0 flex-1 text-left">
                                    <div className="truncate text-sm font-medium text-foreground">
                                        {t.author}
                                    </div>
                                    <div className="truncate text-xs text-muted-foreground">
                                        {t.role}
                                    </div>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
