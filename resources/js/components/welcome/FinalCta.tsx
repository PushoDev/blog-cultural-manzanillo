import { Link } from '@inertiajs/react';

type Props = {
    isLoggedIn: boolean;
};

export function FinalCta({ isLoggedIn }: Props) {
    return (
        <section className="bg-primary py-16">
            <div className="container mx-auto px-4 text-center text-white">
                <h2 className="text-3xl font-bold">
                    {isLoggedIn
                        ? '¿Listo para compartir tu próximo artículo?'
                        : 'Únete a la comunidad de CulturaViva'}
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-base text-primary-foreground/80">
                    {isLoggedIn
                        ? 'Crea posts, organiza categorías y haz crecer tu audiencia cultural.'
                        : 'Regístrate gratis y comienza a crear y leer contenido cultural de calidad.'}
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <Link
                        href={isLoggedIn ? '/posts/create' : '/register'}
                        className="rounded-full bg-background px-8 py-3 text-sm font-semibold text-primary shadow-sm transition-colors hover:bg-white/90"
                    >
                        {isLoggedIn ? 'Crear nuevo post' : 'Crear una cuenta'}
                    </Link>
                    <Link
                        href={isLoggedIn ? '/posts' : '/login'}
                        className="rounded-full border border-white/30 px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                        {isLoggedIn ? 'Ver mis posts' : 'Iniciar sesión'}
                    </Link>
                </div>
            </div>
        </section>
    );
}
