<?php

namespace App\Http\Controllers;

use App\Models\Like;
use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class LikeController extends Controller
{
    public function toggle(Request $request, Post $post): JsonResponse
    {
        if (!$request->user()) {
            return response()->json([
                'success' => false,
                'message' => 'Debes iniciar sesión para dar like',
            ], 401);
        }

        $existingLike = Like::where('user_id', $request->user()->id)
            ->where('post_id', $post->id)
            ->first();

        if ($existingLike) {
            $existingLike->delete();
            $liked = false;
        } else {
            Like::create([
                'user_id' => $request->user()->id,
                'post_id' => $post->id,
            ]);
            $liked = true;
        }

        $count = Like::where('post_id', $post->id)->count();

        return response()->json([
            'success' => true,
            'liked' => $liked,
            'count' => $count,
        ]);
    }

    public function check(Request $request, Post $post): JsonResponse
    {
        $liked = false;

        if ($request->user()) {
            $liked = Like::where('user_id', $request->user()->id)
                ->where('post_id', $post->id)
                ->exists();
        }

        $count = Like::where('post_id', $post->id)->count();

        return response()->json([
            'liked' => $liked,
            'count' => $count,
        ]);
    }
}
