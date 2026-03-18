<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Tag>
 */
class TagFactory extends Factory
{
    private array $tags = [
        'cultura',
        'clásico',
        'reseña',
        'opinión',
        'tendencias',
        'historia',
        'arte',
        'cine',
    ];

    public function definition(): array
    {
        $name = $this->tags[array_rand($this->tags)];

        return [
            'name' => ucfirst($name),
            'slug' => $name,
        ];
    }
}
