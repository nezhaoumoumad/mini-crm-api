<?php

namespace Database\Seeders;

use App\Models\Client;
use App\Models\Note;
use App\Models\Task;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::factory()->create([
            'name' => 'Demo',
            'email' => 'demo@test.com',
            'password' => 'password123',
        ]);

        Client::factory(15)->for($user)->create()->each(function ($client) {
            Task::factory(rand(1, 4))->for($client)->create();
            Note::factory(rand(1, 3))->for($client)->create();
        });
    }
}
