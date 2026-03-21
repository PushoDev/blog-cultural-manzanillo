import { Link } from '@inertiajs/react';
import { useEffect, useState, useRef } from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';

type HeroProps = {
    title: string;
    subtitle: string;
    ctaLabel?: string;
    ctaHref?: string;
    secondaryLabel?: string;
    secondaryHref?: string;
};

export function Hero({
    title,
    subtitle,
    ctaLabel,
    ctaHref,
    secondaryLabel,
    secondaryHref,
}: HeroProps) {
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        const startTyping = () => {
            if (isPaused) {
                timeoutRef.current = setTimeout(() => {
                    setIsPaused(false);
                    if (isDeleting) {
                        setDisplayText((prev) => prev.slice(0, -1));
                    }
                }, 1500);
                return;
            }

            if (!isDeleting) {
                if (displayText.length < subtitle.length) {
                    timeoutRef.current = setTimeout(() => {
                        setDisplayText(
                            subtitle.slice(0, displayText.length + 1),
                        );
                    }, 60);
                } else {
                    timeoutRef.current = setTimeout(() => {
                        setIsPaused(true);
                    }, 2000);
                }
            } else {
                if (displayText.length > 0) {
                    timeoutRef.current = setTimeout(() => {
                        setDisplayText((prev) => prev.slice(0, -1));
                    }, 30);
                } else {
                    setIsDeleting(false);
                    timeoutRef.current = setTimeout(() => {
                        setIsPaused(true);
                    }, 500);
                }
            }
        };

        startTyping();

        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, [displayText, isDeleting, isPaused, subtitle]);

    useEffect(() => {
        if (isPaused && displayText.length === subtitle.length && !isDeleting) {
            timeoutRef.current = setTimeout(() => {
                setIsPaused(false);
                setIsDeleting(true);
            }, 2000);
        } else if (isPaused && displayText.length === 0 && isDeleting) {
            timeoutRef.current = setTimeout(() => {
                setIsPaused(false);
                setIsDeleting(false);
            }, 500);
        } else if (isPaused) {
            timeoutRef.current = setTimeout(() => {
                setIsPaused(false);
                if (isDeleting) {
                    setDisplayText((prev) => prev.slice(0, -1));
                }
            }, 1500);
        }
    }, [isPaused, displayText, isDeleting, subtitle.length]);

    const scrollToContent = () => {
        const postsSection = document.getElementById('posts');
        if (postsSection) {
            postsSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="relative flex h-screen min-h-[600px] w-full items-center justify-center overflow-hidden">
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: "url('/imgs/poster.png')",
                }}
            />

            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

            <div className="absolute top-0 left-0 h-full w-full overflow-hidden">
                <div className="absolute -top-32 -left-32 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
                <div className="absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
            </div>

            <div className="relative z-10 container mx-auto px-4 text-center">
                <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-white">
                        Tu plataforma cultural favorita
                    </span>
                </div>

                <h1 className="mb-6 text-5xl font-bold tracking-tight text-white md:text-7xl lg:text-8xl">
                    <span className="bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent drop-shadow-2xl">
                        {title}
                    </span>
                </h1>

                <p className="mx-auto mb-10 max-w-3xl text-xl text-white/90 md:text-2xl">
                    {displayText}
                    <span className="ml-1 inline-block h-7 w-0.5 animate-pulse bg-primary align-middle" />
                </p>

                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                    {ctaLabel && ctaHref && (
                        <Link
                            href={ctaHref}
                            className="group relative inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-xl shadow-primary/30 transition-all hover:scale-105 hover:bg-primary/90 hover:shadow-2xl hover:shadow-primary/40"
                        >
                            {ctaLabel}
                            <svg
                                className="h-5 w-5 transition-transform group-hover:translate-x-1"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                                />
                            </svg>
                        </Link>
                    )}
                    {secondaryLabel && secondaryHref && (
                        <Link
                            href={secondaryHref}
                            className="group inline-flex items-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:scale-105 hover:border-white/50 hover:bg-white/20"
                        >
                            {secondaryLabel}
                            <svg
                                className="h-5 w-5 transition-transform group-hover:translate-x-1"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                                />
                            </svg>
                        </Link>
                    )}
                </div>
            </div>

            <button
                onClick={scrollToContent}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/70 transition-colors hover:text-white"
            >
                <ArrowDown className="h-8 w-8" />
            </button>

            <div className="absolute right-0 bottom-0 left-0 h-24 bg-gradient-to-t from-background to-transparent" />
        </section>
    );
}
