Read AGENTS.md before doing anything. Follow every convention defined there.

Create a professional cultural blog on this existing Laravel 13 + React + Inertia.js 
+ TypeScript + Tailwind CSS v4 + shadcn/ui project.
Local URL: https://blog-manzanillo.test

## WHAT ALREADY EXISTS — DO NOT TOUCH
- Auth scaffold (Fortify)
- Existing layouts in resources/js/layouts/
- Existing UI components in resources/js/components/ui/
- routes/settings.php, existing auth routes
- Dashboard.tsx ← we WILL replace its content

## DATABASE MIGRATIONS (run in this exact order)
1. create_categories_table: id, name, slug, color (hex), timestamps
2. create_posts_table: id, user_id (FK), category_id (FK), title, slug,
   excerpt, body (longText), cover_image (nullable),
   status (enum: draft/published), published_at (nullable), timestamps
3. create_tags_table: id, name, slug, timestamps
4. create_post_tag_table: post_id, tag_id (pivot)
5. create_comments_table: id, post_id (FK), user_id (FK), body, timestamps

## MODELS (app/Models/)
Use PHP 8.3+ typed properties and attributes (#[Fillable], #[Hidden])
- Post: belongsTo User, belongsTo Category, belongsToMany Tags, hasMany Comments
- Category: hasMany Posts
- Tag: belongsToMany Posts
- Comment: belongsTo Post, belongsTo User

## SEEDERS
- 5 categories: Arte, Música, Cine, Literatura, Historia (each with a hex color)
- 1 user: admin@blog.com / password
- 15 published posts spread across categories with cultural lorem ipsum
- 8 tags: cultura, clásico, reseña, opinión, tendencias, historia, arte, cine

## ROUTES — routes/web.php
GET  /                      → PostController@index     (Dashboard.tsx)
GET  /posts/{slug}          → PostController@show      (Posts/Show.tsx)
GET  /categories/{slug}     → CategoryController@show  (Categories/Show.tsx)
GET  /posts/create          → PostController@create    (Posts/Create.tsx)  [auth]
POST /posts                 → PostController@store                          [auth]
GET  /posts/{id}/edit       → PostController@edit      (Posts/Edit.tsx)    [auth]
PUT  /posts/{id}            → PostController@update                        [auth]
DELETE /posts/{id}          → PostController@destroy                       [auth]
POST /posts/{post}/comments → CommentController@store                      [auth]

The existing /dashboard route must redirect to /

## PAGES (resources/js/pages/)
All pages use shadcn/ui components. Use cn() for class merging.
Use Inertia <Link> for ALL internal navigation — never <a href>.
Use type imports: import type { Post } from '@/types'

### Dashboard.tsx — public blog homepage
- Hero: "CulturaViva" + tagline
- Category filter bar (shadcn/ui Tabs or Badge) linking to /categories/{slug}
- Latest 9 posts in responsive grid (shadcn/ui Card: cover, category badge,
  title, excerpt, author, date)
- Inertia pagination

### Posts/Show.tsx
- Full article: cover, title, category, author, date
- Body as HTML (dangerouslySetInnerHTML)
- Comments list + form with shadcn/ui Textarea + Button (auth required)
- 3 related posts from same category

### Categories/Show.tsx
- Category header + posts grid with pagination

### Posts/Create.tsx and Posts/Edit.tsx
- shadcn/ui form with React Hook Form + Zod validation
- Fields: title, category (Select), excerpt, body (Textarea), status (Select)
- Show validation errors inline

## TYPES — resources/js/types/blog.ts
export type Post, Category, Tag, Comment
following the TypeScript conventions in AGENTS.md

## CONTROLLERS (app/Http/Controllers/)
- Use form requests in app/Http/Requests/ for store/update validation
- Ownership check: abort(403) if auth()->id() !== $post->user_id on update/destroy
- Return type hints on all methods

## EXECUTION ORDER
1. composer setup (if needed)
2. php artisan migrate:fresh
3. php artisan db:seed
4. npm run build
5. Visit https://blog-manzanillo.test — homepage must show blog with seeded content
