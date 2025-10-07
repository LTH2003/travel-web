<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Tạo user mặc định
        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        // Gọi seeder TourSeeder để thêm dữ liệu tour
        $this->call([TourSeeder::class,]);

        $this->call([BlogSeeder::class,]);

    }
}
