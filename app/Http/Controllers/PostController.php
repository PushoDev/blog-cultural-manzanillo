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
    public function index(): Response
    {
        $posts = Post::with(['user', 'category', 'tags'])
            ->where('status', 'published')
            ->orderBy('published_at', 'desc')
            ->paginate(9);

        $categories = Category::all();

        return Inertia::render('welcome', [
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

        return to_route('posts.show', $post->slug);
    }

    public function edit(Post $post): Response
    {
        $this->authorize('update', $post);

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
        $this->authorize('update', $post);

        $post->update($request->validated());

        if ($request->has('tags')) {
            $post->tags()->sync($request->input('tags'));
        }

        return to_route('posts.show', $post->slug);
    }

    public function destroy(Post $post): RedirectResponse
    {
        $this->authorize('delete', $post);

        $post->delete();

        return to_route('dashboard');
    }
}
