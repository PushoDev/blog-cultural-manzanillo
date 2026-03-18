<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();

        $posts = $user->posts()
            ->with('category')
            ->orderBy('created_at', 'desc')
            ->get();

        $stats = [
            'total' => $posts->count(),
            'published' => $posts->where('status', 'published')->count(),
            'drafts' => $posts->where('status', 'draft')->count(),
        ];

        $recentComments = \App\Models\Comment::whereHas('post', function ($query) use ($user) {
            $query->where('user_id', $user->id);
        })->with(['user', 'post'])
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        return Inertia::render('dashboard', [
            'user' => $user,
            'posts' => $posts,
            'stats' => $stats,
            'recentComments' => $recentComments,
        ]);
    }
}
