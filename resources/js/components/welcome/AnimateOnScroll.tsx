import { useEffect, useRef, useState, type ReactNode } from 'react';

interface AnimateOnScrollProps {
    children: ReactNode;
    className?: string;
    animation?: 'fadeUp' | 'fadeIn' | 'slideLeft' | 'slideRight' | 'scaleUp';
    delay?: number;
    threshold?: number;
}

export function AnimateOnScroll({
    children,
    className = '',
    animation = 'fadeUp',
    delay = 0,
    threshold = 0.1,
}: AnimateOnScrollProps) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold },
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [threshold]);

    const animations = {
        fadeUp: 'opacity-0 translate-y-8',
        fadeIn: 'opacity-0',
        slideLeft: 'opacity-0 -translate-x-12',
        slideRight: 'opacity-0 translate-x-12',
        scaleUp: 'opacity-0 scale-95',
    };

    const visibleAnimations = {
        fadeUp: 'opacity-100 translate-y-0',
        fadeIn: 'opacity-100',
        slideLeft: 'opacity-100 translate-x-0',
        slideRight: 'opacity-100 translate-x-0',
        scaleUp: 'opacity-100 scale-100',
    };

    return (
        <div
            ref={ref}
            className={`transition-all duration-700 ease-out ${className} ${
                isVisible ? visibleAnimations[animation] : animations[animation]
            }`}
            style={{
                transitionDelay: isVisible ? `${delay}ms` : '0ms',
            }}
        >
            {children}
        </div>
    );
}

interface StaggeredChildrenProps {
    children: ReactNode;
    className?: string;
    staggerDelay?: number;
    animation?: 'fadeUp' | 'fadeIn' | 'scaleUp';
}

export function StaggeredChildren({
    children,
    className = '',
    staggerDelay = 100,
    animation = 'fadeUp',
}: StaggeredChildrenProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 },
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const childArray = Array.isArray(children) ? children : [children];

    return (
        <div ref={containerRef} className={className}>
            {childArray.map((child, index) => {
                const animations = {
                    fadeUp: 'opacity-0 translate-y-4',
                    fadeIn: 'opacity-0',
                    scaleUp: 'opacity-0 scale-95',
                };

                const visibleAnimations = {
                    fadeUp: 'opacity-100 translate-y-0',
                    fadeIn: 'opacity-100',
                    scaleUp: 'opacity-100 scale-100',
                };

                return (
                    <div
                        key={index}
                        className={`transition-all duration-500 ease-out ${
                            isVisible
                                ? visibleAnimations[animation]
                                : animations[animation]
                        }`}
                        style={{
                            transitionDelay: isVisible
                                ? `${index * staggerDelay}ms`
                                : '0ms',
                        }}
                    >
                        {child}
                    </div>
                );
            })}
        </div>
    );
}
