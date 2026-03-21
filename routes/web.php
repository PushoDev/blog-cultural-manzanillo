<?php

use App\Http\Controllers\ActividadController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\CommentController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\LikeController;
use App\Http\Controllers\PageController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\PostsImageController;
use App\Http\Controllers\SearchController;
use App\Http\Controllers\TagController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

// Public routes (no auth)
Route::get('/', [PostController::class, 'index'])->name('home');
Route::get('/about', [PageController::class, 'about'])->name('about');
Route::get('/contact', [PageController::class, 'contact'])->name('contact');
Route::post('/contact', [PageController::class, 'sendContact'])->name('contact.send');
Route::get('/search', [SearchController::class, 'show'])->name('search');
Route::get('/api/search', [SearchController::class, 'search'])->name('api.search');

// Authenticated routes
Route::middleware(['auth'])->group(function () {
    // Dashboard - user control panel
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Posts CRUD (admin panel)
    Route::get('/posts', [PostController::class, 'userIndex'])->name('posts.index');
    Route::get('/posts/create', [PostController::class, 'create'])->name('posts.create');
    Route::post('/posts', [PostController::class, 'store'])->name('posts.store');
    Route::get('/posts/{post}/edit', [PostController::class, 'edit'])->name('posts.edit');
    Route::put('/posts/{post}', [PostController::class, 'update'])->name('posts.update');
    Route::delete('/posts/{post}', [PostController::class, 'destroy'])->name('posts.destroy');
    
    // Posts images upload
    Route::post('/posts/upload-image', [PostsImageController::class, 'upload'])->name('posts.upload-image');
    
    // Likes
    Route::post('/posts/{post}/like', [LikeController::class, 'toggle'])->name('posts.like');
    Route::get('/posts/{post}/like', [LikeController::class, 'check'])->name('posts.like.check');

    // Categories CRUD
    Route::get('/categories', [CategoryController::class, 'index'])->name('categories.index');
    Route::get('/categories/create', [CategoryController::class, 'create'])->name('categories.create');
    Route::post('/categories', [CategoryController::class, 'store'])->name('categories.store');
    Route::get('/categories/{category}/edit', [CategoryController::class, 'edit'])->name('categories.edit');
    Route::put('/categories/{category}', [CategoryController::class, 'update'])->name('categories.update');
    Route::delete('/categories/{category}', [CategoryController::class, 'destroy'])->name('categories.destroy');

    // Tags CRUD
    Route::get('/tags', [TagController::class, 'index'])->name('tags.index');
    Route::get('/tags/create', [TagController::class, 'create'])->name('tags.create');
    Route::post('/tags', [TagController::class, 'store'])->name('tags.store');
    Route::get('/tags/{tag}/edit', [TagController::class, 'edit'])->name('tags.edit');
    Route::put('/tags/{tag}', [TagController::class, 'update'])->name('tags.update');
    Route::delete('/tags/{tag}', [TagController::class, 'destroy'])->name('tags.destroy');

    // Actividades Culturales CRUD
    Route::get('/actividades', [ActividadController::class, 'index'])->name('actividades.index');
    Route::get('/actividades/create', [ActividadController::class, 'create'])->name('actividades.create');
    Route::post('/actividades', [ActividadController::class, 'store'])->name('actividades.store');
    Route::get('/actividades/{actividad}/edit', [ActividadController::class, 'edit'])->name('actividades.edit');
    Route::put('/actividades/{actividad}', [ActividadController::class, 'update'])->name('actividades.update');
    Route::delete('/actividades/{actividad}', [ActividadController::class, 'destroy'])->name('actividades.destroy');

    // Comments
    Route::post('/posts/{post}/comments', [CommentController::class, 'store'])->name('comments.store');
    Route::delete('/comments/{comment}', [CommentController::class, 'destroy'])->name('comments.destroy');
});

// Public post detail route (must be below authenticated /posts/* routes to avoid conflicting with "create"/"edit")
Route::get('/posts/{slug}', [PostController::class, 'show'])->name('posts.show');

// Public category detail route (must be below authenticated /categories/* routes to avoid conflicting with "create"/"edit")
Route::get('/categories/{slug}', [CategoryController::class, 'show'])->name('categories.show');

// Public actividad detail route (must be below authenticated /actividades/* routes)
Route::get('/actividades/{actividad}', [ActividadController::class, 'show'])->name('actividades.show');

// Keep existing auth routes
Route::inertia('/welcome', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('welcome');

require __DIR__ . '/settings.php';
