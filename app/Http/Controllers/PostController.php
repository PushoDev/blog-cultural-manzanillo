<?php

namespace App\Http\Controllers;

use App\Http\Requests\PostStoreRequest;
use App\Http\Requests\PostUpdateRequest;
use App\Models\Category;
use App\Models\Post;
use App\Models\Tag;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PostController extends Controller
{
    public function index(Request $request): Response
    {
        $categorySlug = $request->query('category');
        
        $postsQuery = Post::with(['user', 'category', 'tags'])
            ->where('status', 'published')
            ->orderBy('published_at', 'desc');

        if ($categorySlug) {
            $postsQuery->whereHas('category', function ($query) use ($categorySlug) {
                $query->where('slug', $categorySlug);
            });
        }

        $posts = $postsQuery->paginate(9);

        $categories = Category::all();

        return Inertia::render('welcome', [
            'posts' => $posts,
            'categories' => $categories,
            'activeCategory' => $categorySlug,
        ]);
    }

    public function userIndex(Request $request): Response
    {
        $user = $request->user();
        
        $posts = $user->posts()
            ->with('category')
            ->orderBy('created_at', 'desc')
            ->get();
            
        $categories = Category::all();

        return Inertia::render('posts/index', [
            'posts' => $posts,
            'categories' => $categories,
        ]);
    }

    public function show(string $slug): Response
    {
        $post = Post::with(['user', 'category', 'tags', 'comments.user'])
            ->where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();

        $post->likes_count = $post->likes()->count();

        $relatedPosts = Post::with(['user', 'category'])
            ->where('category_id', $post->category_id)
            ->where('id', '!=', $post->id)
            ->where('status', 'published')
            ->limit(3)
            ->get();

        return Inertia::render('posts/show', [
            'post' => $post,
            'relatedPosts' => $relatedPosts,
        ]);
    }

    public function create(): Response
    {
        $categories = Category::all();
        $tags = Tag::all();

        return Inertia::render('posts/create', [
            'categories' => $categories,
            'tags' => $tags,
        ]);
    }

    public function store(PostStoreRequest $request): RedirectResponse
    {
        $post = $request->user()->posts()->create($request->validated());

        if ($request->has('tags')) {
            $post->tags()->sync($request->input('tags'));
        }

        return to_route('posts.index');
    }

    public function edit(Post $post): Response
    {
        if ($post->user_id !== request()->user()->id) {
            abort(403, 'No tienes permiso para editar este post.');
        }

        $post->load('tags');
        $categories = Category::all();
        $tags = Tag::all();

        return Inertia::render('posts/edit', [
            'post' => $post,
            'categories' => $categories,
            'tags' => $tags,
        ]);
    }

    public function update(PostUpdateRequest $request, Post $post): RedirectResponse
    {
        if ($post->user_id !== $request->user()->id) {
            abort(403, 'No tienes permiso para editar este post.');
        }

        $post->update($request->validated());

        if ($request->has('tags')) {
            $post->tags()->sync($request->input('tags'));
        }

        return to_route('posts.index');
    }

    public function destroy(Request $request, Post $post): RedirectResponse
    {
        if ($post->user_id !== $request->user()->id) {
            abort(403, 'No tienes permiso para eliminar este post.');
        }

        $post->delete();

        return to_route('dashboard');
    }
}
