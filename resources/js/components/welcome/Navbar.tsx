import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import {
    Menu,
    X,
    Search,
    ChevronDown,
    User,
    LogOut,
    LayoutDashboard,
    PenSquare,
} from 'lucide-react';
import { logout } from '@/routes';
import type { User as UserType } from '@/types';

type Props = {
    auth?: {
        user: UserType;
    };
    canRegister?: boolean;
};

export function Navbar({ auth, canRegister = true }: Props) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <nav
                className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
                    isScrolled
                        ? 'bg-background/95 shadow-md backdrop-blur-md'
                        : 'bg-transparent'
                }`}
            >
                <div className="container mx-auto px-4">
                    <div className="flex h-16 items-center justify-between">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/70 shadow-lg">
                                <span className="text-lg font-bold text-primary-foreground">
                                    CV
                                </span>
                            </div>
                            <div className="flex flex-col">
                                <span
                                    className={`font-bold transition-colors ${
                                        isScrolled
                                            ? 'text-foreground'
                                            : 'text-white'
                                    }`}
                                >
                                    CulturaViva
                                </span>
                                <span
                                    className={`text-xs transition-colors ${
                                        isScrolled
                                            ? 'text-muted-foreground'
                                            : 'text-white/70'
                                    }`}
                                >
                                    Donde la cultura cobra vida
                                </span>
                            </div>
                        </Link>

                        <div className="hidden items-center gap-8 lg:flex">
                            <Link
                                href="/"
                                className={`text-sm font-medium transition-colors hover:text-primary ${
                                    isScrolled
                                        ? 'text-foreground'
                                        : 'text-white'
                                }`}
                            >
                                Inicio
                            </Link>
                            <Link
                                href="/categories"
                                className={`text-sm font-medium transition-colors hover:text-primary ${
                                    isScrolled
                                        ? 'text-foreground'
                                        : 'text-white'
                                }`}
                            >
                                Categorías
                            </Link>
                            <div
                                className={`group relative ${
                                    isScrolled
                                        ? 'text-foreground'
                                        : 'text-white'
                                }`}
                            >
                                <button className="flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary">
                                    Explorar
                                    <ChevronDown className="h-4 w-4" />
                                </button>
                                <div className="pointer-events-none absolute top-full left-0 mt-2 w-48 rounded-lg border bg-background py-2 opacity-0 shadow-lg transition-opacity group-hover:pointer-events-auto group-hover:opacity-100">
                                    <Link
                                        href="/#posts"
                                        className="block px-4 py-2 text-sm hover:bg-muted"
                                    >
                                        Últimos posts
                                    </Link>
                                    <Link
                                        href="/categories"
                                        className="block px-4 py-2 text-sm hover:bg-muted"
                                    >
                                        Todas las categorías
                                    </Link>
                                </div>
                            </div>
                            <button
                                className={`rounded-full p-2 transition-colors hover:bg-muted ${
                                    isScrolled
                                        ? 'text-foreground'
                                        : 'text-white'
                                }`}
                            >
                                <Search className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="hidden items-center gap-4 lg:flex">
                            {auth?.user ? (
                                <div className="relative">
                                    <button
                                        onClick={() =>
                                            setIsUserMenuOpen(!isUserMenuOpen)
                                        }
                                        className="flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm font-medium transition-colors hover:bg-muted/80"
                                    >
                                        <User className="h-4 w-4" />
                                        {auth.user.name}
                                        <ChevronDown className="h-4 w-4" />
                                    </button>
                                    {isUserMenuOpen && (
                                        <div className="absolute top-full right-0 mt-2 w-56 rounded-lg border bg-background py-2 shadow-lg">
                                            <div className="border-b px-4 py-2">
                                                <p className="font-medium">
                                                    {auth.user.name}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {auth.user.email}
                                                </p>
                                            </div>
                                            <Link
                                                href="/dashboard"
                                                className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-muted"
                                            >
                                                <LayoutDashboard className="h-4 w-4" />
                                                Dashboard
                                            </Link>
                                            <Link
                                                href="/posts/create"
                                                className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-muted"
                                            >
                                                <PenSquare className="h-4 w-4" />
                                                Crear post
                                            </Link>
                                            <div className="border-t" />
                                            <Link
                                                href={logout()}
                                                method="post"
                                                as="button"
                                                className="flex w-full items-center gap-2 px-4 py-2 text-sm text-destructive hover:bg-muted"
                                            >
                                                <LogOut className="h-4 w-4" />
                                                Cerrar sesión
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className={`text-sm font-medium transition-colors hover:text-primary ${
                                            isScrolled
                                                ? 'text-foreground'
                                                : 'text-white'
                                        }`}
                                    >
                                        Iniciar sesión
                                    </Link>
                                    {canRegister && (
                                        <Link
                                            href="/register"
                                            className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground shadow-lg transition-all hover:scale-105 hover:bg-primary/90"
                                        >
                                            Registrarse
                                        </Link>
                                    )}
                                </>
                            )}
                        </div>

                        <button
                            onClick={() =>
                                setIsMobileMenuOpen(!isMobileMenuOpen)
                            }
                            className={`rounded-lg p-2 transition-colors lg:hidden ${
                                isScrolled
                                    ? 'text-foreground hover:bg-muted'
                                    : 'text-white hover:bg-white/10'
                            }`}
                        >
                            {isMobileMenuOpen ? (
                                <X className="h-6 w-6" />
                            ) : (
                                <Menu className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>
            </nav>

            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-40 bg-background pt-16 lg:hidden">
                    <div className="container mx-auto px-4 py-6">
                        <div className="flex flex-col gap-4">
                            <Link
                                href="/"
                                className="rounded-lg px-4 py-3 text-lg font-medium hover:bg-muted"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Inicio
                            </Link>
                            <Link
                                href="/categories"
                                className="rounded-lg px-4 py-3 text-lg font-medium hover:bg-muted"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Categorías
                            </Link>
                            <Link
                                href="/#posts"
                                className="rounded-lg px-4 py-3 text-lg font-medium hover:bg-muted"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Últimos posts
                            </Link>

                            <div className="my-4 border-t" />

                            {auth?.user ? (
                                <>
                                    <div className="flex items-center gap-3 px-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                            <User className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <p className="font-medium">
                                                {auth.user.name}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {auth.user.email}
                                            </p>
                                        </div>
                                    </div>
                                    <Link
                                        href="/dashboard"
                                        className="flex items-center gap-2 rounded-lg px-4 py-3 font-medium hover:bg-muted"
                                        onClick={() =>
                                            setIsMobileMenuOpen(false)
                                        }
                                    >
                                        <LayoutDashboard className="h-5 w-5" />
                                        Dashboard
                                    </Link>
                                    <Link
                                        href="/posts/create"
                                        className="flex items-center gap-2 rounded-lg px-4 py-3 font-medium hover:bg-muted"
                                        onClick={() =>
                                            setIsMobileMenuOpen(false)
                                        }
                                    >
                                        <PenSquare className="h-5 w-5" />
                                        Crear post
                                    </Link>
                                    <Link
                                        href={logout()}
                                        method="post"
                                        as="button"
                                        className="flex items-center gap-2 rounded-lg px-4 py-3 font-medium text-destructive hover:bg-muted"
                                        onClick={() =>
                                            setIsMobileMenuOpen(false)
                                        }
                                    >
                                        <LogOut className="h-5 w-5" />
                                        Cerrar sesión
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="rounded-lg px-4 py-3 text-lg font-medium hover:bg-muted"
                                        onClick={() =>
                                            setIsMobileMenuOpen(false)
                                        }
                                    >
                                        Iniciar sesión
                                    </Link>
                                    {canRegister && (
                                        <Link
                                            href="/register"
                                            className="rounded-lg bg-primary px-4 py-3 text-center font-medium text-primary-foreground"
                                            onClick={() =>
                                                setIsMobileMenuOpen(false)
                                            }
                                        >
                                            Registrarse
                                        </Link>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
