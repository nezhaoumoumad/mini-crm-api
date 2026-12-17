<?php

namespace Database\Factories;

use App\Models\Task;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Task>
 */
class TaskFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
{
    return [
        'client_id' => \App\Models\Client::factory(),
        'title' => fake()->sentence(4),
        'due_date' => fake()->dateTimeBetween('-5 days', '+30 days'),
        'is_done' => fake()->boolean(30),
    ];
}
}
