import { Link } from '@inertiajs/react';
import {
    Heart,
    Mail,
    MapPin,
    Phone,
    Twitter,
    Instagram,
    Facebook,
    Linkedin,
    Youtube,
} from 'lucide-react';

export function Footer() {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: 'Inicio', href: '/' },
        { name: 'Artículos', href: '/#posts' },
        { name: 'Sobre Nosotros', href: '/about' },
        { name: 'Contacto', href: '/contact' },
        { name: 'Categorías', href: '/categories' },
    ];

    const categories = [
        { name: 'Arte', href: '/?category=arte', color: '#8b5cf6' },
        { name: 'Música', href: '/?category=musica', color: '#ec4899' },
        { name: 'Cine', href: '/?category=cine', color: '#f97316' },
        { name: 'Literatura', href: '/?category=literatura', color: '#22c55e' },
        { name: 'Historia', href: '/?category=historia', color: '#3b82f6' },
    ];

    const legalLinks = [
        { name: 'Política de Privacidad', href: '/privacy' },
        { name: 'Términos de Servicio', href: '/terms' },
    ];

    const socialLinks = [
        { name: 'Twitter', icon: Twitter, href: '#' },
        { name: 'Instagram', icon: Instagram, href: '#' },
        { name: 'Facebook', icon: Facebook, href: '#' },
        { name: 'LinkedIn', icon: Linkedin, href: '#' },
        { name: 'YouTube', icon: Youtube, href: '#' },
    ];

    return (
        <footer className="relative overflow-hidden bg-gradient-to-b from-muted/50 to-background">
            <div className="absolute inset-0">
                <div className="absolute top-0 left-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
                <div className="absolute right-1/4 bottom-0 h-72 w-72 rounded-full bg-violet-500/5 blur-3xl" />
            </div>

            <div className="relative">
                <div className="container mx-auto px-4 pt-16 pb-8">
                    <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
                        <div className="lg:col-span-1">
                            <Link
                                href="/"
                                className="mb-4 flex items-center gap-3"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/70 shadow-lg">
                                    <span className="text-lg font-bold text-primary-foreground">
                                        CV
                                    </span>
                                </div>
                                <div>
                                    <span className="block font-bold text-foreground">
                                        CulturaViva
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        Donde la cultura cobra vida
                                    </span>
                                </div>
                            </Link>
                            <p className="mb-6 text-sm text-muted-foreground">
                                Una plataforma cultural dedicada a conectar a
                                personas apasionadas por el arte, la música, el
                                cine y la literatura.
                            </p>
                            <div className="space-y-3 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <Mail className="h-4 w-4 text-primary" />
                                    <span>hola@culturaviva.com</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4 text-primary" />
                                    <span>Ciudad de Manzanillo, Granma</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="mb-4 text-sm font-semibold tracking-wider text-foreground uppercase">
                                Enlaces rápidos
                            </h3>
                            <ul className="space-y-3">
                                {quickLinks.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-muted-foreground transition-colors hover:text-primary"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 className="mb-4 text-sm font-semibold tracking-wider text-foreground uppercase">
                                Categorías
                            </h3>
                            <ul className="space-y-3">
                                {categories.map((cat) => (
                                    <li key={cat.name}>
                                        <Link
                                            href={cat.href}
                                            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                                        >
                                            <span
                                                className="h-2 w-2 rounded-full"
                                                style={{
                                                    backgroundColor: cat.color,
                                                }}
                                            />
                                            {cat.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 className="mb-4 text-sm font-semibold tracking-wider text-foreground uppercase">
                                Síguenos
                            </h3>
                            <p className="mb-4 text-sm text-muted-foreground">
                                Mantente conectado con nosotros en redes
                                sociales.
                            </p>
                            <div className="flex gap-3">
                                {socialLinks.map((social) => {
                                    const Icon = social.icon;
                                    return (
                                        <a
                                            key={social.name}
                                            href={social.href}
                                            className="flex h-10 w-10 items-center justify-center rounded-xl border bg-card text-muted-foreground transition-all hover:scale-110 hover:border-primary hover:text-primary"
                                            aria-label={social.name}
                                        >
                                            <Icon className="h-5 w-5" />
                                        </a>
                                    );
                                })}
                            </div>

                            <div className="mt-6">
                                <h4 className="mb-3 text-sm font-semibold text-foreground">
                                    Newsletter
                                </h4>
                                <form className="flex gap-2">
                                    <input
                                        type="email"
                                        placeholder="tu@email.com"
                                        className="flex-1 rounded-lg border bg-card px-3 py-2 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                                    />
                                    <button
                                        type="submit"
                                        className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                                    >
                                        OK
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 border-t pt-8">
                        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                            <p className="text-sm text-muted-foreground">
                                © {currentYear} CulturaViva. Todos los derechos
                                reservados.
                            </p>
                            <div className="flex gap-6 text-sm text-muted-foreground">
                                {legalLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        className="transition-colors hover:text-primary"
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                        <div className="mt-4 text-center text-xs text-muted-foreground">
                            Hecho con{' '}
                            <Heart className="inline h-3 w-3 text-rose-500" />{' '}
                            en Manzanillo - Cuba
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
