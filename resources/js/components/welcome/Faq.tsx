import { useState } from 'react';
import {
    HelpCircle,
    ChevronDown,
    MessageCircle,
    Shield,
    Palette,
    Users,
    BookOpen,
} from 'lucide-react';

type FaqItem = {
    question: string;
    answer: string;
    icon: React.ElementType;
    color: string;
    bgColor: string;
    borderColor: string;
};

const faqs: FaqItem[] = [
    {
        question: '¿Necesito una cuenta para crear posts?',
        answer: 'Sí, necesitas registrarte e iniciar sesión para poder crear, editar o eliminar tus posts. El registro es gratuito y solo toma unos segundos. Una vez registrado, tendrás acceso completo a todas las funcionalidades de la plataforma.',
        icon: Users,
        color: 'text-violet-600',
        bgColor: 'bg-violet-500/10',
        borderColor: 'border-violet-500/30',
    },
    {
        question: '¿Puedo editar un post después de publicarlo?',
        answer: '¡Por supuesto! Puedes editar cualquiera de tus posts en cualquier momento. Solo ve a tu Dashboard, selecciona "Mis Posts" y haz clic en el botón de editar del post que quieras actualizar. También puedes eliminar posts si lo deseas.',
        icon: Palette,
        color: 'text-emerald-600',
        bgColor: 'bg-emerald-500/10',
        borderColor: 'border-emerald-500/30',
    },
    {
        question: '¿Cómo se organizan los posts por categorías?',
        answer: 'Cada post se asigna a una categoría al momento de crearlo (Arte, Música, Cine, Literatura, Historia, etc.). Puedes explorar y filtrar el contenido desde la sección de categorías o usando los filtros en la página principal.',
        icon: BookOpen,
        color: 'text-orange-600',
        bgColor: 'bg-orange-500/10',
        borderColor: 'border-orange-500/30',
    },
    {
        question: '¿Cómo funcionan los comentarios?',
        answer: 'Los comentarios te permiten interacturar con otros usuarios y discutir sobre el contenido publicado. Para comentar necesitas estar registrado. Puedes eliminar tus propios comentarios en cualquier momento.',
        icon: MessageCircle,
        color: 'text-rose-600',
        bgColor: 'bg-rose-500/10',
        borderColor: 'border-rose-500/30',
    },
    {
        question: '¿Es seguro mi contenido en CulturaViva?',
        answer: 'Absolutamente. Tu contenido es tuyo y lo bleibt tuyo. No compartimos tu información personal ni tu contenido con terceros. Utilizamos las mejores prácticas de seguridad para proteger tu cuenta y tus datos.',
        icon: Shield,
        color: 'text-blue-600',
        bgColor: 'bg-blue-500/10',
        borderColor: 'border-blue-500/30',
    },
    {
        question: '¿Puedo usar imágenes en mis posts?',
        answer: 'Sí, puedes agregar una imagen de portada a cada post. Esto ayuda a que tu contenido sea más atractivo y visible. Las imágenes deben ser propias o tener los permisos correspondientes.',
        icon: HelpCircle,
        color: 'text-amber-600',
        bgColor: 'bg-amber-500/10',
        borderColor: 'border-amber-500/30',
    },
];

export function Faq() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="relative overflow-hidden py-24">
            <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-background to-muted/30" />

            <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
            <div className="absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

            <div className="relative container mx-auto px-4">
                <div className="mx-auto mb-16 max-w-2xl text-center">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5">
                        <HelpCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium text-primary">
                            Ayuda
                        </span>
                    </div>
                    <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                        Preguntas frecuentes
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Resolvemos tus dudas para que puedas disfrutar de
                        CulturaViva al máximo.
                    </p>
                </div>

                <div className="mx-auto max-w-3xl">
                    <div className="space-y-4">
                        {faqs.map((faq, index) => {
                            const Icon = faq.icon;
                            const isOpen = openIndex === index;

                            return (
                                <div
                                    key={index}
                                    className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                                        isOpen
                                            ? `${faq.borderColor} bg-card shadow-lg`
                                            : 'border-border bg-card/60 hover:bg-card/80'
                                    }`}
                                >
                                    <button
                                        onClick={() => toggleFaq(index)}
                                        className="flex w-full items-center gap-4 p-6 text-left"
                                    >
                                        <div
                                            className={`shrink-0 rounded-xl ${faq.bgColor} p-3`}
                                        >
                                            <Icon
                                                className={`h-6 w-6 ${faq.color}`}
                                            />
                                        </div>

                                        <div className="flex-1">
                                            <h3 className="pr-4 text-lg font-semibold text-foreground">
                                                {faq.question}
                                            </h3>
                                        </div>

                                        <ChevronDown
                                            className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
                                                isOpen ? 'rotate-180' : ''
                                            }`}
                                        />
                                    </button>

                                    <div
                                        className={`overflow-hidden transition-all duration-300 ${
                                            isOpen ? 'max-h-96' : 'max-h-0'
                                        }`}
                                    >
                                        <div className="px-6 pb-6 pl-24">
                                            <p className="leading-relaxed text-muted-foreground">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-12 rounded-3xl border bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5 p-8 text-center">
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                            <MessageCircle className="h-7 w-7 text-primary" />
                        </div>
                        <h3 className="mb-2 text-xl font-bold text-foreground">
                            ¿Tienes más preguntas?
                        </h3>
                        <p className="mb-6 text-muted-foreground">
                            Estamos aquí para ayudarte. Contáctanos y te
                            responderemos lo antes posible.
                        </p>
                        <a
                            href="mailto:soporte@culturaviva.com"
                            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-lg transition-all hover:scale-105 hover:shadow-xl"
                        >
                            <MessageCircle className="h-5 w-5" />
                            Contactar soporte
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
