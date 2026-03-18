<?php

namespace Database\Seeders;

use App\Models\Tag;
use Illuminate\Database\Seeder;

class TagSeeder extends Seeder
{
    public function run(): void
    {
        $tags = [
            ['name' => 'Cultura', 'slug' => 'cultura'],
            ['name' => 'Clásico', 'slug' => 'clasico'],
            ['name' => 'Reseña', 'slug' => 'resena'],
            ['name' => 'Opinión', 'slug' => 'opinion'],
            ['name' => 'Tendencias', 'slug' => 'tendencias'],
            ['name' => 'Historia', 'slug' => 'historia'],
            ['name' => 'Arte', 'slug' => 'arte'],
            ['name' => 'Cine', 'slug' => 'cine'],
        ];

        foreach ($tags as $tag) {
            Tag::create($tag);
        }
    }
}
