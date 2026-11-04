<?php

namespace Database\Seeders;

use App\Models\Project;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Admin account. Set ADMIN_PASSWORD in .env, and change the email to your own.
        User::updateOrCreate(
            ['email' => 'admin@example.com'],
            ['name' => 'Admin', 'password' => env('ADMIN_PASSWORD', 'password')] // hashed by the User model cast
        );

        $projects = [
            [
                'title' => 'Sweet Tooth Dental',
                'description' => 'ERD and Figma mockups for a clinic system with a patient booking site and an admin portal.',
                'tech_stack' => 'ERD, Figma',
                'category' => 'design',
                'image' => 'images/project-dental.svg',
                'date_completed' => '2026-10-08',
            ],
            [
                'title' => 'This Portfolio',
                'description' => 'A responsive single-page site with dark mode, a project filter, and a validated contact form.',
                'tech_stack' => 'HTML, Tailwind CSS, JavaScript',
                'category' => 'web',
                'image' => 'images/project-portfolio.svg',
                'date_completed' => '2026-10-20',
            ],
            [
                'title' => 'Study Tracker',
                'description' => 'A tracker for school tasks with due dates and a done/not-done toggle saved in the browser.',
                'tech_stack' => 'HTML, JavaScript, localStorage',
                'category' => 'web',
                'image' => 'images/project-tracker.svg',
                'date_completed' => '2026-09-15',
            ],
            [
                'title' => 'Store Inventory Database',
                'description' => 'A small database design for tracking products, suppliers, and stock levels.',
                'tech_stack' => 'SQL, ERD',
                'category' => 'data',
                'image' => 'images/project-inventory.svg',
                'date_completed' => '2026-08-30',
            ],
        ];

        foreach ($projects as $project) {
            Project::updateOrCreate(['title' => $project['title']], $project);
        }
    }
}
