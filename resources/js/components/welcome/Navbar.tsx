import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import {
    Menu,
    X,
    Search,
    User,
    LogOut,
    LayoutDashboard,
    PenSquare,
    Moon,
    Sun,
    Monitor,
    Mail,
    Info,
    BookOpen,
} from 'lucide-react';
import { logout } from '@/routes';
import { useAppearance } from '@/hooks/use-appearance';
import type { User as UserType } from '@/types';

type Props = {
    canRegister?: boolean;
};

export function Navbar({ canRegister = true }: Props) {
    const { auth } = usePage().props as { auth?: { user: UserType } };
    const { appearance, updateAppearance } = useAppearance();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isThemeOpen, setIsThemeOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const themeOptions = [
        { value: 'light', label: 'Claro', icon: Sun },
        { value: 'dark', label: 'Oscuro', icon: Moon },
        { value: 'system', label: 'Sistema', icon: Monitor },
    ];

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

                        <div className="hidden items-center gap-1 lg:flex">
                            <Link
                                href="/"
                                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-white/10 ${
                                    isScrolled
                                        ? 'text-foreground hover:bg-muted'
                                        : 'text-white'
                                }`}
                            >
                                Inicio
                            </Link>
                            <Link
                                href="/#posts"
                                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-white/10 ${
                                    isScrolled
                                        ? 'text-foreground hover:bg-muted'
                                        : 'text-white'
                                }`}
                            >
                                Artículos
                            </Link>
                            <Link
                                href="/about"
                                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-white/10 ${
                                    isScrolled
                                        ? 'text-foreground hover:bg-muted'
                                        : 'text-white'
                                }`}
                            >
                                Sobre Nosotros
                            </Link>
                            <Link
                                href="/contact"
                                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-white/10 ${
                                    isScrolled
                                        ? 'text-foreground hover:bg-muted'
                                        : 'text-white'
                                }`}
                            >
                                Contacto
                            </Link>
                        </div>

                        <div className="hidden items-center gap-2 lg:flex">
                            <button
                                onClick={() => setIsSearchOpen(!isSearchOpen)}
                                className={`rounded-lg p-2.5 transition-colors hover:bg-white/10 ${
                                    isScrolled
                                        ? 'text-foreground hover:bg-muted'
                                        : 'text-white'
                                }`}
                            >
                                <Search className="h-5 w-5" />
                            </button>

                            <div className="relative">
                                <button
                                    onClick={() => setIsThemeOpen(!isThemeOpen)}
                                    className={`rounded-lg p-2.5 transition-colors hover:bg-white/10 ${
                                        isScrolled
                                            ? 'text-foreground hover:bg-muted'
                                            : 'text-white'
                                    }`}
                                >
                                    {appearance === 'dark' ? (
                                        <Moon className="h-5 w-5" />
                                    ) : appearance === 'light' ? (
                                        <Sun className="h-5 w-5" />
                                    ) : (
                                        <Monitor className="h-5 w-5" />
                                    )}
                                </button>

                                {isThemeOpen && (
                                    <div className="absolute top-full right-0 mt-2 w-40 rounded-xl border bg-background py-2 shadow-xl">
                                        <p className="px-4 py-2 text-xs font-semibold text-muted-foreground">
                                            Tema
                                        </p>
                                        {themeOptions.map((option) => {
                                            const Icon = option.icon;
                                            return (
                                                <button
                                                    key={option.value}
                                                    onClick={() => {
                                                        updateAppearance(
                                                            option.value as any,
                                                        );
                                                        setIsThemeOpen(false);
                                                    }}
                                                    className={`flex w-full items-center gap-3 px-4 py-2 text-sm transition-colors hover:bg-muted ${
                                                        appearance ===
                                                        option.value
                                                            ? 'text-primary'
                                                            : 'text-foreground'
                                                    }`}
                                                >
                                                    <Icon className="h-4 w-4" />
                                                    {option.label}
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>

                            {auth?.user ? (
                                <div className="relative ml-2">
                                    <button
                                        onClick={() =>
                                            setIsUserMenuOpen(!isUserMenuOpen)
                                        }
                                        className="flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm font-medium transition-colors hover:bg-muted/80"
                                    >
                                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-xs font-bold text-primary-foreground">
                                            {auth.user.name
                                                .charAt(0)
                                                .toUpperCase()}
                                        </div>
                                        <span className="max-w-24 truncate">
                                            {auth.user.name}
                                        </span>
                                    </button>
                                    {isUserMenuOpen && (
                                        <div className="absolute top-full right-0 mt-2 w-56 rounded-xl border bg-background py-2 shadow-xl">
                                            <div className="border-b px-4 py-3">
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
                                        className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-white/10 ${
                                            isScrolled
                                                ? 'text-foreground hover:bg-muted'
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

                {isSearchOpen && (
                    <div className="border-t bg-background/95 backdrop-blur-md">
                        <div className="container mx-auto px-4 py-4">
                            <div className="relative mx-auto max-w-2xl">
                                <Search className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Buscar artículos, categorías, autores..."
                                    autoFocus
                                    className="w-full rounded-xl border bg-card py-3 pr-4 pl-12 text-sm transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                                />
                                <button
                                    onClick={() => setIsSearchOpen(false)}
                                    className="absolute top-1/2 right-4 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </nav>

            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-40 bg-background pt-20 lg:hidden">
                    <div className="container mx-auto px-4 py-6">
                        <div className="mb-6">
                            <div className="relative">
                                <Search className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Buscar..."
                                    className="w-full rounded-xl border bg-card py-3 pr-4 pl-12 text-sm"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <Link
                                href="/"
                                className="flex items-center gap-3 rounded-xl px-4 py-3 text-lg font-medium hover:bg-muted"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <BookOpen className="h-5 w-5" />
                                Inicio
                            </Link>
                            <Link
                                href="/#posts"
                                className="flex items-center gap-3 rounded-xl px-4 py-3 text-lg font-medium hover:bg-muted"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <BookOpen className="h-5 w-5" />
                                Artículos
                            </Link>
                            <Link
                                href="/about"
                                className="flex items-center gap-3 rounded-xl px-4 py-3 text-lg font-medium hover:bg-muted"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <Info className="h-5 w-5" />
                                Sobre Nosotros
                            </Link>
                            <Link
                                href="/contact"
                                className="flex items-center gap-3 rounded-xl px-4 py-3 text-lg font-medium hover:bg-muted"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <Mail className="h-5 w-5" />
                                Contacto
                            </Link>

                            <div className="my-4 border-t" />

                            <div className="flex items-center gap-3 px-4 py-2 text-sm font-semibold text-muted-foreground">
                                <Moon className="h-4 w-4" />
                                Tema
                            </div>
                            {themeOptions.map((option) => {
                                const Icon = option.icon;
                                return (
                                    <button
                                        key={option.value}
                                        onClick={() => {
                                            updateAppearance(
                                                option.value as any,
                                            );
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className={`flex items-center gap-3 rounded-xl px-4 py-3 text-lg font-medium ${
                                            appearance === option.value
                                                ? 'bg-primary/10 text-primary'
                                                : 'hover:bg-muted'
                                        }`}
                                    >
                                        <Icon className="h-5 w-5" />
                                        {option.label}
                                    </button>
                                );
                            })}

                            <div className="my-4 border-t" />

                            {auth?.user ? (
                                <>
                                    <div className="flex items-center gap-3 px-4 py-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-lg font-bold text-primary-foreground">
                                            {auth.user.name
                                                .charAt(0)
                                                .toUpperCase()}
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
                                        className="flex items-center gap-2 rounded-xl px-4 py-3 font-medium hover:bg-muted"
                                        onClick={() =>
                                            setIsMobileMenuOpen(false)
                                        }
                                    >
                                        <LayoutDashboard className="h-5 w-5" />
                                        Dashboard
                                    </Link>
                                    <Link
                                        href="/posts/create"
                                        className="flex items-center gap-2 rounded-xl px-4 py-3 font-medium hover:bg-muted"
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
                                        className="flex items-center gap-2 rounded-xl px-4 py-3 font-medium text-destructive hover:bg-muted"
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
                                        className="rounded-xl px-4 py-3 text-lg font-medium hover:bg-muted"
                                        onClick={() =>
                                            setIsMobileMenuOpen(false)
                                        }
                                    >
                                        Iniciar sesión
                                    </Link>
                                    {canRegister && (
                                        <Link
                                            href="/register"
                                            className="rounded-xl bg-primary px-4 py-3 text-center font-medium text-primary-foreground"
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
