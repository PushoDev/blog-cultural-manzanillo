<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Arte', 'slug' => 'arte', 'color' => '#E91E63'],
            ['name' => 'Música', 'slug' => 'musica', 'color' => '#9C27B0'],
            ['name' => 'Cine', 'slug' => 'cine', 'color' => '#3F51B5'],
            ['name' => 'Literatura', 'slug' => 'literatura', 'color' => '#009688'],
            ['name' => 'Historia', 'slug' => 'historia', 'color' => '#795548'],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }
    }
}
