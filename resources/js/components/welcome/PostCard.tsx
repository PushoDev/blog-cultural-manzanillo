import { Link } from '@inertiajs/react';
import {
    Clock,
    User,
    Calendar,
    Heart,
    MessageCircle,
    ArrowRight,
} from 'lucide-react';
import type { Category, Post, User as UserType } from '@/types';

type PostWithRelations = Post & {
    category: Category;
    user: UserType;
};

type Props = {
    post: PostWithRelations;
};

function formatDate(dateString: string | null): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleDateString('es-ES', { month: 'short' });
    return `${day} ${month.charAt(0).toUpperCase() + month.slice(1)}`;
}

function calculateReadingTime(body: string): number {
    const wordsPerMinute = 200;
    const words = body.replace(/<[^>]*>/g, '').split(/\s+/).length;
    return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export function PostCard({ post }: Props) {
    return (
        <Link href={`/posts/${post.slug}`} className="group block">
            <article className="relative h-full overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                        src={
                            post.cover_image ||
                            `https://picsum.photos/seed/${post.slug}/800/600`
                        }
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                    <div
                        className="absolute top-4 left-4 rounded-xl px-3 py-1.5 text-xs font-semibold text-white shadow-lg"
                        style={{ backgroundColor: post.category.color }}
                    >
                        {post.category.name}
                    </div>

                    <div className="absolute right-4 bottom-4 left-4">
                        <h2 className="mb-2 line-clamp-2 text-xl leading-tight font-bold text-white drop-shadow-lg">
                            {post.title}
                        </h2>
                    </div>
                </div>

                <div className="p-5">
                    <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
                        {post.excerpt}
                    </p>

                    <div className="mb-4 flex flex-wrap gap-1.5">
                        {post.tags?.slice(0, 3).map((tag) => (
                            <span
                                key={tag.id}
                                className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                            >
                                #{tag.name}
                            </span>
                        ))}
                    </div>

                    <div className="flex items-center justify-between border-t pt-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-xs font-bold text-primary-foreground">
                                {post.user.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="text-xs">
                                <p className="font-medium text-foreground">
                                    {post.user.name}
                                </p>
                                <p className="flex items-center gap-1 text-muted-foreground">
                                    <Calendar className="h-3 w-3" />
                                    {formatDate(post.published_at)}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5" />
                                {calculateReadingTime(post.body)} min
                            </span>
                        </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between rounded-xl bg-muted/50 px-4 py-3">
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                                <Heart className="h-3.5 w-3.5" />
                                24
                            </span>
                            <span className="flex items-center gap-1">
                                <MessageCircle className="h-3.5 w-3.5" />8
                            </span>
                        </div>
                        <span className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                            Leer más
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                    </div>
                </div>
            </article>
        </Link>
    );
}
