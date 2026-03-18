import type { User } from './auth';

export type Category = {
    id: number;
    name: string;
    slug: string;
    color: string;
    created_at: string;
    updated_at: string;
};

export type Tag = {
    id: number;
    name: string;
    slug: string;
    created_at: string;
    updated_at: string;
};

export type Comment = {
    id: number;
    post_id: number;
    user_id: number;
    body: string;
    created_at: string;
    updated_at: string;
    user: User;
};

export type Post = {
    id: number;
    user_id: number;
    category_id: number;
    title: string;
    slug: string;
    excerpt: string;
    body: string;
    cover_image: string | null;
    status: 'draft' | 'published';
    published_at: string | null;
    created_at: string;
    updated_at: string;
    user: User;
    category: Category;
    tags: Tag[];
    comments?: Comment[];
};
