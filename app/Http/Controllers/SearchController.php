<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SearchController extends Controller
{
    public function search(Request $request)
    {
        $query = $request->input('q');

        if (empty($query) || strlen($query) < 2) {
            return response()->json([
                'results' => [],
                'total' => 0,
            ]);
        }

        $posts = Post::with(['user', 'category'])
            ->where('status', 'published')
            ->where(function ($q) use ($query) {
                $q->where('title', 'LIKE', "%{$query}%")
                    ->orWhere('excerpt', 'LIKE', "%{$query}%")
                    ->orWhereHas('category', function ($cq) use ($query) {
                        $cq->where('name', 'LIKE', "%{$query}%");
                    })
                    ->orWhereHas('tags', function ($tq) use ($query) {
                        $tq->where('name', 'LIKE', "%{$query}%");
                    });
            })
            ->orderBy('published_at', 'desc')
            ->limit(10)
            ->get();

        return response()->json([
            'results' => $posts,
            'total' => $posts->count(),
        ]);
    }

    public function show(Request $request)
    {
        $query = $request->input('q', '');

        $posts = Post::with(['user', 'category', 'tags'])
            ->where('status', 'published')
            ->where(function ($q) use ($query) {
                $q->where('title', 'LIKE', "%{$query}%")
                    ->orWhere('excerpt', 'LIKE', "%{$query}%")
                    ->orWhereHas('category', function ($cq) use ($query) {
                        $cq->where('name', 'LIKE', "%{$query}%");
                    })
                    ->orWhereHas('tags', function ($tq) use ($query) {
                        $tq->where('name', 'LIKE', "%{$query}%");
                    });
            })
            ->orderBy('published_at', 'desc')
            ->paginate(12);

        $categories = \App\Models\Category::all();

        return Inertia::render('search/index', [
            'query' => $query,
            'posts' => $posts,
            'categories' => $categories,
        ]);
    }
}
