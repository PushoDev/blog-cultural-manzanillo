import { Head, usePage } from '@inertiajs/react';
import { useState } from 'react';
import {
    Mail,
    MapPin,
    Phone,
    Clock,
    Send,
    CheckCircle,
    MessageCircle,
} from 'lucide-react';
import { Navbar } from '@/components/welcome/Navbar';
import { BackToTop } from '@/components/welcome/BackToTop';
import type { User as UserType } from '@/types';

export default function Contact() {
    const { auth } = usePage().props as { auth?: { user: UserType } };
    const [formData, setFormData] = useState({
        name: auth?.user?.name || '',
        email: auth?.user?.email || '',
        subject: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrors({});

        try {
            const response = await fetch('/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN':
                        document
                            .querySelector('meta[name="csrf-token"]')
                            ?.getAttribute('content') || '',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setIsSubmitted(true);
                setFormData({
                    name: auth?.user?.name || '',
                    email: auth?.user?.email || '',
                    subject: '',
                    message: '',
                });
            }
        } catch (error) {
            setErrors({
                submit: 'Hubo un error al enviar el mensaje. Intenta de nuevo.',
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const contactInfo = [
        {
            icon: Mail,
            title: 'Correo electrónico',
            value: 'hola@culturaviva.com',
            link: 'mailto:hola@culturaviva.com',
            color: 'text-violet-500',
            bgColor: 'bg-violet-500/10',
        },
        {
            icon: MapPin,
            title: 'Ubicación',
            value: 'Ciudad de Manzanillo, Granma, Cuba',
            link: null,
            color: 'text-emerald-500',
            bgColor: 'bg-emerald-500/10',
        },
        {
            icon: Phone,
            title: 'Teléfono',
            value: '+52 55 1234 5678',
            link: 'tel:+525512345678',
            color: 'text-orange-500',
            bgColor: 'bg-orange-500/10',
        },
        {
            icon: Clock,
            title: 'Horario',
            value: 'Lun - Vie: 9:00 - 18:00',
            link: null,
            color: 'text-rose-500',
            bgColor: 'bg-rose-500/10',
        },
    ];

    const faqs = [
        {
            question: '¿Cómo puedo colaborar con CulturaViva?',
            answer: 'Puedes enviar un correo con tu propuesta de colaboración. Estamos abiertos a escritores, artistas, curadores y cualquier persona interesada en contribuir con contenido cultural de calidad.',
        },
        {
            question: '¿CulturaViva acepta publicaciones de invitados?',
            answer: 'Sí, aceptamos artículos de invitados que cumplan con nuestros estándares de calidad y se alineen con nuestra misión cultural.',
        },
        {
            question: '¿Cómo puedo reportar un problema técnico?',
            answer: 'Si encuentras algún bug o problema en la plataforma, por favor envianos un correo describiendo el issue con la mayor detalle posible.',
        },
    ];

    if (isSubmitted) {
        return (
            <>
                <Head title="Contacto - CulturaViva" />
                <div className="min-h-screen bg-background">
                    <Navbar />
                    <div className="pt-24 pb-20">
                        <div className="container mx-auto px-4 text-center">
                            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10">
                                <CheckCircle className="h-10 w-10 text-emerald-500" />
                            </div>
                            <h1 className="mb-4 text-3xl font-bold text-foreground">
                                ¡Mensaje enviado!
                            </h1>
                            <p className="mx-auto mb-8 max-w-md text-muted-foreground">
                                Gracias por contactarnos. Responderemos tu
                                mensaje lo antes posible, generalmente dentro de
                                24-48 horas.
                            </p>
                            <button
                                onClick={() => setIsSubmitted(false)}
                                className="rounded-full border-2 border-primary px-8 py-3 font-semibold text-primary transition-all hover:bg-primary/10"
                            >
                                Enviar otro mensaje
                            </button>
                        </div>
                    </div>
                    <BackToTop />
                </div>
            </>
        );
    }

    return (
        <>
            <Head title="Contacto - CulturaViva" />
            <div className="min-h-screen bg-background">
                <Navbar />
                <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-primary/5 to-background pt-24 pb-20">
                    <div className="absolute inset-0">
                        <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
                        <div className="absolute right-10 bottom-20 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
                    </div>

                    <div className="relative container mx-auto px-4 text-center">
                        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5">
                            <MessageCircle className="h-4 w-4 text-primary" />
                            <span className="text-sm font-medium text-primary">
                                Contacto
                            </span>
                        </div>

                        <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-6xl">
                            ¿Tienes algo que{' '}
                            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                                decirnos?
                            </span>
                        </h1>

                        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                            Nos encantaría escucharte. Ya sea que tengas una
                            pregunta, sugerencia o simplemente quieras saludar,
                            estamos aquí para ti.
                        </p>
                    </div>
                </div>

                <section className="py-20">
                    <div className="container mx-auto px-4">
                        <div className="grid gap-12 lg:grid-cols-2">
                            <div>
                                <h2 className="mb-8 text-2xl font-bold text-foreground">
                                    Envíanos un mensaje
                                </h2>

                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-6"
                                >
                                    <div className="grid gap-6 md:grid-cols-2">
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-foreground">
                                                Nombre
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.name}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        name: e.target.value,
                                                    })
                                                }
                                                className="w-full rounded-xl border bg-card px-4 py-3 text-sm transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                                                placeholder="Tu nombre"
                                            />
                                        </div>
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-foreground">
                                                Correo electrónico
                                            </label>
                                            <input
                                                type="email"
                                                required
                                                value={formData.email}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        email: e.target.value,
                                                    })
                                                }
                                                className="w-full rounded-xl border bg-card px-4 py-3 text-sm transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                                                placeholder="tu@email.com"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-foreground">
                                            Asunto
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.subject}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    subject: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-xl border bg-card px-4 py-3 text-sm transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                                            placeholder="¿Sobre qué quieres hablarnos?"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-foreground">
                                            Mensaje
                                        </label>
                                        <textarea
                                            required
                                            rows={6}
                                            value={formData.message}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    message: e.target.value,
                                                })
                                            }
                                            className="w-full resize-none rounded-xl border bg-card px-4 py-3 text-sm transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                                            placeholder="Cuéntanos más detalles..."
                                        />
                                    </div>

                                    {errors.submit && (
                                        <p className="text-sm text-destructive">
                                            {errors.submit}
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl disabled:opacity-50 disabled:hover:scale-100"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                                                Enviando...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="h-5 w-5" />
                                                Enviar mensaje
                                            </>
                                        )}
                                    </button>
                                </form>
                            </div>

                            <div>
                                <h2 className="mb-8 text-2xl font-bold text-foreground">
                                    Información de contacto
                                </h2>

                                <div className="mb-8 space-y-4">
                                    {contactInfo.map((info, index) => {
                                        const Icon = info.icon;
                                        return (
                                            <div
                                                key={index}
                                                className="flex items-center gap-4 rounded-xl border bg-card p-4"
                                            >
                                                <div
                                                    className={`rounded-xl ${info.bgColor} p-3`}
                                                >
                                                    <Icon
                                                        className={`h-6 w-6 ${info.color}`}
                                                    />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-muted-foreground">
                                                        {info.title}
                                                    </p>
                                                    {info.link ? (
                                                        <a
                                                            href={info.link}
                                                            className="font-medium text-foreground hover:text-primary"
                                                        >
                                                            {info.value}
                                                        </a>
                                                    ) : (
                                                        <p className="font-medium text-foreground">
                                                            {info.value}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div>
                                    <h3 className="mb-4 text-lg font-bold text-foreground">
                                        Preguntas frecuentes
                                    </h3>
                                    <div className="space-y-4">
                                        {faqs.map((faq, index) => (
                                            <div
                                                key={index}
                                                className="rounded-xl border bg-card p-4"
                                            >
                                                <h4 className="mb-2 font-medium text-foreground">
                                                    {faq.question}
                                                </h4>
                                                <p className="text-sm text-muted-foreground">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-muted/30 py-16">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="mb-4 text-2xl font-bold text-foreground">
                            También puedes encontrarnos en redes sociales
                        </h2>
                        <p className="mb-6 text-muted-foreground">
                            Síguenos para estar al tanto de las últimas
                            novedades culturales
                        </p>
                        <div className="flex justify-center gap-4">
                            {[
                                'Twitter',
                                'Instagram',
                                'Facebook',
                                'LinkedIn',
                            ].map((social) => (
                                <button
                                    key={social}
                                    className="rounded-xl border bg-card px-6 py-3 font-medium text-foreground transition-all hover:border-primary hover:text-primary"
                                >
                                    {social}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>
            </div>

            <BackToTop />
        </>
    );
}
