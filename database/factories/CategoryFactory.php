<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Category>
 */
class CategoryFactory extends Factory
{
    private array $categories = [
        ['name' => 'Arte', 'color' => '#E91E63'],
        ['name' => 'Música', 'color' => '#9C27B0'],
        ['name' => 'Cine', 'color' => '#3F51B5'],
        ['name' => 'Literatura', 'color' => '#009688'],
        ['name' => 'Historia', 'color' => '#795548'],
    ];

    public function definition(): array
    {
        $category = $this->categories[array_rand($this->categories)];

        return [
            'name' => $category['name'],
            'slug' => str()->slug($category['name']),
            'color' => $category['color'],
        ];
    }
}
