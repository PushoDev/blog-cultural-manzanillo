<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class PostsImageController extends Controller
{
    public function upload(Request $request): JsonResponse
    {
        $request->validate([
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp,gif', 'max:5120'],
        ]);

        $file = $request->file('image');
        $filename = time() . '-' . uniqid() . '.' . $file->getClientOriginalExtension();
        
        $path = $file->storeAs('', $filename, 'posts');
        
        $url = asset('storage/posts/' . $filename);

        return response()->json([
            'success' => true,
            'url' => $url,
            'filename' => $filename,
        ]);
    }

    public function delete(Request $request): JsonResponse
    {
        $request->validate([
            'filename' => ['required', 'string'],
        ]);

        $deleted = Storage::disk('posts')->delete($request->filename);

        return response()->json([
            'success' => $deleted,
        ]);
    }
}
